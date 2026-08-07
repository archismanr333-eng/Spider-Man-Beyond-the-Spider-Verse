import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Maximize, X, ImageIcon, ZoomIn, Film, Award, Heart, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import GlitchText from "./GlitchText";

export default function TrailerGallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isTrailerPlaying, setIsTrailerPlaying] = useState(false);

  // High quality curated concept frames with stylized details
  const GALLERY_IMAGES = [
    {
      id: 1,
      title: "The Multiverse Portal Collision",
      category: "Environment Concept",
      src: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'><rect width='100%' height='100%' fill='%23050505'/><polygon points='400,50 750,250 400,450 50,250' fill='none' stroke='%237A00FF' stroke-width='3'/><polygon points='400,100 680,250 400,400 120,250' fill='none' stroke='%23FF003C' stroke-dasharray='10,10' stroke-width='1.5'/><circle cx='400' cy='250' r='60' fill='none' stroke='%2300D9FF' stroke-width='4' stroke-dasharray='5,5'/><text x='50%' y='52%' font-family='monospace' font-size='14' fill='%2300D9FF' text-anchor='middle'>CORE_SECTOR_ALIGN</text></svg>",
      desc: "Architectural lattice schematic highlighting the nexus intersection point of Mumbattan (Earth-50101)."
    },
    {
      id: 2,
      title: "Miles Morales: Midnight Vigil",
      category: "Character Key Art",
      src: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='800' viewBox='0 0 600 800'><rect width='100%' height='100%' fill='%230c051a'/><path d='M100,650 L500,650 L400,600 L200,600 Z' fill='%23050505' stroke='%23FF003C' stroke-width='3'/><circle cx='300' cy='350' r='140' fill='none' stroke='%237A00FF' stroke-width='1.5' stroke-dasharray='10,20'/><ellipse cx='300' cy='520' rx='25' ry='35' fill='%23050505' stroke='%2300D9FF' stroke-width='4'/><path d='M285,510 H315 M300,490 V550' stroke='%2300D9FF' stroke-width='2'/><text x='50%' y='90%' font-family='monospace' font-size='16' fill='%23FF003C' text-anchor='middle'>MORALES_STUDIO_ALPHA</text></svg>",
      desc: "Miles Morales reflecting on his destiny atop Brooklyn's Williamsburgh clocktower amidst rain-slicked neon storms."
    },
    {
      id: 3,
      title: "Spider-Punk Distortion Waves",
      category: "Aesthetic Frame",
      src: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='550' viewBox='0 0 800 550'><rect width='100%' height='100%' fill='%23050505'/><line x1='50' y1='500' x2='750' y2='50' stroke='%23E2FE00' stroke-width='40' opacity='0.15'/><line x1='150' y1='500' x2='650' y2='50' stroke='%23FF003C' stroke-width='20' opacity='0.25'/><text x='10%' y='20%' font-family='monospace' font-size='22' font-weight='bold' fill='%23E2FE00'>PUNK_138_distortion</text><circle cx='600' cy='300' r='80' fill='none' stroke='%23FF003C' stroke-width='10' stroke-dasharray='10,10'/></svg>",
      desc: "Hobie Brown's sonic energy waves visualizer. Graphic collages, newspaper halftones, and raw neon splatters."
    },
    {
      id: 4,
      title: "Nueva York Cyberpunk High-Rise",
      category: "Environment Concept",
      src: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='700' height='500' viewBox='0 0 700 500'><rect width='100%' height='100%' fill='%23080808'/><line x1='50' y1='500' x2='250' y2='100' stroke='%23FF003C' stroke-width='2' opacity='0.4'/><line x1='250' y1='100' x2='450' y2='500' stroke='%2300D9FF' stroke-width='2' opacity='0.4'/><line x1='450' y1='500' x2='650' y2='100' stroke='%237A00FF' stroke-width='2' opacity='0.4'/><rect x='220' y='120' width='60' height='200' fill='%23110920' stroke='%237A00FF' stroke-width='1.5'/><text x='50%' y='85%' font-family='monospace' font-size='14' fill='%2300D9FF' text-anchor='middle'>928_NUEVA_YORK_SECT</text></svg>",
      desc: "Towering Hard-Light architectural lattices holding the Spider-Society core headquarters."
    },
    {
      id: 5,
      title: "Gwen Stacy's Emotional Ballet",
      category: "Character Key Art",
      src: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='800' viewBox='0 0 600 800'><rect width='100%' height='100%' fill='%23070707'/><circle cx='300' cy='400' r='200' fill='none' stroke='%23FF3CAC' stroke-width='1' opacity='0.3'/><circle cx='300' cy='400' r='100' fill='none' stroke='%2300D9FF' stroke-width='1' opacity='0.5'/><ellipse cx='300' cy='380' rx='18' ry='28' fill='%230a1024' stroke='%23FF3CAC' stroke-width='4'/><text x='50%' y='92%' font-family='monospace' font-size='15' fill='%2300D9FF' text-anchor='middle'>CHELSEA_65_SOUND_FRAME</text></svg>",
      desc: "Ballet fluid motion study of Ghost-Spider floating through Earth-65's color-shifting pastel horizon lines."
    },
    {
      id: 6,
      title: "The Spot's Infinity Void",
      category: "Chaos Illustration",
      src: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500' viewBox='0 0 800 500'><rect width='100%' height='100%' fill='%23ffffff'/><circle cx='400' cy='250' r='120' fill='%23000000'/><circle cx='180' cy='140' r='45' fill='%23000000'/><circle cx='620' cy='360' r='55' fill='%23000000'/><circle cx='650' cy='120' r='35' fill='%23000000'/><circle cx='150' cy='380' r='40' fill='%23000000'/><text x='50%' y='53%' font-family='monospace' font-size='16' fill='%23ffffff' text-anchor='middle'>VOID_ANOMALY_INDEX</text></svg>",
      desc: "Ink splattering and negative space contrast representing Jonathan Ohnn's dangerous quantum black-spot gateways."
    }
  ];

  return (
    <section
      id="trailer"
      className="relative w-full min-h-screen bg-[#050505] py-24 px-6 md:px-12 flex flex-col justify-center items-center z-10"
    >
      <div className="w-full max-w-7xl">
        
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-neutral-800 pb-8">
          <div>
            <div className="flex items-center space-x-2 text-red-500 font-mono text-xs uppercase tracking-[0.25em] font-extrabold mb-3 cursor-pointer">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-ping animate-pulse" />
              <GlitchText text="OFFICIAL_MEDIA_INTEGRATOR_UNIT" triggerInterval={7500} glitchDuration={900} />
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight italic text-shadow-glitch cursor-pointer">
              <GlitchText text="TRAILER & " triggerInterval={12500} glitchDuration={950} /><span className="text-red-500"><GlitchText text="MEDIA" triggerInterval={11000} glitchDuration={1000} /></span>
            </h2>
          </div>
          <p className="text-gray-400 font-mono text-xs max-w-md mt-4 md:mt-0 leading-relaxed text-left md:text-right">
            SECTOR: HD MEDIA FEED // WATCH THE BLOCKBUSTER PREVIEW AND EXAMINE CURATED ARCHIVE CONCEPT SCHEMATICS.
          </p>
        </div>

        {/* SECTION 1: TRAILER PLAYER WITH AMBIENT RE-LIGHTING OR EXPERIMENTAL CONTROLS */}
        <div className="mb-24 z-10 relative">
          
          <div className="flex items-center space-x-2 mb-6">
            <Film size={15} className="text-[#FF003C] animate-pulse" />
            <h4 className="font-mono text-xs text-neutral-300 font-black tracking-widest uppercase">
              CINEMATIC TRAILER // BEYOND THE SPIDER-VERSE
            </h4>
          </div>

          <div className="relative w-full aspect-video border border-neutral-800 bg-[#0c0c0c] shadow-[0_0_50px_rgba(255,0,60,0.15)] group pointer-events-auto shadow-neon-red">
            
            {/* Ambient synced background light trails */}
            <div className={`absolute -inset-10 bg-gradient-to-tr from-red-650/40 via-[#7A00FF]/25 to-cyan-500/40 blur-[60px] opacity-40 transition-opacity duration-1000 z-0 pointer-events-none ${isTrailerPlaying ? "opacity-30 animate-pulse" : "opacity-10"}`} />

            {/* Standard YouTube Embed of the gorgeous trailer (Official teaser / movies) */}
            <iframe
              className="w-full h-full object-cover relative z-10"
              src="https://www.youtube.com/embed/shW9i6k8cB0?autoplay=0&mute=0&rel=0&showinfo=0"
              title="Spider-Man: Beyond the Spider-Verse - Official Trailer Pre-Launch"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              onPlay={() => setIsTrailerPlaying(true)}
              onPause={() => setIsTrailerPlaying(false)}
            />

            {/* Simulated Glass overlay status banner */}
            <div className="absolute top-4 left-4 z-20 bg-black/60 backdrop-blur-md px-3 py-1.5 text-[9px] font-mono text-cyan-400 tracking-widest border border-cyan-500/30 font-bold uppercase pointer-events-none select-none skew-x-[-8deg]">
              <div className="skew-x-[8deg]">HD SECURE VIDEO STREAM // FEED_SYS_OK</div>
            </div>
          </div>
        </div>

        {/* SECTION 2: HIGH-RESOLUTION CONCEPT ART MASONRY SHOWCASE */}
        <div className="z-10 relative">
          
          <div className="flex items-center space-x-2 mb-8 border-b border-neutral-900 pb-3">
            <ImageIcon size={16} className="text-cyan-400" />
            <h4 className="font-mono text-xs text-neutral-300 font-black tracking-widest uppercase">
              ARCHIVE CONCEPT GALLERY // HIGH-RESOLUTION FILES
            </h4>
          </div>

          {/* MASONRY RESPONSIVE GRID (Rethought cleanly) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_IMAGES.map((img, index) => (
              <div
                key={img.id}
                onClick={() => setLightboxIndex(index)}
                className="group relative bg-[#070707] border border-neutral-800/80 overflow-hidden cursor-pointer pointer-events-auto shadow-neon-cyan hover:border-cyan-500/50 transition-all duration-300 transform hover:-translate-y-1"
              >
                {/* Visual Image container */}
                <div className="w-full h-48 md:h-60 overflow-hidden bg-black flex items-center justify-center relative border-b border-neutral-900">
                  <div
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    dangerouslySetInnerHTML={{ __html: img.src }}
                  />
                  
                  {/* Glass indicator on hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="bg-neutral-950 border border-cyan-500 text-cyan-400 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider flex items-center space-x-1.5 skew-x-[-8deg]">
                      <div className="skew-x-[8deg] flex items-center space-x-1.5">
                        <ZoomIn size={12} />
                        <span>Maximize Image</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Legend details */}
                <div className="p-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-[8.5px] text-[#FF3CAC] font-black tracking-widest uppercase">
                      {img.category}
                    </span>
                    <span className="font-mono text-[9px] text-zinc-500">
                      SEC_00{img.id}
                    </span>
                  </div>
                  <h5 className="font-sans font-black text-white text-base tracking-tight leading-normal group-hover:text-cyan-400 transition-colors uppercase italic">
                    {img.title}
                  </h5>
                  <p className="text-neutral-500 text-[11px] leading-relaxed mt-1 font-sans">
                    {img.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>

      {/* LIGHTBOX MODAL TRIGGER */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-6 backdrop-blur-md cursor-zoom-out pointer-events-auto"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-white text-white transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            <div 
              className="relative w-full max-w-4xl max-h-[70vh] flex items-center justify-center z-10 overflow-hidden"
              onClick={(e) => e.stopPropagation()} // Stop bubbling up
            >
              <div 
                className="w-full max-h-[70vh] border border-neutral-700/50 rounded shadow-2xl overflow-hidden"
                dangerouslySetInnerHTML={{ __html: GALLERY_IMAGES[lightboxIndex].src }}
              />

              {/* Slider Left/Right navigation */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev !== null ? (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1) : 0));
                }}
                className="absolute left-4 p-2 bg-neutral-950/80 border border-neutral-800 hover:border-cyan-400 text-white rounded cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((prev) => (prev !== null ? (prev === GALLERY_IMAGES.length - 1 ? 0 : prev + 1) : 0));
                }}
                className="absolute right-4 p-2 bg-neutral-950/80 border border-neutral-800 hover:border-cyan-400 text-white rounded cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Context metrics displayed under maximized card */}
            <div 
              className="mt-6 text-center max-w-xl text-white select-none pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="font-mono text-[9px] text-[#00D9FF] tracking-widest font-black uppercase block mb-1">
                {GALLERY_IMAGES[lightboxIndex].category} // OFFICIAL CHRONICLE FILE
              </span>
              <h3 className="font-sans font-black text-lg md:text-xl uppercase italic tracking-tight">
                {GALLERY_IMAGES[lightboxIndex].title}
              </h3>
              <p className="text-neutral-400 text-xs mt-1.5 font-sans leading-relaxed">
                {GALLERY_IMAGES[lightboxIndex].desc}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
