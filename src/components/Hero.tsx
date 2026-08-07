import React, { useState, useEffect, useRef } from "react";
import { motion, useAnimation } from "motion/react";
import { Play, Compass, Ticket, Music, Volume2, VolumeX, ShieldAlert, Sparkles } from "lucide-react";
import GlitchText from "./GlitchText";

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
  audioActive: boolean;
  onToggleAudio: () => void;
}

export default function Hero({ onScrollToSection, audioActive, onToggleAudio }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [showNotification, setShowNotification] = useState(false);
  const [spiderSymbolClicked, setSpiderSymbolClicked] = useState(false);

  // Mouse tilt parallax calculation
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      // Calculate angles (-8 to +8 degrees)
      const x = ((clientY / innerHeight) - 0.5) * -12;
      const y = ((clientX / innerWidth) - 0.5) * 12;
      
      setTilt({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Compute live release countdown (Set to June 18, 2027 for a major cinematic teaser)
  useEffect(() => {
    const releaseDate = new Date("2027-06-18T00:00:00").getTime();

    const updateTimer = () => {
      const now = new Date().getTime();
      const difference = releaseDate - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setCountdown({ days, hours, minutes, seconds });
      } else {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, []);

  // Web Shooter Sound Effect Function
  const playWebSwoosh = () => {
    setSpiderSymbolClicked(true);
    setTimeout(() => setSpiderSymbolClicked(false), 800);

    if (audioActive) {
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        // Create an oscillator for the high pitch swoosh
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        osc.type = "sine";
        // Dynamic frequency sweep for "Thwip!" sound
        osc.frequency.setValueAtTime(220, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1400, audioCtx.currentTime + 0.15);
        osc.frequency.linearRampToValueAtTime(60, audioCtx.currentTime + 0.45);

        gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.45);

        // Low-pass filter to make it warmer
        const filter = audioCtx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 1800;

        osc.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.5);
      } catch (e) {
        console.error("Web audio failed to render swoosh:", e);
      }
    }

    // Toggle notification toast
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative w-full min-h-screen bg-[#050505] overflow-hidden flex flex-col justify-between items-center px-6 pt-24 pb-12 z-10"
    >
      {/* Cinematic Vignette Overlay */}
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none z-30 opacity-70" />

      {/* Grid Pattern and Ambient Backlit Glows */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,0,60,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,217,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] z-10" />
      
      {/* Background Portal Backlighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[900px] md:h-[900px] bg-gradient-to-r from-red-600/10 via-purple-600/5 to-cyan-500/10 rounded-full blur-[140px] pointer-events-none z-0 animate-pulse" />

      {/* PARALLAX SCENE PANEL */}
      <div
        className="absolute inset-0 w-full h-full flex items-center justify-center transition-transform duration-300 ease-out pointer-events-none z-20"
        style={{
          transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        {/* Layer 1: Spin Glowing Hexagonal Portal (The Core) */}
        <div className="relative w-[340px] h-[340px] md:w-[540px] md:h-[540px] flex items-center justify-center">
          
          {/* Hexagonal Outer Rings */}
          <div className="absolute inset-0 rounded-full border border-dashed border-cyan-500/30 animate-[spin_80s_linear_infinite]" />
          <div className="absolute inset-6 rounded-full border border-double border-red-500/20 animate-[spin_40s_linear_infinite_reverse]" />
          
          {/* Animated Hexagonal Vector Portal */}
          <svg
            className="w-full h-full absolute inset-0 opacity-80 mix-blend-screen animate-[pulse_6s_ease-in-out_infinite]"
            viewBox="0 0 100 100"
          >
            <defs>
              <linearGradient id="portal-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF003C" />
                <stop offset="50%" stopColor="#7A00FF" />
                <stop offset="100%" stopColor="#00D9FF" />
              </linearGradient>
            </defs>
            <polygon
              points="50,3 93,25 93,75 50,97 7,75 7,25"
              fill="none"
              stroke="url(#portal-gradient)"
              strokeWidth="1.5"
              className="animate-[dash_15s_linear_infinite]"
              strokeDasharray="10, 5, 20, 10"
            />
            <polygon
              points="50,12 83,30 83,70 50,88 17,70 17,30"
              fill="none"
              stroke="#00D9FF"
              strokeWidth="0.5"
              opacity="0.4"
              strokeDasharray="4, 2"
            />
          </svg>

          {/* Glitch Floating portal centers */}
          <div className="absolute w-[200px] h-[200px] md:w-[320px] md:h-[320px] bg-gradient-to-tr from-rose-950/20 to-cyan-950/20 border border-purple-500/30 backdrop-blur-sm rounded-full flex items-center justify-center animate-pulse" style={{ clipPath: "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)" }}>
            <div className="text-white text-[10px] tracking-widest font-mono text-cyan-400 opacity-60">
              MULTIVERSE_CORE_SYNC
            </div>
          </div>

          {/* Layer 2: Miles Morales Spider Silhouette Vector (Stands atop portal, looks into it/at user) */}
          <div className="absolute bottom-[-10px] w-[180px] h-[260px] md:w-[280px] md:h-[380px] z-20 pointer-events-auto flex justify-center items-end select-none">
            <svg
              className="w-full h-full object-contain filter drop-shadow-[0_0_25px_rgba(255,0,60,0.65)] hover:scale-105 transition-all duration-300 cursor-pointer"
              viewBox="0 0 200 280"
              onClick={playWebSwoosh}
            >
              {/* Sci-Fi Skyscraper Edge they stand on */}
              <path
                d="M10,270 L190,270 L140,240 L60,240 Z"
                fill="#120c1f"
                stroke="#FF003C"
                strokeWidth="2"
              />
              <line x1="100" y1="240" x2="100" y2="280" stroke="#00D9FF" strokeWidth="1" opacity="0.6" />
              <line x1="75" y1="248" x2="60" y2="280" stroke="#7A00FF" strokeWidth="1" opacity="0.4" />
              <line x1="125" y1="248" x2="140" y2="280" stroke="#7A00FF" strokeWidth="1" opacity="0.4" />

              {/* Spider-Man Crouch Silhouette Shape */}
              {/* Head / Mask */}
              <ellipse cx="100" cy="110" rx="14" ry="20" fill="#050505" stroke="#FF003C" strokeWidth="3" />
              {/* Red Webs on face */}
              <path d="M100,90 L100,130 M86,110 L114,110" stroke="#FF003C" strokeWidth="1" />
              {/* Big White Spidey Eyes */}
              <path d="M90,105 Q95,102 98,112 Q93,115 90,105 Z" fill="#ffffff" stroke="#000000" strokeWidth="1.5" />
              <path d="M110,105 Q105,102 102,112 Q107,115 110,105 Z" fill="#ffffff" stroke="#000000" strokeWidth="1.5" />

              {/* Body Torso */}
              <path d="M82,128 Q100,132 118,128 L112,170 Q100,185 88,170 Z" fill="#080808" stroke="#111" strokeWidth="2" />
              {/* Classic Red Spider Insignia (Miles spray-painted version) */}
              <path
                d="M100,138 L95,145 L100,150 L105,145 Z M100,150 L91,154 L94,158 L100,153 L106,158 L109,154 Z M100,138 L90,135 L96,141 L100,139 L104,141 L110,135 Z"
                fill="#FF003C"
                className="animate-pulse"
              />

              {/* Limbs / Legs in dynamic crouch */}
              <path d="M82,128 C60,110 50,150 70,185 L84,180" fill="none" stroke="#000000" strokeWidth="10" strokeLinecap="round" />
              <path d="M82,128 C60,110 50,150 70,185 L84,180" fill="none" stroke="#FF003C" strokeWidth="2" strokeLinecap="round" />

              <path d="M118,128 C140,110 150,150 130,185 L116,180" fill="none" stroke="#000000" strokeWidth="10" strokeLinecap="round" />
              <path d="M118,128 C140,110 150,150 130,185 L116,180" fill="none" stroke="#FF003C" strokeWidth="2" strokeLinecap="round" />

              {/* Left hand spraying Bio-electric web trail */}
              <path d="M74,138 L45,115" fill="none" stroke="#080808" strokeWidth="8" strokeLinecap="round" />
              <path d="M74,138 L45,115" fill="none" stroke="#FF003C" strokeWidth="2.5" strokeLinecap="round" />
              
              {/* Electric spark energy trails */}
              <path d="M45,115 Q30,100 20,110 Q10,105 5,120" fill="none" stroke="#00D9FF" strokeWidth="1.5" className="animate-pulse" />
              <circle cx="20" cy="110" r="1.5" fill="#ffffff" />
              <circle cx="5" cy="120" r="1.5" fill="#00D9FF" />

              {/* Right hand clutching building edge */}
              <path d="M126,138 L145,180" fill="none" stroke="#080808" strokeWidth="8" strokeLinecap="round" />
              <path d="M126,138 L145,180" fill="none" stroke="#FF003C" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>

      {/* DYNAMIC WATERMARK HEADER */}
      <div className="w-full max-w-7xl flex flex-row justify-between items-center z-40 relative">
        <div className="flex items-center space-x-3">
          <svg className="w-8 h-8 text-[#FF003C] drop-shadow-[0_0_8px_rgba(255,0,60,0.8)] animate-pulse" viewBox="0 0 100 100" id="brand-logo">
            <polygon points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5" fill="none" stroke="currentColor" strokeWidth="4" />
            <path d="M50,15 L50,85 M15,50 L85,50 M25,25 L75,75 M25,75 L75,25" stroke="currentColor" strokeWidth="2" opacity="0.4" />
            <circle cx="50" cy="50" r="12" fill="#050505" stroke="currentColor" strokeWidth="3" />
            <circle cx="50" cy="50" r="4" fill="currentColor" />
          </svg>
          <div className="flex flex-col">
            <span className="font-mono text-xs text-cyan-400 tracking-[0.25em] font-semibold">BEYOND THE WEB</span>
            <span className="text-white font-sans text-xs tracking-[0.4em] font-extrabold -mt-1 uppercase">SPIDER-VERSE</span>
          </div>
        </div>

        {/* Audio control pill */}
        <button
          onClick={onToggleAudio}
          id="audio_toggle_hero_button"
          className={`flex items-center space-x-2 px-3 py-1.5 rounded-full border text-[10px] font-mono uppercase tracking-wider backdrop-blur-md transition-all duration-300 pointer-events-auto ${
            audioActive
              ? "bg-red-600/10 border-red-500/80 text-red-400 animate-pulse"
              : "bg-neutral-900/40 border-neutral-800 text-neutral-400 hover:border-neutral-700"
          }`}
        >
          {audioActive ? <Volume2 size={12} /> : <VolumeX size={12} />}
          <span>{audioActive ? "NEON_AUDIO_SYS: ON" : "AUDIO: OFF"}</span>
        </button>
      </div>

      {/* MID-SCREEN TYPOGRAPHY & HERO BRANDING */}
      <div className="w-full max-w-5xl text-center flex flex-col items-center justify-center my-auto z-40 relative pointer-events-none mt-20 md:mt-24 select-none">
        
        {/* UPPER TAG LINE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="inline-block px-4 py-1.5 bg-[#FF003C]/10 border border-[#FF003C]/30 text-[#FF003C] text-[10px] uppercase font-bold tracking-[0.2em] mb-5 font-mono pointer-events-auto cursor-pointer"
        >
          <GlitchText text="Phase 1: Dimensions Collide" triggerInterval={8000} glitchDuration={900} />
        </motion.div>

        {/* MOVIE SUBTITLE */}
        <motion.h4
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="font-mono text-cyan-400 text-xs md:text-sm tracking-[0.45em] uppercase font-black mb-2 pointer-events-auto cursor-pointer"
        >
          <GlitchText text="MAY'S BLOCKBUSTING FINALE SAGA" triggerInterval={10000} glitchDuration={1100} />
        </motion.h4>

        {/* THE MAIN HEADLINE WITH PREMIUM DOUBLE GRADIENT GLITCH */}
        <motion.h1 
          className="text-4xl sm:text-6xl md:text-[88px] font-black tracking-tighter text-white uppercase italic leading-[0.95] text-shadow-glitch"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          EVERY CHOICE <br />
          <span className="text-stroke-40 text-transparent inline-block my-1.5 font-black uppercase">
            CREATES A
          </span>{" "}
          NEW <br />
          <span className="text-stroke-white text-transparent">UNIVERSE</span>
        </motion.h1>

        {/* SUBTITLE STATEMENT */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="text-white/70 font-sans text-xs md:text-sm max-w-xl md:max-w-xl mt-6 font-normal tracking-wide leading-relaxed text-left md:text-center border-l-2 border-[#00D9FF] pl-4 uppercase tracking-wide md:border-l-0 md:pl-0"
        >
          One spider bit two worlds. An anomaly emerged. When Miles Morales breaks the multiversal spider core, destiny will be written or deleted. Choose your pathway.
        </motion.p>

        {/* DYNAMIC ACTION TRIGGER BUTTONS */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1.2, delay: 0.8 }}
           className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mt-10 w-full justify-center px-6 pointer-events-auto"
        >
          <button
            onClick={() => onScrollToSection("trailer")}
            id="watch_trailer_cta_btn"
            className="group relative flex items-center justify-center px-8 py-3.5 bg-[#FF003C] text-black hover:bg-white hover:text-black hover:scale-105 font-black uppercase text-xs tracking-widest skew-x-[-12deg] transition-all duration-300 shadow-neo-glow overflow-hidden cursor-pointer"
          >
            <div className="skew-x-[12deg] flex items-center space-x-2">
              <Play size={13} fill="currentColor" />
              <span>Watch Trailer</span>
            </div>
          </button>

          <button
            onClick={() => onScrollToSection("explorer")}
            id="explore_multiverse_cta_btn"
            className="group relative flex items-center justify-center px-8 py-3.5 border border-white/20 bg-white/5 backdrop-blur-md text-white hover:bg-white/15 hover:border-white hover:scale-105 font-black uppercase text-xs tracking-widest skew-x-[-12deg] transition-all duration-300 cursor-pointer"
          >
            <div className="skew-x-[12deg] flex items-center space-x-2">
              <Compass size={13} className="group-hover:rotate-45 transition-transform duration-500" />
              <span>Explore Multiverse</span>
            </div>
          </button>

          <button
            onClick={() => onScrollToSection("generator")}
            id="generate_variant_cta_btn"
            className="group relative flex items-center justify-center px-8 py-3.5 border border-[#7A00FF]/50 bg-[#7A00FF]/20 text-[#00D9FF] hover:bg-[#7A00FF] hover:text-white hover:scale-105 font-black uppercase text-xs tracking-widest skew-x-[-12deg] transition-all duration-300 shadow-neon-purple cursor-pointer"
          >
            <div className="skew-x-[12deg] flex items-center space-x-2">
              <Sparkles size={13} className="animate-spin text-[#00D9FF]" />
              <span>Spider Generator</span>
            </div>
          </button>
        </motion.div>
      </div>

      {/* FOOTER COUNTDOWN TICKER & ANCHOR */}
      <div className="w-full max-w-7xl flex flex-col md:flex-row justify-between items-center z-40 relative border-t border-neutral-900/60 pt-6 mt-16 text-neutral-400 font-mono text-xs select-none">
        <div className="flex items-center space-x-3 text-center md:text-left mb-4 md:mb-0">
          <svg className="w-5 h-5 text-fuchsia-500 animate-pulse" viewBox="0 0 100 100">
            <polyline points="20,50 40,30 60,30 80,50 60,70 40,70" fill="none" stroke="currentColor" strokeWidth="6" />
            <circle cx="50" cy="50" r="10" fill="currentColor" />
          </svg>
          <div>
            <span className="text-gray-100 font-bold uppercase tracking-wider block">BEYOND CODENAME TICKET STATUS</span>
            <span className="text-cyan-400 text-[10px] tracking-wide">SYSTEM REACTION STABLE // TICKETS CURRENTLY LOCKED</span>
          </div>
        </div>

        {/* Real-Time Teaser Release Countdown (June 18, 2027) */}
        <div className="flex items-center space-x-2 md:space-x-4 bg-black/60 px-4 py-2 rounded-lg border border-neutral-800 backdrop-blur-md">
          <span className="text-[#FF003C] font-semibold tracking-wider text-[10px] uppercase">PORTAL OPENS IN:</span>
          
          <div className="flex space-x-2 text-center">
            <div>
              <span className="text-white text-sm font-bold block leading-none">{countdown.days}</span>
              <span className="text-[8px] text-neutral-500 uppercase">Days</span>
            </div>
            <span className="text-neutral-700 font-bold text-sm">:</span>
            <div>
              <span className="text-white text-sm font-bold block leading-none">
                {String(countdown.hours).padStart(2, "0")}
              </span>
              <span className="text-[8px] text-neutral-500 uppercase">Hrs</span>
            </div>
            <span className="text-neutral-700 font-bold text-sm">:</span>
            <div>
              <span className="text-white text-sm font-bold block leading-none">
                {String(countdown.minutes).padStart(2, "0")}
              </span>
              <span className="text-[8px] text-neutral-500 uppercase">Min</span>
            </div>
            <span className="text-neutral-700 font-bold text-sm">:</span>
            <div>
              <span className="text-[#FF003C] text-sm font-bold block leading-none">
                {String(countdown.seconds).padStart(2, "0")}
              </span>
              <span className="text-[8px] text-neutral-500 uppercase">Sec</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Popups for Interactive Touch Targets */}
      {showNotification && (
        <div className="fixed bottom-6 right-6 bg-[#0c051a] border border-[#FF003C] shadow-[0_0_15px_rgba(255,0,60,0.3)] text-white px-5 py-3 rounded-md z-50 flex items-center space-x-3 pointer-events-auto animate-[bounce_1s_ease_1] select-none text-xs font-mono">
          <span className="w-2.5 h-2.5 bg-[#FF003C] rounded-full animate-ping shrink-0" />
          <div>
            <p className="font-extrabold tracking-widest text-[#FF003C] uppercase">THWIP! PORTAL ENHANCED</p>
            <p className="text-gray-400 text-[9px] -mt-0.5">Bio-energy pulse fired. Multiverse anchor secure.</p>
          </div>
        </div>
      )}
    </section>
  );
}
