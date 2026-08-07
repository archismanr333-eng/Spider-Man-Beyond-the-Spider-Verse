import React from "react";
import { motion } from "motion/react";
import { 
  Compass, 
  BookOpen, 
  Users, 
  Globe, 
  Sparkles, 
  Film, 
  ShieldAlert, 
  Zap, 
  Activity, 
  Layers, 
  ArrowRight, 
  ExternalLink, 
  Radio, 
  Terminal,
  Clock,
  Eye,
  Award
} from "lucide-react";
import GlitchText from "./GlitchText";
import { COMIC_CHAPTERS } from "../comicData";
import { CHARACTERS } from "../data";

interface DashboardProps {
  onNavigate: (pageId: string) => void;
  audioActive: boolean;
  onToggleAudio: () => void;
}

export default function Dashboard({ onNavigate, audioActive, onToggleAudio }: DashboardProps) {
  const featuredComic = COMIC_CHAPTERS[0];
  const featuredCharacter = CHARACTERS[0];

  const sectionCards = [
    {
      id: "hero",
      title: "Sector 0 // Central Command",
      subtitle: "Title Hub & Multiverse Audio Synth",
      badge: "LIVE CORE",
      icon: Compass,
      accentColor: "from-red-600 to-black",
      borderGlow: "hover:border-red-500",
      description: "Primary immersion hub featuring Spider-Verse central command, live ambient drone synthesizer, and countdown timers.",
      stats: "CORE STATUS: OPTIMAL"
    },
    {
      id: "story",
      title: "Spatiotemporal Story",
      subtitle: "Parallax Multiverse Timeline",
      badge: "CANON TIMELINE",
      icon: Layers,
      accentColor: "from-purple-900 to-red-600",
      borderGlow: "hover:border-purple-500",
      description: "Explore the full narrative arc from Earth-1610 origin through the Super-Collider explosion to the Earth-42 cliffhanger.",
      stats: "5 STORY ARCS // 12 MILESTONES"
    },
    {
      id: "comic",
      title: "Comic Anthology",
      subtitle: "Digital Chapter Reader & SFX",
      badge: "8 FULL ISSUES",
      icon: BookOpen,
      accentColor: "from-cyan-500 to-blue-900",
      borderGlow: "hover:border-cyan-400",
      description: "Read the entire Miles Morales Spider-Man comic series issue by issue with interactive speech bubbles and sound effects.",
      stats: "8 ISSUES // 16 PAGES AVAILABLE"
    },
    {
      id: "showcase",
      title: "Class Archives",
      subtitle: "Spider-Variant Dossiers",
      badge: "6 SPIDER VARIANTS",
      icon: Users,
      accentColor: "from-pink-600 to-purple-900",
      borderGlow: "hover:border-pink-500",
      description: "Deep dive into dossiers of Miles Morales, Gwen Stacy, Miguel O'Hara, Hobie Brown, Peter B. Parker, and Pavitr Prabhakar.",
      stats: "DOSSIERS // FULL STATS"
    },
    {
      id: "explorer",
      title: "Transit Grid",
      subtitle: "Dimensional Earth Navigator",
      badge: "6 EARTH DIMS",
      icon: Globe,
      accentColor: "from-amber-600 to-purple-900",
      borderGlow: "hover:border-amber-500",
      description: "Interactive 3D-styled star map of Earth-1610, Earth-65, Earth-928, Earth-50101, Earth-42, and Earth-616.",
      stats: "STABILITY: 88.4% ANOMALY"
    },
    {
      id: "generator",
      title: "AI Genome Generator",
      subtitle: "Synapse Identity Modulator",
      badge: "AI STUDIO ENGINE",
      icon: Sparkles,
      accentColor: "from-emerald-600 to-cyan-900",
      borderGlow: "hover:border-emerald-400",
      description: "Synthesize your own unique Spider-Man variant card with bio-electric powers, dimension origin, and custom suits.",
      stats: "MUTATOR SYNAPSE READY"
    },
    {
      id: "trailer",
      title: "Teasers & Media Feed",
      subtitle: "Official Trailers & Concept Art",
      badge: "4K MEDIA",
      icon: Film,
      accentColor: "from-red-600 to-pink-900",
      borderGlow: "hover:border-red-400",
      description: "Watch high-definition movie teasers, behind-the-scenes concept artwork, and official sound design showcases.",
      stats: "4 TEASER CLIPS // HD GALLERY"
    }
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-12">
      
      {/* TOP DASHBOARD COMMAND BANNER */}
      <div className="relative bg-[#0a0a0d] border border-neutral-800 p-8 sm:p-10 overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute inset-0 scanlines-overlay opacity-20 pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center space-x-3">
              <span className="px-2.5 py-1 bg-red-650 text-white font-mono text-[10px] font-black tracking-widest uppercase skew-x-[-8deg]">
                <span className="skew-x-[8deg]">SPIDER_SOCIETY // COMMAND DASHBOARD</span>
              </span>
              <span className="flex items-center space-x-1.5 text-xs font-mono text-emerald-400 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>MULTIVERSE ONLINE</span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white italic uppercase tracking-tight leading-none italic text-shadow-glitch">
              SPIDER-VERSE <span className="text-red-500"><GlitchText text="CENTRAL DASHBOARD" triggerInterval={9000} glitchDuration={900} /></span>
            </h1>

            <p className="text-neutral-400 font-mono text-xs leading-relaxed">
              WELCOME, AGENT. SELECT A MODULE BELOW TO NAVIGATE DEDICATED SECTIONS: FROM DIGITAL COMIC ANTHOLOGIES AND CHARACTER DOSSIERS TO THE MULTIVERSE TRANSIT MAP AND AI GENOME SYNTHESIS.
            </p>
          </div>

          {/* Quick Real-Time Telemetry Metrics */}
          <div className="grid grid-cols-2 gap-3 w-full lg:w-auto font-mono text-xs">
            <div className="bg-neutral-900/90 border border-neutral-800 p-3.5 space-y-1">
              <span className="text-[10px] text-neutral-500 uppercase">ACTIVE ANOMALIES</span>
              <div className="text-lg font-black text-cyan-400 flex items-center space-x-2">
                <ShieldAlert size={16} />
                <span>SPOT #42</span>
              </div>
            </div>

            <div className="bg-neutral-900/90 border border-neutral-800 p-3.5 space-y-1">
              <span className="text-[10px] text-neutral-500 uppercase">STABILITY INDEX</span>
              <div className="text-lg font-black text-emerald-400 flex items-center space-x-2">
                <Activity size={16} />
                <span>88.4%</span>
              </div>
            </div>

            <div className="bg-neutral-900/90 border border-neutral-800 p-3.5 space-y-1">
              <span className="text-[10px] text-neutral-500 uppercase">COMIC ISSUES</span>
              <div className="text-lg font-black text-yellow-400 flex items-center space-x-2">
                <BookOpen size={16} />
                <span>8 CHAPTERS</span>
              </div>
            </div>

            <div className="bg-neutral-900/90 border border-neutral-800 p-3.5 space-y-1">
              <span className="text-[10px] text-neutral-500 uppercase">AUDIO SYNTH</span>
              <button
                onClick={onToggleAudio}
                className={`text-xs font-black uppercase flex items-center space-x-1.5 cursor-pointer ${
                  audioActive ? "text-purple-400 animate-pulse" : "text-neutral-400 hover:text-white"
                }`}
              >
                <Radio size={14} />
                <span>{audioActive ? "SYNTH ON" : "ACTIVATE"}</span>
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* FEATURED SPOTLIGHT: COMIC CHAPTER 1 & MILES MORALES */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Featured Comic Issue Card */}
        <div className="lg:col-span-2 bg-[#09090b] border border-neutral-800 hover:border-cyan-500/50 p-6 transition-all relative overflow-hidden group shadow-xl">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-4 font-mono">
            <span className="text-xs text-cyan-400 font-extrabold flex items-center space-x-2 uppercase">
              <Award size={14} />
              <span>FEATURED READ // DIGITAL COMIC ANTHOLOGY</span>
            </span>
            <span className="text-[10px] text-neutral-500">ISSUE #1</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
            
            {/* Comic Cover Mini */}
            <div className="relative aspect-[2/3] bg-gradient-to-br from-red-600 to-black p-3 border border-red-500/40 flex flex-col justify-between shadow-neon-red">
              <div className="bg-black/80 px-2 py-0.5 text-red-500 font-mono text-[9px] font-black inline-block self-start">
                MARVEL
              </div>
              <div className="my-auto text-center space-y-1">
                <span className="text-white font-black italic text-lg uppercase block leading-tight">
                  {featuredComic.title}
                </span>
                <span className="text-neutral-400 font-mono text-[9px] block">
                  {featuredComic.subtitle}
                </span>
              </div>
              <div className="text-[9px] font-mono text-neutral-400 flex justify-between">
                <span>{featuredComic.issueNumber.split(":")[0]}</span>
                <span>$3.99</span>
              </div>
            </div>

            {/* Comic details */}
            <div className="sm:col-span-2 space-y-3 font-mono">
              <span className="text-xs text-red-500 font-bold uppercase">{featuredComic.arc}</span>
              <h3 className="text-xl sm:text-2xl font-black text-white italic uppercase leading-tight">
                {featuredComic.title}
              </h3>
              <p className="text-neutral-400 text-xs font-sans leading-relaxed line-clamp-3">
                {featuredComic.summary}
              </p>

              <div className="pt-2 flex items-center space-x-3">
                <button
                  onClick={() => onNavigate("comic")}
                  className="px-5 py-2 bg-red-650 hover:bg-red-600 text-white text-xs font-mono font-black uppercase transition-all flex items-center space-x-2 skew-x-[-8deg] cursor-pointer shadow-neon-red"
                >
                  <div className="skew-x-[8deg] flex items-center space-x-1.5">
                    <span>READ CHAPTERS</span>
                    <ArrowRight size={14} />
                  </div>
                </button>
                <span className="text-neutral-500 text-[10px]">8 FULL CHAPTERS AVAILABLE</span>
              </div>
            </div>

          </div>
        </div>

        {/* Featured Character Spotlight */}
        <div className="bg-[#09090b] border border-neutral-800 hover:border-red-500/50 p-6 transition-all flex flex-col justify-between shadow-xl">
          <div>
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3 mb-4 font-mono text-xs">
              <span className="text-red-500 font-bold uppercase flex items-center space-x-1.5">
                <Zap size={14} />
                <span>HERO DOSSIER</span>
              </span>
              <span className="text-neutral-500 text-[10px]">EARTH-1610</span>
            </div>

            <div className="space-y-2">
              <h4 className="text-xl font-black text-white italic uppercase tracking-tight">
                {featuredCharacter.name}
              </h4>
              <p className="text-cyan-400 font-mono text-xs font-extrabold">
                {featuredCharacter.codename}
              </p>
              <p className="text-neutral-400 font-sans text-xs leading-relaxed line-clamp-3">
                {featuredCharacter.description}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-neutral-900 mt-4 flex items-center justify-between font-mono">
            <span className="text-neutral-500 text-[10px]">6 DOSSIERS AVAILABLE</span>
            <button
              onClick={() => onNavigate("showcase")}
              className="text-xs text-red-400 font-bold hover:text-white uppercase flex items-center space-x-1 cursor-pointer"
            >
              <span>VIEW CLASS ARCHIVES</span>
              <ArrowRight size={12} />
            </button>
          </div>
        </div>

      </div>

      {/* PRIMARY MODULES DEDICATED SECTIONS GRID */}
      <div>
        <div className="flex items-center justify-between mb-6 border-b border-neutral-800 pb-3 font-mono">
          <h3 className="text-lg font-black text-white italic uppercase flex items-center space-x-2">
            <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping" />
            <span>MULTIVERSE SYSTEM MODULES</span>
          </h3>
          <span className="text-neutral-500 text-xs">SELECT ANY MODULE TO LAUNCH DEDICATED VIEW</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sectionCards.map((card) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                onClick={() => onNavigate(card.id)}
                className={`group bg-[#0a0a0d] border border-neutral-800 ${card.borderGlow} p-6 flex flex-col justify-between transition-all duration-300 shadow-lg hover:shadow-2xl cursor-pointer relative overflow-hidden`}
              >
                {/* Background Accent glow */}
                <div className={`absolute -right-10 -bottom-10 w-36 h-36 bg-gradient-to-br ${card.accentColor} opacity-10 group-hover:opacity-30 rounded-full blur-2xl transition-opacity`} />

                <div>
                  {/* Top Header Row */}
                  <div className="flex items-center justify-between mb-4 font-mono">
                    <div className="w-10 h-10 bg-neutral-900 border border-neutral-800 group-hover:border-white text-white flex items-center justify-center transition-colors">
                      <Icon size={20} />
                    </div>
                    <span className="px-2 py-0.5 bg-neutral-900 text-neutral-400 text-[9px] font-bold tracking-widest uppercase border border-neutral-800">
                      {card.badge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h4 className="text-xl font-black text-white italic uppercase tracking-tight group-hover:text-cyan-400 transition-colors">
                    {card.title}
                  </h4>
                  <p className="font-mono text-xs text-neutral-500 font-bold mb-3">
                    {card.subtitle}
                  </p>

                  <p className="text-neutral-400 font-sans text-xs leading-relaxed mb-6">
                    {card.description}
                  </p>
                </div>

                {/* Bottom Footer Action */}
                <div className="pt-4 border-t border-neutral-900 flex items-center justify-between font-mono text-xs">
                  <span className="text-[10px] text-neutral-500">{card.stats}</span>
                  <div className="text-red-500 font-black uppercase flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                    <span>ENTER MODULE</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
