import express from "express";
import fs from "fs";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();

  // Hide Express framework signature
  app.disable("x-powered-by");

  // Baseline security response headers (preserving AI Studio iframe preview, Google Fonts, and GA)
  app.use((req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("X-DNS-Prefetch-Control", "off");
    res.setHeader(
      "Permissions-Policy",
      "camera=(), microphone=(), geolocation=(), payment=(), usb=()"
    );
    res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");

    if (process.env.NODE_ENV === "production") {
      const forwardedProto = req.headers["x-forwarded-proto"];
      if (req.secure || forwardedProto === "https") {
        res.setHeader(
          "Strict-Transport-Security",
          "max-age=31536000; includeSubDomains"
        );
      }

      res.setHeader(
        "Content-Security-Policy",
        [
          "default-src 'self'",
          "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "font-src 'self' https://fonts.gstatic.com data:",
          "img-src 'self' data: blob: https:",
          "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://www.googletagmanager.com",
          "object-src 'none'",
          "base-uri 'self'",
          "form-action 'self' mailto: https://wa.me",
        ].join("; ")
      );
    }

    next();
  });

  // Health check endpoints for Cloud Run deployment and container health probes
  const healthHandler = (_req: express.Request, res: express.Response) => {
    res.status(200).json({ status: "ok", timestamp: new Date().toISOString() });
  };

  app.get("/api/health", healthHandler);
  app.get("/health", healthHandler);
  app.get("/healthz", healthHandler);
  app.get("/_health", healthHandler);

  // Reject unknown API routes cleanly instead of falling through to SPA HTML
  app.all("/api/*", (_req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  // Vite middleware for development; static file server for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);

    const devPort = 3000;
    app.listen(devPort, "0.0.0.0", () => {
      console.log(`Dev server running on http://0.0.0.0:${devPort}`);
    });
  } else {
    // In production, serve only built frontend assets from dist/
    const cwdDist = path.join(process.cwd(), "dist");
    const distPath = fs.existsSync(path.join(cwdDist, "index.html"))
      ? cwdDist
      : path.resolve(__dirname);
    const indexHtmlPath = path.join(distPath, "index.html");

    app.use(
      express.static(distPath, {
        dotfiles: "ignore",
        fallthrough: true,
        etag: true,
      })
    );

    // Explicitly avoid serving bundled server artifacts if requested
    app.get(/^\/server\.(?:cjs|js)(?:\.map)?$/i, (_req, res) => {
      res.status(404).send("Not found");
    });

    app.get("*", (_req, res) => {
      if (!fs.existsSync(indexHtmlPath)) {
        res.status(404).send("Not found");
        return;
      }
      res.sendFile(indexHtmlPath);
    });

    // Global error handler preventing internal stack traces from reaching clients
    app.use(
      (
        err: unknown,
        _req: express.Request,
        res: express.Response,
        _next: express.NextFunction
      ) => {
        console.error("Server error:", err);
        if (res.headersSent) return;
        res.status(500).json({ error: "Internal server error" });
      }
    );

    // In Cloud Run production, Cloud Run specifies the listening port via PORT (defaults to 8080)
    const parsedPort = Number(process.env.PORT);
    const primaryPort =
      Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535
        ? parsedPort
        : 8080;

    const server = app.listen(primaryPort, "0.0.0.0", () => {
      console.log(`Production server listening on http://0.0.0.0:${primaryPort}`);
    });
    server.requestTimeout = 30000;
    server.headersTimeout = 35000;

    // Also attempt listening on port 3000 if different from primary port, to satisfy any 3000 health probe
    if (primaryPort !== 3000) {
      try {
        const secondaryServer = app.listen(3000, "0.0.0.0", () => {
          console.log(`Secondary listener active on http://0.0.0.0:3000`);
        });
        secondaryServer.requestTimeout = 30000;
        secondaryServer.headersTimeout = 35000;
        secondaryServer.on("error", (err: unknown) => {
          console.log("Secondary port 3000 skipped or unavailable:", (err as Error)?.message);
        });
      } catch {
        // Safe to ignore if port 3000 is unavailable
      }
    }

    // Graceful termination for Cloud Run container lifecycle
    process.on("SIGTERM", () => {
      console.log("Received SIGTERM, shutting down gracefully...");
      server.close(() => {
        process.exit(0);
      });
    });

    process.on("SIGINT", () => {
      console.log("Received SIGINT, shutting down gracefully...");
      server.close(() => {
        process.exit(0);
      });
    });
  }
}

startServer();

