import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, ArrowRight, ShieldAlert, Sparkles, Send, Twitter, Youtube, Github, Disc } from "lucide-react";
import GlitchText from "./GlitchText";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("SUBSCRIBED");
    setEmail("");
    setTimeout(() => setStatus(null), 4000);
  };

  return (
    <footer className="relative w-full bg-[#050505] border-t border-neutral-900 pt-24 pb-12 px-6 md:px-12 overflow-hidden z-10 select-none">
      
      {/* 1. ANIMATED VECTOR CITY SKYLINE BACKGROUND WITH SWINGING SPIDER-MAN SILHOUETTE */}
      <div className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none opacity-15 overflow-hidden z-0">
        
        {/* Repeating skyline silhouettes */}
        <svg className="absolute bottom-0 w-[200%] h-36 text-neutral-800 animate-[panSkyscraper_45s_linear_infinite]" viewBox="0 0 1600 200" preserveAspectRatio="none">
          <rect x="20" y="80" width="60" height="120" fill="currentColor"/>
          <rect x="100" y="40" width="80" height="160" fill="currentColor"/>
          <rect x="210" y="100" width="50" height="100" fill="currentColor"/>
          <rect x="290" y="20" width="70" height="180" fill="currentColor"/>
          <rect x="390" y="90" width="90" height="110" fill="currentColor"/>
          <rect x="500" y="50" width="60" height="150" fill="currentColor"/>
          <rect x="590" y="80" width="50" height="120" fill="currentColor"/>
          <rect x="670" y="30" width="80" height="170" fill="currentColor"/>
          
          {/* Duplicated section for seamless wrapping scrolling */}
          <rect x="820" y="80" width="60" height="120" fill="currentColor"/>
          <rect x="900" y="40" width="80" height="160" fill="currentColor"/>
          <rect x="1010" y="100" width="50" height="100" fill="currentColor"/>
          <rect x="1090" y="20" width="70" height="180" fill="currentColor"/>
          <rect x="1190" y="90" width="90" height="110" fill="currentColor"/>
          <rect x="1300" y="50" width="60" height="150" fill="currentColor"/>
          <rect x="1395" y="80" width="50" height="120" fill="currentColor"/>
          <rect x="1470" y="30" width="80" height="170" fill="currentColor"/>
        </svg>

        {/* SWINGING SPIDE-MAN SILHOUETTE ENGINE */}
        <div className="absolute left-[30%] md:left-[45%] top-[-40px] w-24 h-48 animate-[swingSpidey_8s_ease-in-out_infinite]" style={{ transformOrigin: "top center" }}>
          <svg className="w-full h-full text-[#FF003C]" viewBox="0 0 100 200">
            {/* The web line hanging from top corner */}
            <line x1="50" y1="0" x2="50" y2="150" stroke="currentColor" strokeWidth="1" opacity="0.6"/>
            
            {/* Hanging Spider-man drawing */}
            <g transform="translate(50, 150) rotate(-10)">
              {/* Head */}
              <circle cx="0" cy="10" r="4" fill="currentColor"/>
              {/* Torso */}
              <ellipse cx="0" cy="22" rx="3" ry="8" fill="currentColor"/>
              {/* Left spider leg in crawl */}
              <path d="M0,18 L-8,12 L-10,4" stroke="currentColor" strokeWidth="2" fill="none"/>
              {/* Right spider leg in crawl */}
              <path d="M0,18 L8,12 L10,4" stroke="currentColor" strokeWidth="2" fill="none"/>
              {/* Left hanging leg */}
              <path d="M-2,28 C-6,36 -4,44 -2,48" stroke="currentColor" strokeWidth="2.5" fill="none"/>
              {/* Right hanging leg */}
              <path d="M2,28 C6,36 4,44 2,48" stroke="currentColor" strokeWidth="2.5" fill="none"/>
            </g>
          </svg>
        </div>

      </div>

      {/* 2. REAL CONTEXT FOOTER CONTENT */}
      <div className="w-full max-w-7xl mx-auto z-10 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-neutral-900 pb-16">
          
          {/* Column A: Brand and Teaser Description */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs text-red-500 font-black tracking-[0.3em] cursor-pointer">
                <GlitchText text="MARVEL // SONY PICTURES" triggerInterval={11000} glitchDuration={800} />
              </span>
            </div>
            
            <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase leading-none cursor-pointer">
              <GlitchText text="BEYOND THE " triggerInterval={15000} glitchDuration={900} /><br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF003C] to-[#00D9FF]">
                <GlitchText text="SPIDER-VERSE" triggerInterval={13000} glitchDuration={1000} />
              </span>
            </h3>

            <p className="text-neutral-500 font-sans text-xs max-w-sm leading-relaxed">
              Official promotional layout engineered for the final installment of the Academy Award®-winning animated Spider-Verse trilogy. Designed with dimensional transit and generative AI tech sheets.
            </p>

            {/* Social profiles */}
            <div className="flex space-x-3 pointer-events-auto pt-2">
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 bg-neutral-900 border border-neutral-800 hover:border-cyan-400 hover:text-cyan-400 transition-colors skew-x-[-8deg]">
                <div className="skew-x-[8deg]"><Twitter size={14} /></div>
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="p-2 bg-neutral-900 border border-neutral-800 hover:border-red-500 hover:text-red-500 transition-colors skew-x-[-8deg]">
                <div className="skew-x-[8deg]"><Youtube size={14} /></div>
              </a>
              <a href="https://discord.com" target="_blank" rel="noreferrer" className="p-2 bg-neutral-900 border border-neutral-800 hover:border-indigo-400 hover:text-indigo-400 transition-colors skew-x-[-8deg]">
                <div className="skew-x-[8deg]"><Disc size={14} /></div>
              </a>
            </div>
          </div>

          {/* Column B: Multiverse Navigation channels */}
          <div className="md:col-span-3 space-y-4">
            <h5 className="font-mono text-[9px] text-[#00D9FF] font-extrabold tracking-widest uppercase cursor-pointer">
              <GlitchText text="MULTIVERSE CHANNELS" triggerInterval={14000} glitchDuration={900} />
            </h5>
            <ul className="space-y-2.5 font-sans text-xs font-semibold text-neutral-400">
              <li>
                <a href="#hero" className="hover:text-white transition-colors">01. Sector Landing</a>
              </li>
              <li>
                <a href="#story" className="hover:text-white transition-colors">02. Story Chronology</a>
              </li>
              <li>
                <a href="#showcase" className="hover:text-white transition-colors">03. Character Dossiers</a>
              </li>
              <li>
                <a href="#explorer" className="hover:text-white transition-colors">04. Dimensional Map</a>
              </li>
              <li>
                <a href="#generator" className="hover:text-white transition-colors">05. AI Profile Modulator</a>
              </li>
            </ul>
          </div>

          {/* Column C: Interactive Newsletter subscriptions */}
          <div className="md:col-span-4 space-y-4">
            <h5 className="font-mono text-[9px] text-purple-400 font-extrabold tracking-widest uppercase">
              CORES NEWSLETTER // TRACE NOTIFICATIONS
            </h5>
            <p className="text-neutral-500 text-xs">
              Subscribe to obtain direct visual transmissions about ticket drops, teaser release, and secret society codes.
            </p>

            <form onSubmit={handleSubscribe} className="flex flex-row space-x-2 pointer-events-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="PROTAGONIST_EMAIL@DOMAIN.COM"
                className="flex-grow bg-neutral-900 border border-neutral-800 rounded-none px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-red-500 font-mono placeholder-neutral-700"
              />
              <button
                type="submit"
                className="px-4 py-2.5 bg-red-650 hover:bg-red-600 rounded-none text-white text-xs font-mono font-bold uppercase transition-transform hover:scale-105 flex items-center justify-center shadow-lg shrink-0 skew-x-[-8deg] cursor-pointer"
              >
                <div className="skew-x-[8deg]"><Send size={12} /></div>
              </button>
            </form>

            <AnimatePresence>
              {status && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-neutral-900 border border-[#00D9FF] px-3.5 py-2 rounded text-[10px] font-mono text-cyan-400 flex items-center space-x-1.5"
                >
                  <Sparkles size={11} className="animate-spin" />
                  <span>TRANSMISSION_ROOT CONFIGUREDE_SEC_99: ACTIVE!</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* 3. MARVEL STYLE BILLING BLOCK & LEGAL DISCLAIMERS (AAA Movie Standard) */}
        <div className="mt-16 text-center space-y-5">
          {/* Simulated Billing Block */}
          <div className="font-mono text-[9px] tracking-wide text-neutral-600 max-w-4xl mx-auto uppercase leading-loose text-shadow-black">
            COLUMBIA PICTURES AND MARVEL PRESENT AN ARAD PRODUCTIONS / LORD MILLER / PASCAL PICTURES PRODUCTION "SPIDER-MAN: BEYOND THE SPIDER-VERSE"
            STARRING SHAMEIK MOORE HAILEE STEINFELD JAKE JOHNSON OSCAR ISAAC DANIEL KALUUYA ISSA RAE AND JASON SCHWARTZMAN Music BY DANIEL PEMBERTON
            Co-PRODUCED BY ALYSSA WYNDHAM EXECUTIVE PRODUCERS AMY PASCAL AVI ARAD CHRISTINA STEINBERG PHIL LORD CHRISTOPHER MILLER DIRECTED BY JOAQUIM DOS SANTOS KEMP POWERS JUSTIN K. THOMPSON
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] text-neutral-600 font-mono pt-6 border-t border-neutral-900/60 font-medium">
            <span>© 2026 MARVEL / SONY PICTURES HOME ENTERTAINMENT. ALL WORLD RIGHTS PROTECTED.</span>
            <div className="flex space-x-4 mt-4 sm:mt-0">
              <a href="#hero" className="hover:underline">CANON_TERMS</a>
              <span className="text-neutral-800">|</span>
              <a href="#hero" className="hover:underline">IDENTITY_PRIVACY_SYSTEM</a>
            </div>
          </div>
        </div>

      </div>

    </footer>
  );
}
