import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { STORY_MOMENTS } from "../data";
import { ChevronRight, ArrowUpRight, Zap, Target, Users, AlertOctagon, HelpCircle } from "lucide-react";
import GlitchText from "./GlitchText";

export default function StoryParallax() {
  const [activeIndex, setActiveIndex] = useState(0);

  const getChapterIcon = (id: string) => {
    switch (id) {
      case "s1":
        return <AlertOctagon size={16} className="text-blue-400" />;
      case "s2":
        return <Target size={16} className="text-red-400" />;
      case "s3":
        return <Users size={16} className="text-teal-400" />;
      case "s4":
        return <HelpCircle size={16} className="text-purple-400" />;
      case "s5":
        return <Zap size={16} className="text-amber-400" />;
      default:
        return <Zap size={16} className="text-cyan-400" />;
    }
  };

  return (
    <section
      id="story"
      className="relative w-full min-h-screen bg-[#050505] py-24 px-6 md:px-12 flex flex-col justify-center items-center z-10 border-b border-neutral-900"
    >
      {/* Glitch Overlay decorative borders */}
      <div className="absolute top-0 left-0 w-32 h-1 bg-gradient-to-r from-[#FF003C] to-[#7A00FF] opacity-60" />
      <div className="absolute bottom-0 right-0 w-32 h-1 bg-gradient-to-r from-purple-650 to-cyan-500 opacity-60" />

      <div className="w-full max-w-7xl">
        
        {/* SECTION HEADER BLOCK */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-neutral-800 pb-8">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs uppercase tracking-[0.25em] font-extrabold mb-3 cursor-pointer">
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-ping animate-pulse" />
              <GlitchText text="SPATIOTEMPORAL SIMULATION SYSTEM" triggerInterval={9000} glitchDuration={1000} />
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight italic text-shadow-glitch cursor-pointer">
              <GlitchText text="THE STORY " triggerInterval={13000} glitchDuration={900} /><span className="text-[#FF003C]"><GlitchText text="SO FAR" triggerInterval={11000} glitchDuration={1000} /></span>
            </h2>
          </div>
          <p className="text-gray-400 font-mono text-xs max-w-md mt-4 md:mt-0 leading-relaxed text-left md:text-right">
            INTERACTIVE CHRONOLOGY PROTOCOL // DISCOVER SECONDS BEFORE THE MULTIVERSE SNAPSHOT OVERLAY COLLIDED.
          </p>
        </div>

        {/* NARRATIVE LAYOUT GRID (Comic-Book Split-Screen Inspiration) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT PANEL: Interactive Chapter Selector Carousel Navigation */}
          <div className="lg:col-span-4 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <span className="font-mono text-[10px] text-gray-400 uppercase tracking-widest block font-bold mb-4">
                CHRONICLE METRICS (SELECT CHAPTER)
              </span>

              {STORY_MOMENTS.map((moment, idx) => {
                const isSelected = activeIndex === idx;
                return (
                  <button
                    key={moment.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full flex items-center justify-between p-4 skew-x-[-8deg] transition-all duration-300 text-left border relative group pointer-events-auto ${
                      isSelected
                        ? "bg-[#110920]/80 border-purple-500/70 text-white shadow-neon-purple"
                        : "bg-neutral-900/30 border-neutral-800 text-neutral-400 hover:bg-neutral-900/60 hover:border-neutral-700"
                    }`}
                  >
                    {/* Glowing Accent Border left */}
                    {isSelected && (
                      <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-gradient-to-b from-[#FF003C] to-[#7A00FF]" />
                    )}

                    <div className="flex items-center space-x-3.5 skew-x-[8deg]">
                      <div className="p-1.5 rounded bg-neutral-950 border border-neutral-800">
                        {getChapterIcon(moment.id)}
                      </div>
                      <div>
                        <span className="text-[10px] font-mono text-cyan-400 block tracking-wider font-extrabold">
                          {moment.chapter}
                        </span>
                        <h4 className="font-sans font-bold text-sm tracking-tight group-hover:text-white transition-colors">
                          {moment.title}
                        </h4>
                      </div>
                    </div>
                    <ChevronRight size={14} className={`skew-x-[8deg] transition-transform duration-300 ${isSelected ? "text-cyan-400 translate-x-1" : "text-neutral-600"}`} />
                  </button>
                );
              })}
            </div>

            {/* Static diagnostic widget panel */}
            <div className="bg-gradient-to-tr from-neutral-950 to-neutral-900 border border-neutral-800/80 rounded-md p-4 flex flex-col justify-between h-40 hidden lg:flex">
              <div className="flex justify-between items-start">
                <div className="flex flex-col">
                  <span className="text-[9px] font-mono text-rose-500 font-extrabold tracking-widest">CANON_EVENT_STABILITY</span>
                  <span className="text-white text-lg font-mono font-bold">14.2% <span className="text-xs text-rose-500 animate-pulse">CRITICAL</span></span>
                </div>
                <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
              </div>
              
              {/* Simulated diagnostic chart lines */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[9px] font-mono text-neutral-500">
                  <span>CANON OVERLAY INDEX</span>
                  <span>ERR_CODE: Mor-1610</span>
                </div>
                <div className="w-full bg-neutral-950 h-2.5 rounded overflow-hidden flex">
                  <div className="bg-gradient-to-r from-red-650 via-purple-650 to-cyan-400 h-full w-[14.2%]" />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: The Active Animated Comic Block Screen */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.45 }}
                className="bg-neutral-950 border border-neutral-800 shadow-neo-glow overflow-hidden flex flex-col justify-between h-full group"
              >
                {/* Active Interactive Stage Header */}
                <div className="p-4 bg-neutral-900/50 border-b border-neutral-800 flex justify-between items-center font-mono">
                  <span className="text-[10px] text-cyan-400 font-extrabold tracking-widest">
                    {STORY_MOMENTS[activeIndex].multiverseIndicator}
                  </span>
                  <div className="flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    <span className="text-[9px] text-neutral-500 font-semibold uppercase">SECURE_TIMELINE</span>
                  </div>
                </div>

                {/* THE PANEL FRAME (Simulated 3D multi-layered parallax cover) */}
                <div className="relative w-full h-[220px] md:h-[400px] bg-[#0c0c0c] overflow-hidden flex items-center justify-center border-b border-neutral-800">
                  {/* Dynamic Gradient Atmosphere backing */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${STORY_MOMENTS[activeIndex].accentColor} opacity-20 mix-blend-screen z-0`} />

                  {/* Geometric visual overlay simulating multi-split screen dimensions */}
                  <div className="absolute inset-0 bg-[radial-gradient(#00D9FF_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none z-10" />

                  {/* Scientific Hologram Scanline layer */}
                  <div className="absolute inset-0 scanlines-overlay pointer-events-none z-15" />

                  {/* Floating Comic Panel Outlines (Aesthetic Spider-Verse Halftones) */}
                  <div className="absolute top-4 left-4 right-4 bottom-4 border border-dashed border-neutral-700/40 pointer-events-none z-10 flex items-center justify-center">
                    <div className="w-1/2 h-full border-r border-dashed border-neutral-700/40" />
                  </div>

                  {/* Centered Big Character Scene Simulation artwork */}
                  <div className="absolute w-[280px] h-[190px] md:w-[480px] md:h-[300px] bg-neutral-900 border-2 border-white/90 shadow-[0_15px_35px_rgba(0,0,0,0.85)] z-20 overflow-hidden transform group-hover:scale-102 transition-transform duration-500" style={{ clipPath: "polygon(5% 0%, 100% 0%, 95% 100%, 0% 100%)" }}>
                    {/* Comic Half-tone cover design */}
                    <div className="w-full h-full p-4 md:p-8 flex flex-col justify-end relative bg-neutral-950">
                      
                      {/* Interactive visual backing glitch grid */}
                      <div className="absolute top-0 left-0 w-full h-full opacity-25 pointer-events-none" style={{ backgroundImage: "linear-gradient(rgba(18,12,31,0.5) 1.5px, transparent 1.5px), linear-gradient(90deg, rgba(18,12,31,0.5) 1.5px, transparent 1.5px)", backgroundSize: "10px 10px" }} />
                      
                      {/* Diagonal Slash Energy beam */}
                      <div className={`absolute inset-y-0 left-[40%] w-1.5 bg-gradient-to-b ${STORY_MOMENTS[activeIndex].accentColor} transform -skew-x-12 animate-pulse`} />

                      {/* Large text badge inside comic cover */}
                      <span className="absolute top-4 right-6 font-mono font-bold text-[#FF003C] text-[10px] bg-neutral-950 px-2 py-0.5 border border-red-500/30">
                        {STORY_MOMENTS[activeIndex].chapter}
                      </span>

                      {/* Narrative Scene Visual Block Outline */}
                      <div className="w-full text-left relative z-10">
                        <span className="font-sans font-black italic text-2xl md:text-4xl text-white tracking-tighter leading-none block uppercase">
                          {STORY_MOMENTS[activeIndex].subtitle}
                        </span>
                        <div className="w-12 h-1.5 bg-cyan-400 mt-2 rounded" />
                      </div>
                    </div>
                  </div>

                  {/* Bottom Halftone Badge */}
                  <div className="absolute bottom-6 left-6 z-30 bg-[#FF003C] text-white font-mono font-black text-[9px] md:text-[11px] px-3 py-1 uppercase tracking-wider transform -rotate-1 shadow-lg border border-black hover:rotate-0 transition-transform cursor-pointer">
                    SYS // PORTAL OPENED
                  </div>
                </div>

                {/* THE PANEL TEXT DETAILS & BARS */}
                <div className="p-6 md:p-8 flex flex-col justify-between">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                    
                    {/* Character/Variant Narrative text */}
                    <div className="md:col-span-7">
                      <span className="font-mono text-[9px] text-[#FF3CAC] font-extrabold tracking-widest block uppercase mb-1">
                        TIMELINE SYNOPSIS
                      </span>
                      <h3 className="text-xl md:text-2xl font-black text-white italic tracking-tight uppercase mb-3">
                        {STORY_MOMENTS[activeIndex].title}
                      </h3>
                      <p className="text-gray-400 text-xs md:text-sm font-sans tracking-wide leading-relaxed">
                        {STORY_MOMENTS[activeIndex].description}
                      </p>
                    </div>

                    {/* Highly-styled Comic Text Box (With quote speech-like look) */}
                    <div className="md:col-span-5 bg-[#0e0c1f] border-2 border-[#00D9FF] rounded-lg p-4 relative shadow-lg">
                      {/* Pointer vector triangle */}
                      <div className="absolute top-1/2 -left-2.5 -translate-y-1/2 w-0 h-0 border-y-8 border-y-transparent border-r-8 border-r-[#00D9FF] hidden md:block" />
                      
                      <div className="flex items-center space-x-1 mb-1.5">
                        <Zap size={11} className="text-cyan-400 animate-pulse" />
                        <span className="text-[8px] font-mono text-cyan-400 uppercase tracking-widest font-bold">
                          COMIC PANEL SCRIPT
                        </span>
                      </div>

                      <p className="text-white text-[10px] md:text-xs font-mono font-bold tracking-tight italic leading-relaxed text-shadow-cyan">
                        "{STORY_MOMENTS[activeIndex].panelText}"
                      </p>
                    </div>
                  </div>

                  {/* Action Link Details */}
                  <div className="flex flex-row justify-between items-center border-t border-neutral-900 mt-6 pt-5">
                    <span className="text-neutral-500 font-mono text-[10px] tracking-wider uppercase">
                      BEYOND_SCANNER_v1.08 // OFFICIALLY STAMPED
                    </span>
                    <button
                      onClick={() => setActiveIndex((prev) => (prev + 1) % STORY_MOMENTS.length)}
                      className="flex items-center space-x-1.5 text-xs text-cyan-400 hover:text-white font-mono uppercase bg-[#110920] border border-neutral-800 hover:border-cyan-500 px-4 py-2 skew-x-[-12deg] transition-all duration-300 pointer-events-auto cursor-pointer"
                    >
                      <div className="skew-x-[12deg] flex items-center space-x-1.5">
                        <span>Next Chronicle</span>
                        <ArrowUpRight size={12} />
                      </div>
                    </button>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
