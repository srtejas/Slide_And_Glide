import React, { useState } from 'react';
import { Phone, MapPin, Heart, Sparkles, ChevronDown, ChevronUp, Users, Brain, Activity } from 'lucide-react';
import { IMAGES, CONTACT_INFO } from '../data/siteData';
import { WhatsAppIcon } from './WhatsAppIcon';

export const HeroAbout: React.FC = () => {
  const [showFullStory, setShowFullStory] = useState(false);

  return (
    <section id="about" className="bg-white pt-6 pb-8 sm:pt-8 sm:pb-10 border-b border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Brand Header with Mascot Logo */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center p-2 mb-3 bg-violet-50 rounded-2xl border border-violet-100 shadow-xs">
            <img
              src={IMAGES.logo}
              alt="Slide & Glide Mascot Logo - Jump, Play & Celebrate!"
              width="80"
              height="80"
              loading="eager"
              decoding="async"
              className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-sm hover:scale-105 transition-transform"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="flex items-center justify-center gap-1.5 mb-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100/90 border border-violet-200 text-violet-800 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-violet-600" />
              <span>Indoor Playground Nagarabhavi 2nd Stage • West Bangalore</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 tracking-tight font-['Fredoka',sans-serif] leading-tight max-w-3xl mx-auto">
            <span className="text-violet-600">Slide &amp; Glide</span> | The Premier Kids Play Area &amp; Birthday Party Venue in Nagarbhavi
          </h1>
          
          <p className="mt-2 text-sm sm:text-lg font-black text-violet-600 uppercase tracking-wide font-['Fredoka',sans-serif]">
            Jump, Play &amp; Celebrate!
          </p>

          <p className="mt-1 text-xs sm:text-sm font-bold text-slate-700">
            Kids Play Area Near Me • Childrens Play Zone West Bangalore • Kids Slide Indoor &amp; Café Lounge
          </p>

          {/* Age Demarcation & Pricing Callout */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-violet-100 text-violet-900 text-xs font-bold border border-violet-200">
              👶 Ages 1–10 Years (Dedicated 1–3 Yrs Toddler Zone)
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold border border-emerald-200">
              🏷️ Indoor Play Area Package Rates Start from ₹249 Onwards
            </span>
          </div>

          {/* About Context - Parent-first, authentic & transparent copy */}
          <div className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto space-y-2">
            <p>
              Welcome to <strong>Slide &amp; Glide</strong> — the #1 <strong>play area near me</strong>, <strong>indoor playground Nagarabhavi 2nd stage</strong>, and <strong>childrens play zone West Bangalore</strong> families love, built for children to jump, slide, glide, and celebrate in a safe, <strong>24/7 CCTV monitored</strong>, and <strong>cleaned every day</strong> arena.
            </p>
            <p className="text-xs sm:text-sm text-slate-500">
              Designed for kids aged <strong>1–10 years</strong>, our <strong>kids play zone with café</strong> &amp; parent lounge features a vibrant <strong>kids slide indoor</strong> zone with padded <strong>slides for kids</strong> for safe <strong>sliding for kids</strong>, creative <strong>roleplay games for toddlers</strong> (ages 1–3), swings, a multi-level obstacle area, trampolines, and customizable <strong>birthday party halls near Annapoorneshwari Nagar</strong>!
            </p>
          </div>

          {/* Upfront "Know Before You Visit" Pre-Publish Checklist Banner */}
          <div className="mt-5 p-3 sm:p-3.5 rounded-xl bg-violet-50/80 border border-violet-200 max-w-2xl mx-auto text-left">
            <p className="text-xs font-bold text-violet-900 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <span>📋 Quick Checklist Before You Visit</span>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
              <div className="flex items-center gap-1.5">
                <span className="text-emerald-600 font-black">✓</span>
                <span><strong>Socks mandatory</strong> (bring your own or get at reception)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-emerald-600 font-black">✓</span>
                <span><strong>1 accompanying adult</strong> included free with child admission</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-emerald-600 font-black">✓</span>
                <span><strong>Cleaned every day</strong> &amp; 24/7 CCTV surveillance</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-emerald-600 font-black">✓</span>
                <span><strong>Free street parking</strong> &amp; elevator/lift access</span>
              </div>
            </div>
          </div>

          {/* 4 Developmental Pillars - Ultra Compact Row */}
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-2xl mx-auto text-left">
            <div className="p-2.5 rounded-xl bg-violet-50/70 border border-violet-100 flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-violet-600 text-white flex items-center justify-center shrink-0">
                <Activity className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-slate-900 truncate">Motor Skills</h4>
                <p className="text-[10px] text-slate-500 truncate">Agility &amp; climb</p>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-pink-50/70 border border-pink-100 flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-pink-600 text-white flex items-center justify-center shrink-0">
                <Brain className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-slate-900 truncate">Reflexes</h4>
                <p className="text-[10px] text-slate-500 truncate">Hand-eye balance</p>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-100 flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-slate-900 truncate">Sensory</h4>
                <p className="text-[10px] text-slate-500 truncate">Shapes &amp; sizes</p>
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-blue-50/70 border border-blue-100 flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
                <Users className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-slate-900 truncate">Friendships</h4>
                <p className="text-[10px] text-slate-500 truncate">Social bonding</p>
              </div>
            </div>
          </div>

          {/* Quick Action CTAs - Primary Call limited to 1 primary number */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-pink-500 hover:from-violet-700 hover:to-pink-600 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md transition-all min-h-[40px]"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>

            {/* Single primary Call-To-Action button */}
            <a
              href={`tel:${CONTACT_INFO.primaryPhoneRaw}`}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors min-h-[40px]"
              title="Call Primary Number"
            >
              <Phone className="w-4 h-4" />
              <span>Call: {CONTACT_INFO.primaryPhone}</span>
            </a>

            <a
              href="#party-enquiry"
              className="px-4 py-2.5 rounded-xl bg-pink-600 hover:bg-pink-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-colors min-h-[40px]"
            >
              <Sparkles className="w-4 h-4" />
              <span>Enquire Birthday Party</span>
            </a>

            <a
              href={CONTACT_INFO.googleListingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl bg-violet-50 hover:bg-violet-100 text-violet-800 font-bold text-xs sm:text-sm border border-violet-200 flex items-center justify-center gap-1.5 transition-colors min-h-[40px]"
            >
              <MapPin className="w-4 h-4 text-violet-600" />
              <span>Google Directions</span>
            </a>
          </div>

          {/* Phone Numbers clarity notice */}
          <p className="mt-2 text-[11px] text-slate-500">
            Arena Desk: <strong className="text-slate-800">{CONTACT_INFO.phone1}</strong> (Primary) • Alt: <span className="text-slate-700">{CONTACT_INFO.phone2}</span>
          </p>

          {/* Quick Location & Timings Badge */}
          <div className="mt-3 inline-flex flex-wrap items-center justify-center gap-2 text-xs font-semibold text-slate-700 bg-slate-100/80 border border-slate-200/80 px-3.5 py-1.5 rounded-full">
            <a
              href={CONTACT_INFO.googleListingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-violet-700 hover:text-violet-900 hover:underline transition-colors"
              title="Open Slide & Glide on Google Maps"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{CONTACT_INFO.shortAddress}</span>
            </a>
            <span className="text-slate-400 hidden sm:inline">•</span>
            <span className="text-emerald-700 font-bold">Open Daily 11:00 AM – 9:00 PM</span>
          </div>

        </div>

        {/* Minimalist Story & Purpose Accordion Card */}
        <div className="mt-8 bg-gradient-to-br from-violet-50/60 via-white to-pink-50/30 rounded-2xl p-4 sm:p-5 border border-violet-100 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-pink-600 text-white flex items-center justify-center shrink-0">
                <Heart className="w-3.5 h-3.5" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 font-['Fredoka',sans-serif]">
                  Why We Started Slide &amp; Glide
                </h3>
                <p className="text-xs text-slate-500">
                  Founded by Bangalore parents to inspire active, 100% screen-free physical fun.
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowFullStory(!showFullStory)}
              className="inline-flex items-center gap-1 text-xs font-bold text-violet-700 hover:text-violet-900 bg-white/80 hover:bg-white px-2.5 py-1 rounded-lg border border-violet-200 transition-colors self-start sm:self-auto shrink-0"
            >
              <span>{showFullStory ? 'Close story' : 'Read full story'}</span>
              {showFullStory ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Collapsible Story Body */}
          {showFullStory && (
            <div className="mt-3 pt-3 border-t border-violet-100 text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed">
              <p>
                As parents raising children in Bangalore, we watched our kids spending more time on phones, tablets, and TV screens. Between city traffic and unpredictable weather, finding a clean, active space where children could run, climb, and laugh without worry was nearly impossible.
              </p>
              <p>
                We founded <strong>Slide &amp; Glide</strong> to change that: a vibrant indoor arena where kids disconnect from screens and reconnect with pure joy—jumping high on trampolines, exploring multi-tiered slides, diving into sensory ball pits, and making lifelong friendships.
              </p>
              <p>
                Every corner is crafted with a parent’s eye for safety: <strong>cleaned every day</strong> with child-safe sanitizers, continuous <strong>CCTV monitoring</strong> across all zones, rounded soft foam padding, and trained attendants.
              </p>
            </div>
          )}

          {/* 4 Core Highlights in compact format */}
          <div className="mt-3.5 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-violet-100">
            <div className="bg-white rounded-xl p-2 border border-violet-100 flex items-center gap-2">
              <span className="text-base">📹</span>
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-900 block truncate">CCTV Monitored</span>
                <span className="text-[10px] text-slate-500 block truncate">24/7 security watch</span>
              </div>
            </div>
            <div className="bg-white rounded-xl p-2 border border-emerald-100 flex items-center gap-2">
              <span className="text-base">✨</span>
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-900 block truncate">Cleaned Every Day</span>
                <span className="text-[10px] text-slate-500 block truncate">Deep cleaned daily</span>
              </div>
            </div>
            <div className="bg-white rounded-xl p-2 border border-purple-100 flex items-center gap-2">
              <span className="text-base">🏃‍♂️</span>
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-900 block truncate">100% Screen-Free</span>
                <span className="text-[10px] text-slate-500 block truncate">Active motor play</span>
              </div>
            </div>
            <div className="bg-white rounded-xl p-2 border border-pink-100 flex items-center gap-2">
              <span className="text-base">🎂</span>
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-900 block truncate">Birthday Parties</span>
                <span className="text-[10px] text-slate-500 block truncate">Celebration packages</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
