import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MULTIVERSE_NODES } from "../data";
import { MultiverseNode } from "../types";
import { Compass, ShieldAlert, Sparkles, Network, Terminal, Cpu } from "lucide-react";
import GlitchText from "./GlitchText";

export default function MultiverseMap() {
  const [activeNodeId, setActiveNodeId] = useState("m-1610");

  const activeNode = MULTIVERSE_NODES.find((node) => node.id === activeNodeId) || MULTIVERSE_NODES[0];

  return (
    <section
      id="explorer"
      className="relative w-full min-h-screen bg-[#050505] py-24 px-6 md:px-12 flex flex-col justify-center items-center z-10 border-b border-neutral-900"
    >
      {/* Outer ambient styling grid */}
      <div className="absolute top-1/2 left-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/3 right-10 w-96 h-96 bg-red-500/5 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="w-full max-w-7xl">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-neutral-800 pb-8">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 font-mono text-xs uppercase tracking-[0.25em] font-extrabold mb-3 cursor-pointer">
              <span className="w-2 h-2 bg-cyan-400 rounded-full animate-ping animate-pulse" />
              <GlitchText text="MULTIVERSE_TRANSIT_CORE_SCANNER" triggerInterval={9500} glitchDuration={900} />
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight italic text-shadow-glitch cursor-pointer">
              <GlitchText text="DIMENSIONAL " triggerInterval={14000} glitchDuration={950} /><span className="text-red-500"><GlitchText text="EXAMINER" triggerInterval={10500} glitchDuration={1050} /></span>
            </h2>
          </div>
          <p className="text-gray-400 font-mono text-xs max-w-md mt-4 md:mt-0 leading-relaxed text-left md:text-right">
            SCAN STATUS: STABLE TRACE // ACCESS CORE COORDINATE NODES TO AUDIT DANGER METRICS AND CANON INTRUSIONS.
          </p>
        </div>

        {/* INTERACTIVE BOARD GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch z-10 relative">
          
          {/* LEFT COLUMN: THE INTERACTIVE GRAPH MAP DESIGN (PERCENTAGE LOCATORS) */}
          <div className="lg:col-span-12 xl:col-span-7 bg-neutral-950/70 border border-neutral-800 p-6 flex flex-col justify-between min-h-[400px] md:min-h-[500px] relative overflow-hidden group shadow-neon-cyan">
            
            {/* Holographic Radar Circular grids background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] md:w-[480px] md:h-[480px] border border-neutral-900 rounded-full pointer-events-none z-0 flex items-center justify-center">
              <div className="w-[240px] h-[240px] md:w-[320px] md:h-[320px] border border-neutral-900/40 rounded-full" />
              <div className="w-[120px] h-[120px] md:w-[160px] md:h-[160px] border border-neutral-900/20 rounded-full" />
            </div>

            {/* Sweep radar animation line */}
            <div className="absolute inset-0 bg-gradient-radial-radar pointer-events-none z-0 opacity-60 animate-[spin_10s_linear_infinite]" />

            {/* Holographic Scanline layer */}
            <div className="absolute inset-0 scanlines-overlay pointer-events-none z-15" />

            {/* Map Header details */}
            <div className="flex justify-between items-center border-b border-neutral-900 pb-3 z-10 relative">
              <div className="flex items-center space-x-2">
                <Network size={14} className="text-cyan-400 animate-pulse" />
                <span className="text-[10px] font-mono text-neutral-400 font-extrabold uppercase tracking-widest">
                  SECTOR_CHRONOMETRIC_MATRIX
                </span>
              </div>
              <span className="text-[9px] font-mono text-neutral-500 bg-neutral-900 px-2 py-0.5 border border-neutral-800 skew-x-[-8deg]">
                <div className="skew-x-[8deg]">ZOOM: 200% // AUTO_ALIGN</div>
              </span>
            </div>

            {/* PORTAL HOTSPOT MAP FIELD (Nodes mapped as coordinate dots) */}
            <div className="relative w-full flex-grow mt-6 min-h-[300px] z-10 select-none">
              
              {/* Dynamic Coordinate Lines back-connecting to the current activated Node */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
                <defs>
                  <linearGradient id="laser" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FF003C" />
                    <stop offset="100%" stopColor="#00D9FF" />
                  </linearGradient>
                </defs>
                {MULTIVERSE_NODES.map((node) => {
                  if (node.id === activeNodeId) return null;
                  return (
                    <line
                      key={`line-${node.id}`}
                      x1={`${activeNode.coords.x}%`}
                      y1={`${activeNode.coords.y}%`}
                      x2={`${node.coords.x}%`}
                      y2={`${node.coords.y}%`}
                      stroke="url(#laser)"
                      strokeWidth="0.5"
                      strokeDasharray="4, 12"
                      className="animate-[dash_6s_linear_infinite]"
                    />
                  );
                })}
              </svg>

              {/* RENDER THE INTERACTIVE FLOATING PORTALS */}
              {MULTIVERSE_NODES.map((node) => {
                const isActive = node.id === activeNodeId;
                const isThreatCritical = node.threatLevel === "COLLAPSING" || node.threatLevel === "CRITICAL";
                return (
                  <button
                    key={node.id}
                    onClick={() => setActiveNodeId(node.id)}
                    className="absolute p-0.5 pointer-events-auto transform -translate-x-1/2 -translate-y-1/2 focus:outline-none focus:ring-1 focus:ring-cyan-500 rounded-full cursor-pointer"
                    style={{
                      left: `${node.coords.x}%`,
                      top: `${node.coords.y}%`,
                    }}
                  >
                    <div className="relative flex items-center justify-center p-3 text-white">
                      {/* Interactive ring */}
                      {isActive ? (
                        <>
                          <div className="absolute w-8 h-8 rounded-full bg-red-500/30 animate-ping border border-red-500" />
                          <div className="absolute w-6 h-6 rounded-full border border-cyan-400 rotate-45 animate-spin" />
                          <div className="w-4 h-4 rounded-full bg-red-650" />
                        </>
                      ) : (
                        <>
                          <div className={`absolute w-5 h-5 rounded-full border border-dashed hover:animate-spin duration-1000 ${isThreatCritical ? "border-red-500/60" : "border-neutral-700"}`} />
                          <div className={`w-2.5 h-2.5 rounded-full ${isThreatCritical ? "bg-red-500 animate-pulse" : "bg-cyan-500"}`} />
                        </>
                      )}

                      {/* Earth label badge above node dot */}
                      <span className={`absolute -top-7 left-1/2 -translate-x-1/2 font-mono text-[8px] sm:text-[10px] whitespace-nowrap px-1.5 py-0.5 rounded border skew-x-[-8deg] ${
                        isActive 
                           ? "bg-[#0c051a] text-cyan-400 border-cyan-500/80 font-black shadow-md shadow-cyan-950" 
                           : "bg-neutral-900/95 text-neutral-400 border-neutral-800"
                        }`}
                      >
                        <div className="skew-x-[8deg]">{node.designation}</div>
                      </span>
                    </div>
                  </button>
                );
              })}

            </div>

            {/* Bottom coordinate diagnostics legend */}
            <div className="border-t border-neutral-900 pt-3 flex flex-row justify-between items-center text-[9px] font-mono text-zinc-500 z-10 relative mt-4">
              <span className="flex items-center space-x-1">
                <Cpu size={11} className="text-zinc-500" />
                <span>MULTIPLE TIMELINES DEVIANCE: OK</span>
              </span>
              <span>GRID COORDS: SEC_X | SEC_Y</span>
            </div>

          </div>

          {/* RIGHT COLUMN: CHOSEN NODE DETAILED READOUT (Holographic Slider Card) */}
          <div className="lg:col-span-12 xl:col-span-5 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeNodeId}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="bg-neutral-950 border border-neutral-800 p-6 md:p-8 flex flex-col justify-between h-full relative shadow-neo-glow"
              >
                {/* Sector header badge */}
                <div className="border-b border-neutral-900 pb-5 mb-6 flex justify-between items-start">
                  <div>
                    <span className="font-mono text-[8.5px] text-[#FF3CAC] font-extrabold tracking-widest block uppercase mb-1">
                      TRANSIT AUDIT DIAGNOSTIC
                    </span>
                    <h3 className="text-2xl font-black text-white italic tracking-tight uppercase">
                      {activeNode.name}
                    </h3>
                  </div>

                  {/* designation */}
                  <span className="font-mono text-xs text-white border border-neutral-800 bg-neutral-900 px-3 py-1 font-bold shadow skew-x-[-12deg]">
                    <div className="skew-x-[12deg]">{activeNode.designation}</div>
                  </span>
                </div>

                {/* Threat level warning card banner */}
                <div className={`border p-4 rounded-md mb-6 flex items-center space-x-3.5 ${activeNode.dangerColor}`}>
                  <ShieldAlert size={20} className="shrink-0 animate-bounce" />
                  <div>
                    <div className="font-mono text-[9px] tracking-wider uppercase opacity-60">TIMELINE THREAT CLASSIFICATION</div>
                    <div className="font-mono text-sm font-black tracking-widest">{activeNode.threatLevel}</div>
                  </div>
                </div>

                {/* Resident specs */}
                <div className="space-y-4 mb-6 text-left">
                  <div>
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block mb-0.5">PRIMARY HERO OCCUPANT</span>
                    <span className="text-white text-sm font-bold block">{activeNode.primaryResident}</span>
                  </div>

                  <div>
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">VISUAL SECTOR ATMOSPHERE</span>
                    <span className="text-gray-300 text-xs leading-relaxed block">{activeNode.visualTheme}</span>
                  </div>

                  <div>
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block mb-1">STORY ARCHITECTURE CORRELATION</span>
                    <span className="text-gray-400 text-xs leading-relaxed block">{activeNode.storyRelevance}</span>
                  </div>
                </div>

                {/* Visual diagnostic mock bar sweep */}
                <div className="bg-[#0e0c1f] p-4 rounded border border-purple-500/35 relative overflow-hidden flex flex-col justify-between h-20 mb-6">
                  <div className="flex justify-between items-center text-[9px] font-mono text-cyan-400">
                    <span>HOLO_TRANSIT_GRID</span>
                    <span>ACTIVE SIGNAL: LATENCY 14MS</span>
                  </div>
                  <div className="w-full bg-black/60 h-2 rounded overflow-hidden flex relative">
                    <div className="bg-cyan-500 h-full w-[80%] animate-pulse" />
                    <div className="absolute top-0 bottom-0 left-[80%] w-0.5 bg-white animate-ping" />
                  </div>
                </div>

                {/* Cabinet Footing */}
                <div className="border-t border-neutral-900 pt-4 flex justify-between items-center font-mono text-[9px] text-neutral-500 mt-auto">
                  <span>SYSTEM CORRELATION UNIT</span>
                  <span>SECTOR TRACED READY</span>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
