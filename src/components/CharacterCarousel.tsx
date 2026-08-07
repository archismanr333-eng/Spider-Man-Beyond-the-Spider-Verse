import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { CHARACTERS } from "../data";
import { Character } from "../types";
import { Sliders, Sparkles, Award, PlayCircle, Eye, ShieldCheck, Film, Globe, Zap, BookOpen, Layers, CheckCircle2, Users } from "lucide-react";
import GlitchText from "./GlitchText";

export default function CharacterCarousel() {
  const [activeId, setActiveId] = useState("miles");
  const [viewMode, setViewMode] = useState<"video" | "dossier" | "metrics">("video");
  const [burstText, setBurstText] = useState<string | null>(null);
  const [burstCoords, setBurstCoords] = useState({ x: 0, y: 0 });

  const activeChar = CHARACTERS.find((c) => c.id === activeId) || CHARACTERS[0];

  const handleCardClick = (charId: string) => {
    setActiveId(charId);
    // Always default to video view when switching characters to showcase cinematic UX
    setViewMode("video");
  };

  const handleCardMouseEnter = (e: React.MouseEvent<HTMLButtonElement>, char: Character) => {
    // Determine random location around hover area for comic impact bursts
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.random() * (rect.width - 60) + 30;
    const y = Math.random() * (rect.height / 2) + 20;

    setBurstText(char.soundEffect);
    setBurstCoords({ x, y });
  };

  const handleCardMouseLeave = () => {
    setBurstText(null);
  };

  return (
    <section
      id="showcase"
      className="relative w-full min-h-screen bg-[#050505] py-20 px-4 sm:px-6 md:px-12 flex flex-col justify-center items-center z-10 border-b border-neutral-900 overflow-hidden"
    >
      {/* Background neon radial glows for character theme syncing */}
      <div 
        className="absolute bottom-10 right-1/4 w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none z-0 transition-all duration-1000 ease-in-out opacity-25"
        style={{ backgroundColor: activeChar.colorScheme.bgGlow }}
      />

      <div className="w-full max-w-7xl z-10">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 border-b border-neutral-800 pb-6">
          <div>
            <div className="flex items-center space-x-2 text-[#FF003C] font-mono text-xs uppercase tracking-[0.25em] font-extrabold mb-2.5">
              <span className="w-2.5 h-2.5 bg-[#FF003C] rounded-full animate-ping" />
              <GlitchText text="SPIDER_SOCIETY_DOSSIERS_ROOT" triggerInterval={8500} glitchDuration={900} />
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight italic text-shadow-glitch">
              <GlitchText text="CHARACTER " triggerInterval={12000} glitchDuration={900} /><span className="text-cyan-400"><GlitchText text="ARCHIVES" triggerInterval={10000} glitchDuration={1000} /></span>
            </h2>
          </div>
          <p className="text-gray-400 font-mono text-xs max-w-md mt-3 md:mt-0 leading-relaxed text-left md:text-right">
            SELECT A COMBATANT TO LAUNCH THEIR SPIDER-VERSE (2018) CINEMATIC INTRO VIDEO, EARTH ORIGIN SPECIFICATIONS, AND COMBAT METRICS.
          </p>
        </div>

        {/* CHARACTER GRID SYSTEM */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: CHARACTER CARD LIST SELECTION */}
          <div className="lg:col-span-12 xl:col-span-4 flex flex-col space-y-3 justify-start max-h-[620px] overflow-y-auto pr-1 custom-scrollbar">
            <div className="flex items-center justify-between pl-1 mb-1 font-mono">
              <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest flex items-center space-x-1.5">
                <Users size={12} className="text-red-500" />
                <span>SELECT COMBATANT</span>
              </span>
              <span className="text-[9px] text-cyan-400 font-bold">6 VARIANTS</span>
            </div>

            {CHARACTERS.map((char) => {
              const isActive = char.id === activeId;
              const isMiles = char.id === "miles";

              return (
                <button
                  key={char.id}
                  onClick={() => handleCardClick(char.id)}
                  onMouseEnter={(e) => handleCardMouseEnter(e, char)}
                  onMouseLeave={handleCardMouseLeave}
                  className={`relative group w-full flex items-center justify-between p-3.5 skew-x-[-8deg] border transition-all duration-300 text-left pointer-events-auto overflow-hidden cursor-pointer ${
                    isActive
                      ? "bg-neutral-900/90 text-white"
                      : "bg-neutral-950/80 text-neutral-400 hover:bg-neutral-900/40"
                  }`}
                  style={{
                    borderColor: isActive ? char.colorScheme.primary : "rgba(38, 38, 38, 0.4)",
                    boxShadow: isActive ? `0 0 25px ${char.colorScheme.primary}30` : "none"
                  }}
                >
                  <div className="flex items-center space-x-3.5 skew-x-[8deg]">
                    {/* Character Avatar Icon Frame */}
                    <div 
                      className="w-11 h-11 rounded-sm border flex items-center justify-center font-mono font-black italic shadow-md text-sm text-neutral-200 relative shrink-0"
                      style={{ 
                        borderColor: char.colorScheme.primary,
                        background: `linear-gradient(135deg, rgba(10,10,10,0.9) 0%, ${char.colorScheme.primary}20 100%)`
                      }}
                    >
                      {char.hologramAsset}
                      
                      {/* Active green sync line indicator on card */}
                      {isActive && (
                        <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyan-400 border border-black animate-pulse" />
                      )}
                    </div>

                    <div>
                      <div className="flex items-center space-x-2">
                        <h4 className="font-sans font-black text-white text-base tracking-tight leading-none group-hover:scale-[1.02] transition-transform">
                          {char.name}
                        </h4>
                        {isMiles && (
                          <span className="px-1.5 py-0.2 bg-red-650 text-white text-[8px] font-mono font-black uppercase rounded">
                            VIDEO
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[9px] text-zinc-400 tracking-wider block mt-1">
                        {char.codename} // <span className="text-cyan-400">{char.earth}</span>
                      </span>
                    </div>
                  </div>

                  {/* Play video indicator tag */}
                  <div className="skew-x-[8deg] flex items-center space-x-1.5 font-mono text-[10px] text-neutral-400 group-hover:text-white">
                    <PlayCircle size={15} className={isActive ? "text-red-500 animate-pulse" : "text-neutral-500"} />
                  </div>

                  {/* RENDER COMIC INSTANT BURST ON HOVER DIRECTLY INSIDE THE ROW CORNER */}
                  {burstText && char.id === activeId && (
                    <div
                      className="absolute bg-yellow-400 text-black border-2 border-black font-mono font-black italic px-3 py-1 rounded shadow-md z-40 transform animate-[bounce_0.35s_ease_infinite] text-xs uppercase skew-x-[8deg]"
                      style={{
                        top: `${burstCoords.y}px`,
                        left: `${burstCoords.x}px`,
                        clipPath: "polygon(0% 15%, 15% 15%, 15% 0%, 85% 0%, 85% 15%, 100% 15%, 100% 85%, 85% 85%, 85% 100%, 15% 100%, 15% 85%, 0% 85%)",
                        textShadow: "1px 1px 0px white"
                      }}
                    >
                      {burstText}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* RIGHT: DOSSIER BOARD DISPLAY PANEL WITH EMBEDDED INTRO VIDEO */}
          <div className="lg:col-span-12 xl:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="bg-[#09090c] border border-neutral-800 p-6 md:p-8 flex flex-col justify-between h-full relative overflow-hidden shadow-2xl"
                style={{
                  boxShadow: `0 0 45px ${activeChar.colorScheme.primary}20`
                }}
              >
                {/* Visual Glass background hologram badge */}
                <div className="absolute top-0 right-0 p-8 opacity-5 text-gray-100 font-black italic font-mono text-9xl pointer-events-none select-none">
                  {activeChar.hologramAsset}
                </div>

                {/* Subtitle / Header info row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 border-b border-neutral-800 pb-5 z-10">
                  <div className="flex items-center space-x-3">
                    <span 
                      className="w-3.5 h-3.5 rounded-full inline-block animate-pulse shrink-0"
                      style={{ backgroundColor: activeChar.colorScheme.primary }}
                    />
                    <div>
                      <div className="flex items-center space-x-2 font-mono text-[9px] uppercase tracking-widest">
                        <span className="text-cyan-400 font-extrabold">CODENAME RECRUIT // ACTIVE DOSSIER</span>
                        <span className="text-neutral-500">•</span>
                        <span className="text-red-500 font-bold">{activeChar.actor}</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight italic text-shadow-glitch">
                        {activeChar.name}
                      </h3>
                    </div>
                  </div>

                  {/* Mode switcher tabs: [ 🎬 VIDEO INTRO ], [ 📄 DOSSIER ], [ 📊 METRICS ] */}
                  <div className="flex items-center space-x-1.5 font-mono text-[10px] uppercase font-bold">
                    <button
                      onClick={() => setViewMode("video")}
                      className={`px-3 py-1.5 border transition-all flex items-center space-x-1.5 cursor-pointer ${
                        viewMode === "video"
                          ? "bg-red-650 text-white border-red-500 shadow-neon-red"
                          : "bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-white"
                      }`}
                    >
                      <Film size={12} />
                      <span>CINEMATIC INTRO</span>
                    </button>

                    <button
                      onClick={() => setViewMode("dossier")}
                      className={`px-3 py-1.5 border transition-all flex items-center space-x-1.5 cursor-pointer ${
                        viewMode === "dossier"
                          ? "bg-cyan-950 text-cyan-300 border-cyan-500 shadow-neon-cyan"
                          : "bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-white"
                      }`}
                    >
                      <BookOpen size={12} />
                      <span>ORIGIN BRIEF</span>
                    </button>

                    <button
                      onClick={() => setViewMode("metrics")}
                      className={`px-3 py-1.5 border transition-all flex items-center space-x-1.5 cursor-pointer ${
                        viewMode === "metrics"
                          ? "bg-purple-950 text-purple-300 border-purple-500 shadow-neon-purple"
                          : "bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-white"
                      }`}
                    >
                      <Sliders size={12} />
                      <span>METRICS</span>
                    </button>
                  </div>
                </div>

                {/* VIEW MODE 1: CINEMATIC INTRO VIDEO PLAYER (Focus on Miles Morales 2018 Intro) */}
                {viewMode === "video" && (
                  <div className="space-y-6 z-10">
                    
                    {/* VIDEO FRAME HUD CONTAINER */}
                    <div className="relative w-full aspect-video bg-black border border-neutral-800 group overflow-hidden shadow-2xl">
                      {/* Ambient background glow */}
                      <div 
                        className="absolute -inset-4 opacity-30 blur-2xl pointer-events-none"
                        style={{ backgroundColor: activeChar.colorScheme.primary }}
                      />

                      {/* YouTube Video Stream Embed */}
                      {activeChar.videoUrl ? (
                        <iframe
                          className="w-full h-full object-cover relative z-10"
                          src={activeChar.videoUrl}
                          title={activeChar.videoTitle || `${activeChar.name} Introduction Video`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-neutral-900 text-neutral-400 font-mono text-xs p-6 text-center">
                          <Film size={32} className="text-red-500 mb-2 animate-bounce" />
                          <span>MULTIVERSE FEED LINKING // STREAM READY</span>
                        </div>
                      )}

                      {/* HUD Top Bar Overlay */}
                      <div className="absolute top-3 left-3 z-20 bg-black/80 backdrop-blur-md px-3 py-1 border border-red-500/40 text-[9px] font-mono text-white tracking-widest font-bold uppercase flex items-center space-x-2">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        <span>{activeChar.videoTitle || "SPIDER-MAN: INTO THE SPIDER-VERSE (2018) MOVIE INTRO"}</span>
                      </div>
                    </div>

                    {/* DEDICATED DESCRIPTION OF MILES MORALES & HIS UNIVERSE (EARTH-1610) */}
                    <div className="bg-neutral-900/60 border border-neutral-800 p-5 space-y-4">
                      
                      <div className="flex items-center justify-between border-b border-neutral-800 pb-3 font-mono">
                        <div className="flex items-center space-x-2 text-xs font-black text-cyan-400 uppercase">
                          <Globe size={14} />
                          <span>UNIVERSE BRIEF // {activeChar.earth}</span>
                        </div>
                        <span className="text-[10px] text-red-500 font-extrabold uppercase">
                          MARVEL // INTO THE SPIDER-VERSE (2018)
                        </span>
                      </div>

                      {/* Character & Universe Description */}
                      <div className="space-y-3">
                        <p className="text-neutral-300 font-sans text-xs sm:text-sm leading-relaxed">
                          {activeChar.description}
                        </p>

                        {activeChar.universeDetails && (
                          <div className="p-3 bg-black/60 border border-neutral-800 text-neutral-400 font-mono text-xs leading-relaxed">
                            <span className="text-cyan-400 font-extrabold uppercase block mb-1">
                              [ REALM ARCHITECTURE: {activeChar.earth} ]
                            </span>
                            {activeChar.universeDetails}
                          </div>
                        )}
                      </div>

                      {/* Origin Highlights */}
                      {activeChar.introHighlights && (
                        <div>
                          <span className="font-mono text-[10px] text-zinc-400 font-extrabold uppercase tracking-widest block mb-2">
                            CANON ORIGIN HIGHLIGHTS:
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs">
                            {activeChar.introHighlights.map((highlight, i) => (
                              <div key={i} className="flex items-start space-x-2 text-white bg-neutral-950 p-2 border border-neutral-800/80">
                                <CheckCircle2 size={14} className="text-red-500 shrink-0 mt-0.5" />
                                <span className="text-[11px] leading-tight text-neutral-300">{highlight}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                    </div>

                  </div>
                )}

                {/* VIEW MODE 2: DOSSIER PROFILE */}
                {viewMode === "dossier" && (
                  <div className="space-y-6 z-10">
                    
                    {/* Tagline quote block */}
                    <div className="relative border-l-2 p-4 bg-neutral-900/60 rounded-r-lg" style={{ borderColor: activeChar.colorScheme.primary }}>
                      <span className="font-mono text-[9px] text-cyan-400 uppercase font-black block tracking-widest mb-1">
                        ESTABLISHED CORE DIALOGUE
                      </span>
                      <p className="text-white font-mono font-black italic text-sm leading-relaxed tracking-tight">
                        "{activeChar.tagline}"
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      <div className="space-y-4 bg-neutral-900/50 p-5 border border-neutral-800">
                        <h5 className="font-mono text-[10px] text-red-500 font-extrabold tracking-widest uppercase">
                          ORIGIN PROFILE & BRIEF
                        </h5>
                        <p className="text-neutral-300 font-sans text-xs sm:text-sm leading-relaxed">
                          {activeChar.origin}
                        </p>

                        <div className="pt-2 border-t border-neutral-800 font-mono text-xs">
                          <span className="text-neutral-500 block text-[10px]">SIGNATURE WEAPON / EQUIPMENT:</span>
                          <span className="text-white font-black">{activeChar.signatureWeapon}</span>
                        </div>
                      </div>

                      <div className="space-y-4 bg-neutral-900/50 p-5 border border-neutral-800">
                        <h5 className="font-mono text-[10px] text-cyan-400 font-extrabold tracking-widest uppercase">
                          SIGNATURE ANOMALIES & ABILITIES
                        </h5>
                        <ul className="space-y-2.5">
                          {activeChar.abilities.map((ability, idx) => (
                            <li key={idx} className="flex items-start space-x-2 text-xs text-white">
                              <span 
                                className="w-2 h-2 rounded-full mt-1 shrink-0" 
                                style={{ backgroundColor: activeChar.colorScheme.primary }}
                              />
                              <span className="font-mono text-zinc-200 font-bold">{ability}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                    </div>

                  </div>
                )}

                {/* VIEW MODE 3: COMBAT METRICS */}
                {viewMode === "metrics" && (
                  <div className="space-y-6 z-10">
                    
                    <div className="bg-neutral-900/60 border border-neutral-800 p-6 rounded-lg">
                      <div className="flex items-center space-x-2 mb-4 border-b border-neutral-800 pb-3">
                        <Sliders size={16} className="text-cyan-400 animate-pulse" />
                        <span className="text-xs font-mono text-white font-extrabold tracking-widest uppercase">
                          DIMENSIONAL COMBAT & QUANTUM METRICS
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono">
                        
                        <div className="space-y-4">
                          <div>
                            <div className="flex justify-between text-xs text-zinc-400 mb-1 font-bold">
                              <span>STRENGTH CAPACITY</span>
                              <span className="text-white">{activeChar.stats.strength}%</span>
                            </div>
                            <div className="w-full bg-black h-2 rounded-full overflow-hidden border border-neutral-800">
                              <div 
                                className="h-full transition-all duration-1000 ease-out" 
                                style={{ 
                                  width: `${activeChar.stats.strength}%`,
                                  backgroundColor: activeChar.colorScheme.primary 
                                }} 
                              />
                            </div>
                          </div>

                          <div>
                            <div className="flex justify-between text-xs text-zinc-400 mb-1 font-bold">
                              <span>ACROBATIC AGILITY</span>
                              <span className="text-white">{activeChar.stats.agility}%</span>
                            </div>
                            <div className="w-full bg-black h-2 rounded-full overflow-hidden border border-neutral-800">
                              <div 
                                className="h-full transition-all duration-1000 ease-out" 
                                style={{ 
                                  width: `${activeChar.stats.agility}%`,
                                  backgroundColor: activeChar.colorScheme.primary 
                                }} 
                              />
                            </div>
                          </div>

                          <div>
                            <div className="flex justify-between text-xs text-zinc-400 mb-1 font-bold">
                              <span>INTELLECT / COMPUTING</span>
                              <span className="text-white">{activeChar.stats.intellect}%</span>
                            </div>
                            <div className="w-full bg-black h-2 rounded-full overflow-hidden border border-neutral-800">
                              <div 
                                className="h-full transition-all duration-1000 ease-out" 
                                style={{ 
                                  width: `${activeChar.stats.intellect}%`,
                                  backgroundColor: activeChar.colorScheme.primary 
                                }} 
                              />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <div className="flex justify-between text-xs text-zinc-400 mb-1 font-bold">
                              <span>ACTIVE SENSORY STEALTH</span>
                              <span className="text-white">{activeChar.stats.stealth}%</span>
                            </div>
                            <div className="w-full bg-black h-2 rounded-full overflow-hidden border border-neutral-800">
                              <div 
                                className="h-full transition-all duration-1000 ease-out" 
                                style={{ 
                                  width: `${activeChar.stats.stealth}%`,
                                  backgroundColor: activeChar.colorScheme.primary 
                                }} 
                              />
                            </div>
                          </div>

                          <div>
                            <div className="flex justify-between text-xs text-zinc-400 mb-1 font-bold">
                              <span>MULTIVERSE COHERENCE</span>
                              <span className="text-white">{activeChar.stats.multiverseSync}%</span>
                            </div>
                            <div className="w-full bg-black h-2 rounded-full overflow-hidden border border-neutral-800">
                              <div 
                                className="h-full transition-all duration-1000 ease-out" 
                                style={{ 
                                  width: `${activeChar.stats.multiverseSync}%`,
                                  backgroundColor: activeChar.colorScheme.primary 
                                }} 
                              />
                            </div>
                          </div>

                          <div className="p-3 bg-black border border-neutral-800 text-[10px] text-neutral-400">
                            STATUS: combat readiness index matches expected Canon thresholds for Earth-{activeChar.earth}.
                          </div>
                        </div>

                      </div>
                    </div>

                  </div>
                )}

                {/* Card Floor details */}
                <div className="border-t border-neutral-800 pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between font-mono text-[9px] text-[#FF003C] tracking-widest font-extrabold uppercase mt-6 gap-2 z-10">
                  <span>ACTOR PORTRAYAL: {activeChar.actor}</span>
                  <div className="flex items-center space-x-1.5 text-cyan-400">
                    <ShieldCheck size={12} />
                    <span>APPROVED FOR ACTION // DATA INTEGRITY OK</span>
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
