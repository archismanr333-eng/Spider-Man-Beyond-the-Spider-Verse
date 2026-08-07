import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, ArrowRight, Share2, Download, Zap, Award, RefreshCw, Layers, ShieldCheck } from "lucide-react";
import { SpiderVariant } from "../types";
import GlitchText from "./GlitchText";

export default function VariantGenerator() {
  const [powerType, setPowerType] = useState("bio-electric-discharge");
  const [accentColor, setAccentColor] = useState("neon-cyan");
  const [accessory, setAccessory] = useState("hoodie-sneakers");
  const [personality, setPersonality] = useState("rebellious-humorous");
  const [customPrompt, setCustomPrompt] = useState("");
  
  const [generating, setGenerating] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState<SpiderVariant | null>(null);
  const [unlockedAnimation, setUnlockedAnimation] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Simulated progression messages for cinematic diagnostic loader
  const progressLogs = [
    "OPENING MULTIVERSAL SENSOR NODE...",
    "CALIBRATING CANON SECTORS ON CHRONO-PORTAL...",
    "ISOLATING ENTITY TRAITS AND ALCHEMAX LAB CODES...",
    "PROXIFYING SYNTHETIC GENOME ENCODER...",
    "COMPUTING FATE COEFFICIENTS WITH GEMINI 3.5 APEX REACTOR...",
    "STABILIZING QUANTUM PROFILE... READYING DOSSIER MAPS!"
  ];

  const triggerGeneration = async () => {
    setGenerating(true);
    setResult(null);
    setUnlockedAnimation(false);
    setErrorMsg(null);
    setLoadingStep(0);

    // Dynamic timer to step through cinematic loaders
    const logsInterval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev < progressLogs.length - 1) return prev + 1;
        clearInterval(logsInterval);
        return prev;
      });
    }, 700);

    try {
      const response = await fetch("/api/generate-variant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          powerType,
          accentColor,
          accessory,
          personality,
          customPrompt,
        }),
      });

      clearInterval(logsInterval);

      if (!response.ok) {
        throw new Error("Timeline sync protocol interrupted. Try again later.");
      }

      const rawData = await response.json();
      setResult(rawData);
      setUnlockedAnimation(true);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "An expected canon warp error occurred.");
    } finally {
      setGenerating(false);
    }
  };

  const handleShare = () => {
    if (!result) return;
    const text = `I generated my Spider-Verse variant: ${result.spiderName} from ${result.earthDesignation} on the Beyond the Spider-Verse experience! Generate yours!`;
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  };

  const handleDownloadWallpaper = () => {
    if (!result) return;
    // Mock wallpaper trigger downloading raw text file representing their dossier card to create fun interaction
    const fileContents = `
========================================
SPIDER-VERSE OFFICIAL ARCHIVE DOSSIER
========================================
ID CLASSIFICATION: ${result.spiderName}
UNIVERSE HOME: ${result.earthDesignation}
----------------------------------------
ORIGIN STORY:
${result.originStory}

SIGNATURE ABILITY:
${result.signatureAbility}

SUIT DESIGN THEME:
${result.suitTheme}

KEY TEAM ALLIES: ${result.keyAllies.join(", ")}
ARCH NEMESIS: ${result.archNemesis}
----------------------------------------
COMBAT STAT SHEET:
- Acrobatics: ${result.stats.acrobatics}/100
- Combat: ${result.stats.combat}/100
- Tech-Gadgetry: ${result.stats.tech}/100
- Stealth/Ambush: ${result.stats.stealth}/100
- Multiverse Cohesion: ${result.stats.multiverseSync}/100

APPROVED BY SIDER SOCIETY TRANSIT SYSTEMS SEC-99
    `.trim();

    const blob = new Blob([fileContents], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${result.spiderName.toLowerCase().replace(/\s+/g, "_")}_dossier.txt`;
    link.click();
  };

  return (
    <section
      id="generator"
      className="relative w-full min-h-screen bg-[#050505] py-24 px-6 md:px-12 flex flex-col justify-center items-center z-10 border-b border-neutral-900"
    >
      {/* Background portal circle */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[130px] pointer-events-none z-0" />

      <div className="w-full max-w-7xl z-10">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-neutral-800 pb-8">
          <div>
            <div className="flex items-center space-x-2 text-purple-400 font-mono text-xs uppercase tracking-[0.25em] font-extrabold mb-3 cursor-pointer">
              <span className="w-2 h-2 bg-purple-400 rounded-full animate-ping animate-pulse" />
              <GlitchText text="SPIDER_GENOM_SYNAPSE_MODULATOR" triggerInterval={8000} glitchDuration={850} />
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight italic text-shadow-glitch cursor-pointer">
              <GlitchText text="SPIDER VARIANT " triggerInterval={11000} glitchDuration={950} /><span className="text-purple-400 font-black"><GlitchText text="GENERATOR" triggerInterval={13000} glitchDuration={1000} /></span>
            </h2>
          </div>
          <p className="text-gray-400 font-mono text-xs max-w-md mt-4 md:mt-0 leading-relaxed text-left md:text-right">
            TRANSIT PERMISSIONS: ACCESS GRANTED // DESIGN YOUR UNIQUE AVATAR CLASSIFICATION VIA ENHANCED DEEP SPACE SYNAPSE.
          </p>
        </div>

        {/* WORKSTATION GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* CONTROL RIG INPUT PANEL (LGC 5) */}
          <div className="lg:col-span-12 xl:col-span-5 bg-neutral-950 border border-neutral-800 p-6 flex flex-col justify-between shadow-neon-purple">
            <div className="space-y-6">
              
              <div className="flex items-center space-x-2 border-b border-neutral-900 pb-3 mb-4">
                <Layers size={14} className="text-purple-400" />
                <span className="text-[10px] font-mono text-zinc-400 font-extrabold tracking-widest uppercase">
                  BIOLOGICAL PARAMETERS
                </span>
              </div>

              {/* Power choice */}
              <div>
                <label className="text-[10px] font-mono text-zinc-400 font-bold block mb-2 uppercase tracking-wider">
                  1. Power Grid Specialty
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { val: "synthetic-venom", label: "Bio-Electric Venom" },
                    { val: "quantum-phasing", label: "Quantum Phasing" },
                    { val: "mystic-mandala", label: "Mystic Mandalas" },
                    { val: "nanotech", label: "Nanotech Lattice" }
                  ].map((item) => (
                    <button
                      key={item.val}
                      onClick={() => setPowerType(item.val)}
                      className={`px-3 py-2 text-xs font-mono rounded border text-center transition-all pointer-events-auto skew-x-[-8deg] cursor-pointer ${
                        powerType === item.val
                          ? "bg-purple-950/40 border-purple-500 text-purple-300 font-black shadow-neon-purple"
                          : "bg-neutral-900/30 border-neutral-800 text-neutral-500 hover:border-neutral-700 hover:text-white"
                      }`}
                    >
                      <div className="skew-x-[8deg]">{item.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Suit accent color */}
              <div>
                <label className="text-[10px] font-mono text-zinc-400 font-bold block mb-2 uppercase tracking-wider">
                  2. Suit Color Accent
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { val: "electric-crimson", label: "Crimson", hex: "#FF003C" },
                    { val: "neon-cyan", label: "Cyan", hex: "#00D9FF" },
                    { val: "acid-yellow", label: "Acid Yellow", hex: "#E2FE00" },
                    { val: "neon-magenta", label: "Magenta", hex: "#FF3CAC" },
                    { val: "neon-lavender", label: "Lavender", hex: "#7A00FF" }
                  ].map((item) => (
                    <button
                      key={item.val}
                      onClick={() => setAccentColor(item.val)}
                      className={`p-2 text-[10px] font-mono rounded border flex items-center space-x-2 transition-all pointer-events-auto skew-x-[-8deg] cursor-pointer ${
                        accentColor === item.val
                          ? "bg-neutral-900 border-white text-white font-bold"
                          : "bg-neutral-900/40 border-neutral-800 text-neutral-500 hover:border-neutral-700"
                      }`}
                    >
                      <div className="skew-x-[8deg] flex items-center space-x-2">
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.hex }} />
                        <span>{item.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Wearing Accessories */}
              <div>
                <label className="text-[10px] font-mono text-zinc-400 font-bold block mb-2 uppercase tracking-wider">
                  3. Outer Street Attachment
                </label>
                <select
                  value={accessory}
                  onChange={(e) => setAccessory(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-purple-500 pointer-events-auto cursor-pointer"
                >
                  <option value="hoodie-sneakers">Canvas Sneakers & Oversized Hoodie</option>
                  <option value="cybernetic-eye-visor">Cybernetic Octa-Eye Visor</option>
                  <option value="heavy-spiked-vest">Spiked Anarchy Leather Vest</option>
                  <option value="mystic-mandala-wristlet">Mystic Mandala Ring Wristlets</option>
                  <option value="spray-paint-nozzles">Sub-Atmospheric Spray Paint Utility Belt</option>
                </select>
              </div>

              {/* Vibe / Personality */}
              <div>
                <label className="text-[10px] font-mono text-zinc-400 font-bold block mb-2 uppercase tracking-wider">
                  4. Core Character Ambience
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { val: "rebellious-humorous", label: "Humorous Rebel" },
                    { val: "brooding-silent", label: "Brooding Ninja" },
                    { val: "optimistic-academic", label: "Optimistic Scholar" },
                    { val: "stoic-leader", label: "Stoic Commander" }
                  ].map((item) => (
                    <button
                      key={item.val}
                      onClick={() => setPersonality(item.val)}
                      className={`px-3 py-1.5 text-[10px] font-mono rounded transition-all pointer-events-auto skew-x-[-8deg] cursor-pointer ${
                        personality === item.val
                          ? "bg-purple-650 text-white font-black shadow-neon-purple"
                          : "bg-neutral-900/60 text-neutral-400 hover:bg-neutral-800/80 hover:text-white"
                      }`}
                    >
                      <div className="skew-x-[8deg]">{item.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Free Text Custom Backstory Prompt */}
              <div>
                <label className="text-[10px] font-mono text-zinc-400 font-bold block mb-2 uppercase tracking-wider">
                  5. Inject Custom Origin Background (Optional)
                </label>
                <textarea
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  maxLength={180}
                  placeholder="e.g., A jazz saxophonist from 1920s Harlem who was bitten by an Alchemax temporal spider... which is why my webs vibrate musically."
                  className="w-full bg-neutral-900/60 border border-neutral-800 rounded px-3 py-2.5 text-xs text-gray-200 focus:outline-none focus:border-purple-500 h-20 placeholder-neutral-600 resize-none font-sans leading-relaxed pointer-events-auto"
                />
                <span className="text-[9px] font-mono text-zinc-600 mb-1 block text-right">
                  {customPrompt.length}/180 CHARACTER MATRIX MAX
                </span>
              </div>

            </div>

            {/* ACTION ENCODER SUBMIT BUTTON */}
            <div className="mt-8 border-t border-neutral-900 pt-5">
              <button
                onClick={triggerGeneration}
                disabled={generating}
                id="execute_generate_avatar_btn"
                className="w-full relative py-4 bg-gradient-to-r from-purple-700 via-fuchsia-700 to-purple-600 text-white hover:opacity-90 rounded font-mono font-black tracking-widest uppercase text-xs flex items-center justify-center space-x-2 pointer-events-auto transition-transform disabled:opacity-50 disabled:cursor-not-allowed shadow-neon-purple skew-x-[-12deg] border border-white/20 hover:scale-[1.01] cursor-pointer"
              >
                <div className="skew-x-[12deg] flex items-center justify-center space-x-2">
                  <Sparkles size={14} className="animate-pulse" />
                  <span>{generating ? "GATEWAY_BUSY // COMPILING..." : "ACTIVATE GATEWAY GENERATION"}</span>
                </div>
              </button>
            </div>

          </div>

          {/* DISPLAY CABINET PANEL SCREEN (LGC 7) */}
          <div className="lg:col-span-12 xl:col-span-7 bg-neutral-950 border border-neutral-800 p-6 flex flex-col justify-center items-center min-h-[500px] relative overflow-hidden shadow-neon-purple">
            
            {/* Scientific Hologram Scanline layer */}
            <div className="absolute inset-0 scanlines-overlay pointer-events-none z-10" />

            <AnimatePresence mode="wait">
              
              {/* STATUS 1: STANDBY GRID */}
              {!generating && !result && !errorMsg && (
                <motion.div
                  key="standby"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center max-w-sm flex flex-col items-center select-none"
                >
                  <div className="w-[120px] h-[120px] flex items-center justify-center relative mb-6">
                    <svg className="w-full h-full text-purple-900/50" viewBox="0 0 100 100">
                      <polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="3,3" />
                    </svg>
                    <div className="absolute inset-5 bg-purple-650/10 rounded-full border border-purple-500/30 flex items-center justify-center animate-pulse">
                      <Layers size={36} className="text-purple-400 animate-bounce" />
                    </div>
                  </div>

                  <h4 className="text-white font-sans font-black uppercase text-base italic tracking-tight mb-2">
                    WEAVER DECK OF ANOMALIES
                  </h4>
                  <p className="text-neutral-500 text-xs leading-relaxed font-mono">
                    Select your custom traits in the control console and click "ACTIVATE GATEWAY GENERATION" to run a sector-stabilized sync directly with our AI engine.
                  </p>
                </motion.div>
              )}

              {/* STATUS 2: SCI-FI PARALLEL LOADER HOLOGRAPH */}
              {generating && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full max-w-md flex flex-col items-stretch space-y-6 select-none"
                >
                  <div className="border border-purple-500/20 bg-neutral-900/30 p-6 rounded-lg text-center relative overflow-hidden flex flex-col items-center">
                    
                    {/* Glowing radar scan sweep */}
                    <div className="w-16 h-16 border-2 border-dashed border-purple-400 rounded-full flex items-center justify-center animate-spin mb-4">
                      <RefreshCw size={22} className="text-purple-400 animate-pulse" />
                    </div>

                    <h5 className="font-mono text-[11px] text-purple-400 font-extrabold tracking-widest uppercase mb-1">
                      ESTABLISHING ANOMALOUS OVERLAYS
                    </h5>
                    <div className="text-white text-xs font-mono font-black italic animate-pulse">
                      SYNCHRONIZING WITH SPIDER DATABASE...
                    </div>
                  </div>

                  {/* Progressive visual code output lines */}
                  <div className="bg-neutral-900 border border-neutral-950 p-4 rounded text-left font-mono text-[9px] leading-relaxed text-zinc-500 max-h-40 overflow-y-auto">
                    <div className="text-purple-500 font-bold">{"\u003E\u003E\u003E STARTING MULTIVERSAL PROCESS CORE"}</div>
                    {progressLogs.slice(0, loadingStep + 1).map((log, index) => (
                      <div key={index} className="flex space-x-2 text-shadow-cyan">
                        <span className="text-cyan-500">[{index + 1}]</span>
                        <span className="text-gray-300">{log}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* STATUS 3: SYSTEM WARPED CRITICAL EXCEPTION */}
              {errorMsg && (
                <motion.div
                  key="error"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center max-w-md p-6 border border-red-500/30 bg-red-500/5 rounded-lg select-none"
                >
                  <label className="text-[10px] font-mono text-rose-500 font-extrabold tracking-widest block uppercase mb-2">
                    CRITICAL MULTIVERSAL EXCEPTION
                  </label>
                  <h4 className="text-white hover:text-red-400 transition-colors font-sans font-black text-lg uppercase mb-3">
                    REACTOR CORES DE-SYNCHRONIZED
                  </h4>
                  <p className="text-neutral-400 text-xs leading-relaxed mb-6 font-mono">
                    {errorMsg}
                  </p>
                  <button
                    onClick={triggerGeneration}
                    className="px-5 py-2.5 bg-neutral-900 border border-neutral-800 hover:border-red-500 text-red-400 hover:text-white transition-colors text-xs font-mono uppercase rounded pointer-events-auto"
                  >
                    Recheck Portal Link
                  </button>
                </motion.div>
              )}

              {/* STATUS 4: GORGEOUS DYNAMIC PROFILE RESULT */}
              {result && !generating && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full flex flex-col justify-between h-full"
                >
                  
                  {/* Cinematic Achievement header with unlocked animation */}
                  {unlockedAnimation && (
                    <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-mono font-black text-[9px] px-3 py-1 rounded-full uppercase tracking-widest flex items-center space-x-1 shadow-lg animate-[bounce_1s_ease_1] z-40">
                      <Award size={10} />
                      <span>UNLOCKED: SPIDER-CARD SEC-99</span>
                    </div>
                  )}

                  {/* Result Header */}
                  <div className="border-b border-neutral-900 pb-5 mb-5 flex justify-between items-start">
                    <div>
                      <span className="font-mono text-[9px] text-[#00D9FF] font-extrabold tracking-widest block uppercase mb-1">
                        GENERATED DOSSIER // CERTIFIED ANOMALY
                      </span>
                      <h3 className="text-2xl md:text-3xl font-black text-white italic tracking-tight uppercase leading-none">
                        {result.spiderName}
                      </h3>
                    </div>

                    <span className="font-mono text-xs text-black bg-purple-500 px-3 py-1 font-bold rounded shadow italic">
                      {result.earthDesignation}
                    </span>
                  </div>

                  {/* Character origin / description blocks */}
                  <div className="space-y-4 text-left">
                    <div>
                      <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block mb-0.5">ORIGIN CHRONICLES</span>
                      <p className="text-gray-300 font-sans text-xs md:text-sm leading-relaxed">
                        {result.originStory}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block mb-0.5">PRIMARY POWER VECTOR</span>
                        <p className="text-white text-xs font-mono font-semibold">
                          {result.signatureAbility}
                        </p>
                      </div>

                      <div>
                        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block mb-0.5">SUIT TEXTURE COMPOSITION</span>
                        <p className="text-purple-400 text-xs font-mono font-semibold">
                          {result.suitTheme}
                        </p>
                      </div>
                    </div>

                    {/* Allies & Enemies */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-neutral-900 pt-3">
                      <div>
                        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block mb-0.5">KEY REQUISITE ALLIES</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {result.keyAllies.map((ally, idx) => (
                            <span key={idx} className="text-[9.5px] font-mono bg-neutral-900 border border-neutral-800 text-zinc-400 px-2 py-0.5 rounded">
                              {ally}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block mb-0.5">ARCH-VILLAIN NEMESIS</span>
                        <span className="text-red-400 text-xs font-mono font-semibold mt-1 block">
                          {result.archNemesis}
                        </span>
                      </div>
                    </div>

                    {/* Dynamic stats */}
                    <div className="border-t border-neutral-900 pt-4">
                      <div className="flex items-center space-x-1.5 mb-2.5">
                        <span className="text-[9px] font-mono text-neutral-500 font-extrabold tracking-widest uppercase">
                          SYNAPSE CALIBRATION MEASUREMENTS
                        </span>
                      </div>

                      <div className="grid grid-cols-5 gap-2.5 text-center">
                        {[
                          { val: result.stats.acrobatics, label: "ACROB" },
                          { val: result.stats.combat, label: "COMBAT" },
                          { val: result.stats.tech, label: "TECH" },
                          { val: result.stats.stealth, label: "STEALTH" },
                          { val: result.stats.multiverseSync, label: "SYNC" }
                        ].map((stat, idx) => (
                          <div key={idx} className="bg-neutral-900/60 p-2 border border-neutral-800 rounded">
                            <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-wider block mb-0.5">{stat.label}</span>
                            <span className="text-sm font-mono font-bold text-white">{stat.val}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Staging script block */}
                    <div className="bg-[#120a1c] border border-purple-500/20 p-3 rounded">
                      <span className="text-[8px] font-mono text-[#FF3CAC] uppercase block tracking-widest font-black mb-1">COMIC COVER VISUALIZATION</span>
                      <p className="text-gray-400 text-[10px] font-mono leading-relaxed italic">
                        "{result.comicCardPrompt}"
                      </p>
                    </div>

                  </div>

                  {/* Interactive Wallpaper downloading & sharing CTA */}
                  <div className="border-t border-neutral-900 pt-5 flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 mt-6 pointer-events-auto">
                    <button
                      onClick={handleDownloadWallpaper}
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-2.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-white text-white rounded font-mono font-bold text-xs uppercase transition-colors"
                    >
                      <Download size={13} />
                      <span>Sync Dossier Map</span>
                    </button>

                    <button
                      onClick={handleShare}
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-2.5 bg-purple-650 hover:bg-purple-600 text-white rounded font-mono font-bold text-xs uppercase transition-colors shadow-md shadow-purple-950"
                    >
                      <Share2 size={13} />
                      <span>Transmit Code-99</span>
                    </button>

                    <button
                      onClick={() => {
                        setResult(null);
                        setUnlockedAnimation(false);
                      }}
                      className="p-2.5 bg-neutral-900 hover:bg-neutral-800 text-zinc-500 hover:text-white rounded border border-neutral-800 transition-colors"
                      title="Generate Another Avatar"
                    >
                      <RefreshCw size={13} />
                    </button>
                  </div>

                </motion.div>
              )}

            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
