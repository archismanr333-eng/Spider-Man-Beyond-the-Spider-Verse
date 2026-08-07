/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import CosmicGrid from "./components/CosmicGrid";
import Dashboard from "./components/Dashboard";
import Hero from "./components/Hero";
import StoryParallax from "./components/StoryParallax";
import ComicSection from "./components/ComicSection";
import CharacterCarousel from "./components/CharacterCarousel";
import MultiverseMap from "./components/MultiverseMap";
import VariantGenerator from "./components/VariantGenerator";
import TrailerGallery from "./components/TrailerGallery";
import Footer from "./components/Footer";
import GlitchText from "./components/GlitchText";
import { Compass, Sparkles, Film, ArrowUp, Volume2, VolumeX, Menu, X, LayoutGrid, Layers, BookOpen, Users, Globe } from "lucide-react";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("dashboard");
  const [audioActive, setAudioActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Web Audio Synth references
  const audioCtxRef = useRef<AudioContext | null>(null);
  const droneOsc1Ref = useRef<OscillatorNode | null>(null);
  const droneOsc2Ref = useRef<OscillatorNode | null>(null);
  const droneLfoRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Navigation pages list
  const navLinks = [
    { id: "dashboard", label: "Dashboard", icon: LayoutGrid },
    { id: "hero", label: "Sector0", icon: Compass },
    { id: "story", label: "Story", icon: Layers },
    { id: "comic", label: "Comic", icon: BookOpen },
    { id: "showcase", label: "Class_Archives", icon: Users },
    { id: "explorer", label: "Transit_Grid", icon: Globe },
    { id: "generator", label: "AI_Generator", icon: Sparkles },
    { id: "trailer", label: "Teasers", icon: Film },
    { id: "all", label: "All_Sections", icon: LayoutGrid },
  ];

  // Monitor vertical scroll offsets
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigateToPage = (pageId: string) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Play quick tactical tap sound if synthesis is available
    if (audioActive && audioCtxRef.current) {
      try {
        const tapOsc = audioCtxRef.current.createOscillator();
        const tapGain = audioCtxRef.current.createGain();
        tapOsc.type = "sine";
        tapOsc.frequency.setValueAtTime(950, audioCtxRef.current.currentTime);
        tapOsc.frequency.exponentialRampToValueAtTime(120, audioCtxRef.current.currentTime + 0.1);
        tapGain.gain.setValueAtTime(0.04, audioCtxRef.current.currentTime);
        tapGain.gain.exponentialRampToValueAtTime(0.001, audioCtxRef.current.currentTime + 0.1);
        tapOsc.connect(tapGain);
        tapGain.connect(audioCtxRef.current.destination);
        tapOsc.start();
        tapOsc.stop(audioCtxRef.current.currentTime + 0.12);
      } catch (e) {
        // ignore
      }
    }
  };

  // Web Audio API Cinematic Drone Modulator Engine
  const toggleAudio = async () => {
    if (audioActive) {
      // Deactivate Synth
      setAudioActive(false);
      try {
        if (droneOsc1Ref.current) droneOsc1Ref.current.stop();
        if (droneOsc2Ref.current) droneOsc2Ref.current.stop();
        if (droneLfoRef.current) droneLfoRef.current.stop();
        if (audioCtxRef.current) audioCtxRef.current.close();
      } catch (e) {
        console.error("Failed to cleanly shut down synthesis:", e);
      }
      droneOsc1Ref.current = null;
      droneOsc2Ref.current = null;
      droneLfoRef.current = null;
      audioCtxRef.current = null;
    } else {
      // Activate Synth
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;

        // Base Gain setup
        const mainGain = ctx.createGain();
        mainGain.gain.setValueAtTime(0, ctx.currentTime);
        // Fade in to prevent popping
        mainGain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 2.0);
        mainGain.connect(ctx.destination);
        gainNodeRef.current = mainGain;

        // low-pass filter to give a deep heavy cinematic sub drone (like the Spot hum)
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(140, ctx.currentTime);
        filter.connect(mainGain);

        // Slow frequency sweep oscillator (60Hz)
        const osc1 = ctx.createOscillator();
        osc1.type = "triangle";
        osc1.frequency.setValueAtTime(55, ctx.currentTime); // A1 note
        osc1.connect(filter);

        // Slightly detuned second oscillator (83Hz) for nice beating depth
        const osc2 = ctx.createOscillator();
        osc2.type = "sawtooth";
        osc2.frequency.setValueAtTime(82.4, ctx.currentTime); // E2 note detuned
        
        // Attenuate the brighter sawtooth wave
        const sawGain = ctx.createGain();
        sawGain.gain.value = 0.45;
        osc2.connect(sawGain);
        sawGain.connect(filter);

        // LFO amplitude modulator for dynamic atmospheric pulse
        const lfo = ctx.createOscillator();
        lfo.type = "sine";
        lfo.frequency.setValueAtTime(0.35, ctx.currentTime); // 0.35 Hz pulsing frequency

        const lfoGain = ctx.createGain();
        lfoGain.gain.value = 0.15; // Modulates cutoff slightly
        lfo.connect(lfoGain);
        lfoGain.connect(filter.frequency);

        // Start synthesis
        osc1.start();
        osc2.start();
        lfo.start();

        droneOsc1Ref.current = osc1;
        droneOsc2Ref.current = osc2;
        droneLfoRef.current = lfo;

        setAudioActive(true);
      } catch (e) {
        console.error("Web Audio initialization crash:", e);
      }
    }
  };

  // Clean up synthesis on unmount to prevent lingering oscillators
  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        try {
          audioCtxRef.current.close();
        } catch (e) {
          // ignore
        }
      }
    };
  }, []);

  return (
    <div className="relative w-full min-h-screen immersive-grid-bg text-neutral-100 flex flex-col font-sans select-none antialiased">
      
      {/* 1. SEAMLESS BACKGROUND WEB LATTICE EFFECT CANVAS */}
      <CosmicGrid />

      {/* 2. PREMIUM CINEMATIC FLOATING HEADER */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 pointer-events-auto border-b ${
          scrolled
            ? "bg-black/90 backdrop-blur-md border-neutral-900 shadow-neo-glow py-3"
            : "bg-black/40 backdrop-blur-sm border-neutral-900/50 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo brand click to home dashboard */}
          <button
            onClick={() => navigateToPage("dashboard")}
            className="flex items-center space-x-3 text-left focus:outline-none cursor-pointer group"
          >
            <div className="w-8 h-8 bg-[#FF003C] hover:bg-[#00D9FF] flex items-center justify-center rounded-sm rotate-45 border border-white transition-all">
              <div className="-rotate-45 font-black text-xs text-white">S</div>
            </div>
            <span className="font-mono text-xs text-white group-hover:text-[#00D9FF] font-black tracking-[0.3em] transition-colors leading-none uppercase">
              <GlitchText text="Beyond // Spider-Verse" triggerInterval={10000} glitchDuration={1000} />
            </span>
          </button>

          {/* Center visual navigation tabs */}
          <nav className="hidden lg:flex items-center space-x-6 font-mono text-[9px] font-black tracking-widest uppercase text-white/70">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => navigateToPage(link.id)}
                className={`px-2 py-1 transition-all duration-200 cursor-pointer ${
                  currentPage === link.id
                    ? "text-[#00D9FF] font-black border-b-2 border-[#00D9FF] bg-cyan-950/30"
                    : "hover:text-[#00D9FF] hover:opacity-100"
                }`}
              >
                <GlitchText text={link.label} triggerInterval={18000} glitchDuration={600} hoverTrigger={true} />
              </button>
            ))}
          </nav>

          {/* Right Header Controls panel */}
          <div className="flex items-center space-x-3">
            
            {/* Ambient Synth Controller */}
            <button
              onClick={toggleAudio}
              className={`p-2 rounded border flex items-center justify-center transition-all cursor-pointer ${
                audioActive
                  ? "bg-purple-950/25 border-purple-500 text-purple-400 animate-pulse shadow-neon-purple"
                  : "bg-neutral-950/40 border-neutral-800 text-neutral-500 hover:border-neutral-700"
              }`}
              title={audioActive ? "Mute Cosmic Synth score" : "Activate Cinematic Ambient hum"}
            >
              {audioActive ? <Volume2 size={13} /> : <VolumeX size={13} />}
            </button>

            {/* CTA anchor generator */}
            <button
              onClick={() => navigateToPage("generator")}
              className="hidden sm:inline-block px-5 py-2 bg-gradient-to-r from-red-650 via-[#7A00FF] to-cyan-500 hover:opacity-90 font-mono font-black tracking-widest text-[10px] text-white uppercase transition-all shadow-neo-glow skew-x-[-12deg] border border-white/20 hover:scale-[1.03] cursor-pointer"
            >
              <div className="skew-x-[12deg]">Sync_Identity</div>
            </button>

            {/* Mobile Navigation Drawer Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white cursor-pointer"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

          </div>

        </div>
      </header>

      {/* MOBILE NAVIGATION OVERLAY DRAWER */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl pt-24 px-6 pb-12 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-3 font-mono">
            <span className="text-[10px] text-red-500 font-extrabold tracking-widest uppercase block mb-4 border-b border-neutral-800 pb-2">
              NAVIGATION PORTALS // SELECT VIEW
            </span>
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <button
                  key={link.id}
                  onClick={() => navigateToPage(link.id)}
                  className={`w-full p-3.5 border text-xs font-black uppercase text-left flex items-center justify-between transition-colors cursor-pointer ${
                    currentPage === link.id
                      ? "bg-red-650 text-white border-red-500 shadow-neon-red"
                      : "bg-neutral-900/80 text-neutral-300 border-neutral-800 hover:border-neutral-700"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon size={16} />
                    <span>{link.label}</span>
                  </div>
                  <span className="text-[10px] opacity-60">→</span>
                </button>
              );
            })}
          </div>

          <div className="pt-6 border-t border-neutral-900 text-center font-mono text-[10px] text-neutral-500">
            MARVEL // SONY PICTURES // BEYOND THE SPIDER-VERSE
          </div>
        </div>
      )}

      {/* 3. CORE PAGE VIEW PORTS */}
      <main className="w-full flex-grow relative pt-20">
        
        {currentPage === "dashboard" && (
          <Dashboard 
            onNavigate={navigateToPage} 
            audioActive={audioActive} 
            onToggleAudio={toggleAudio} 
          />
        )}

        {currentPage === "hero" && (
          <Hero 
            onScrollToSection={(id) => navigateToPage(id)} 
            audioActive={audioActive} 
            onToggleAudio={toggleAudio} 
          />
        )}

        {currentPage === "story" && (
          <StoryParallax />
        )}

        {currentPage === "comic" && (
          <ComicSection />
        )}

        {currentPage === "showcase" && (
          <CharacterCarousel />
        )}

        {currentPage === "explorer" && (
          <MultiverseMap />
        )}

        {currentPage === "generator" && (
          <VariantGenerator />
        )}

        {currentPage === "trailer" && (
          <TrailerGallery />
        )}

        {currentPage === "all" && (
          <>
            <Hero 
              onScrollToSection={(id) => {
                const el = document.getElementById(id);
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }} 
              audioActive={audioActive} 
              onToggleAudio={toggleAudio} 
            />
            <StoryParallax />
            <ComicSection />
            <CharacterCarousel />
            <MultiverseMap />
            <VariantGenerator />
            <TrailerGallery />
          </>
        )}

      </main>

      {/* 4. PREMIUM MARVEL CREDITS FOOTER */}
      <Footer />

      {/* 5. FLOATING BOTTOM BACK-TO-TOP TARGET */}
      {scrolled && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          id="back_to_top_button"
          className="fixed bottom-6 left-6 z-40 p-3 bg-neutral-950 border border-neutral-800 hover:border-[#FF003C] text-neutral-400 hover:text-white rounded-full backdrop-blur-md shadow-lg transition-colors pointer-events-auto cursor-pointer"
          title="Back to Top"
        >
          <ArrowUp size={15} />
        </button>
      )}

    </div>
  );
}
