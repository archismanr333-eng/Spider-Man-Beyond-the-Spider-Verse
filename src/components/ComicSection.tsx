import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Search, 
  SlidersHorizontal, 
  Maximize2, 
  Minimize2, 
  Zap, 
  Award, 
  CheckCircle2, 
  Grid, 
  Layers,
  ArrowRight,
  Bookmark
} from "lucide-react";
import { COMIC_CHAPTERS } from "../comicData";
import { ComicChapter, ComicPage, ComicPanel } from "../types";
import GlitchText from "./GlitchText";

export default function ComicSection() {
  const [selectedArc, setSelectedArc] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeChapter, setActiveChapter] = useState<ComicChapter | null>(null);
  const [currentPageIndex, setCurrentPageIndex] = useState<number>(0);
  const [currentPanelIndex, setCurrentPanelIndex] = useState<number>(0);
  const [readerMode, setReaderMode] = useState<"page" | "panel">("page");
  const [soundFxEnabled, setSoundFxEnabled] = useState<boolean>(true);
  const [isFullTheater, setIsFullTheater] = useState<boolean>(false);
  const [readChapters, setReadChapters] = useState<Record<string, boolean>>({});

  // Filter arcs list
  const arcs = ["ALL", "Origin Arc", "Spider-Verse Genesis", "Across & Beyond Canon Arc", "Beyond Canon Arc"];

  // Filtered chapters list
  const filteredChapters = COMIC_CHAPTERS.filter((ch) => {
    const matchesArc = selectedArc === "ALL" || ch.arc === selectedArc;
    const matchesSearch =
      ch.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ch.issueNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ch.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ch.keyEvents.some((e) => e.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesArc && matchesSearch;
  });

  // Synthesize comic sound effects using Web Audio API
  const playComicSoundEffect = (type: string = "THWIP!") => {
    if (!soundFxEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      if (type.includes("THWIP")) {
        // High frequency sweep down fast (Web Thwip sound)
        osc.type = "sine";
        osc.frequency.setValueAtTime(1200, now);
        osc.frequency.exponentialRampToValueAtTime(80, now + 0.15);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      } else if (type.includes("KRA") || type.includes("BOOM") || type.includes("SLAP")) {
        // Heavy punch sound with square wave and drop
        osc.type = "triangle";
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.exponentialRampToValueAtTime(30, now + 0.25);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      } else if (type.includes("BZZZT") || type.includes("GLITCH") || type.includes("GZ-ZIP")) {
        // Bio-electric spark glitch noise sound
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.linearRampToValueAtTime(880, now + 0.08);
        osc.frequency.linearRampToValueAtTime(110, now + 0.18);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      } else {
        // Page turn default subtle pop
        osc.type = "sine";
        osc.frequency.setValueAtTime(600, now);
        osc.frequency.exponentialRampToValueAtTime(200, now + 0.08);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      }

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    } catch (e) {
      // ignore
    }
  };

  const openReader = (chapter: ComicChapter) => {
    setActiveChapter(chapter);
    setCurrentPageIndex(0);
    setCurrentPanelIndex(0);
    setReadChapters((prev) => ({ ...prev, [chapter.id]: true }));
    playComicSoundEffect("THWIP!");
  };

  const closeReader = () => {
    setActiveChapter(null);
  };

  // Keyboard navigation for reader
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeChapter) return;

      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goToNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPrev();
      } else if (e.key === "Escape") {
        closeReader();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeChapter, currentPageIndex, currentPanelIndex, readerMode]);

  const goToNext = () => {
    if (!activeChapter) return;

    if (readerMode === "panel") {
      const currentPage = activeChapter.pages[currentPageIndex];
      if (currentPanelIndex < currentPage.panels.length - 1) {
        setCurrentPanelIndex(currentPanelIndex + 1);
        playComicSoundEffect(currentPage.panels[currentPanelIndex + 1]?.soundEffect || "PAGE");
      } else if (currentPageIndex < activeChapter.pages.length - 1) {
        setCurrentPageIndex(currentPageIndex + 1);
        setCurrentPanelIndex(0);
        playComicSoundEffect("THWIP!");
      } else {
        // Go to next chapter if available
        const currentIndex = COMIC_CHAPTERS.findIndex((c) => c.id === activeChapter.id);
        if (currentIndex < COMIC_CHAPTERS.length - 1) {
          openReader(COMIC_CHAPTERS[currentIndex + 1]);
        }
      }
    } else {
      if (currentPageIndex < activeChapter.pages.length - 1) {
        setCurrentPageIndex(currentPageIndex + 1);
        setCurrentPanelIndex(0);
        playComicSoundEffect("THWIP!");
      } else {
        // Go to next chapter
        const currentIndex = COMIC_CHAPTERS.findIndex((c) => c.id === activeChapter.id);
        if (currentIndex < COMIC_CHAPTERS.length - 1) {
          openReader(COMIC_CHAPTERS[currentIndex + 1]);
        }
      }
    }
  };

  const goToPrev = () => {
    if (!activeChapter) return;

    if (readerMode === "panel") {
      if (currentPanelIndex > 0) {
        setCurrentPanelIndex(currentPanelIndex - 1);
        playComicSoundEffect("PAGE");
      } else if (currentPageIndex > 0) {
        const prevPageIndex = currentPageIndex - 1;
        setCurrentPageIndex(prevPageIndex);
        setCurrentPanelIndex(activeChapter.pages[prevPageIndex].panels.length - 1);
        playComicSoundEffect("PAGE");
      }
    } else {
      if (currentPageIndex > 0) {
        setCurrentPageIndex(currentPageIndex - 1);
        setCurrentPanelIndex(0);
        playComicSoundEffect("PAGE");
      }
    }
  };

  return (
    <section id="comic" className="py-24 relative overflow-hidden bg-neutral-950/90 border-t border-neutral-900">
      
      {/* Background visual graphics */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-650/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00D9FF]/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute inset-0 scanlines-overlay opacity-30 pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-neutral-800 pb-8">
          <div>
            <div className="flex items-center space-x-2 text-red-500 font-mono text-xs uppercase tracking-[0.25em] font-extrabold mb-3 cursor-pointer">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-ping animate-pulse" />
              <GlitchText text="SPIDER_COMIC_ARCHIVE_TERMINAL" triggerInterval={8000} glitchDuration={900} />
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight italic text-shadow-glitch cursor-pointer">
              MILES MORALES <span className="text-red-500"><GlitchText text="COMIC ANTHOLOGY" triggerInterval={11000} glitchDuration={1000} /></span>
            </h2>
          </div>
          <p className="text-gray-400 font-mono text-xs max-w-md mt-4 md:mt-0 leading-relaxed text-left md:text-right">
            OFFICIAL DIGITAL ISSUES // IMMERSE IN THE FULL STORYLINE OF MILES MORALES CHAPTER BY CHAPTER WITH INTERACTIVE PANEL DIALOGUES & SOUND EFFECTS.
          </p>
        </div>

        {/* CONTROLS: ARC FILTER + SEARCH BAR */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10">
          
          {/* Arc Filter Buttons */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {arcs.map((arc) => (
              <button
                key={arc}
                onClick={() => setSelectedArc(arc)}
                className={`px-3.5 py-2 text-xs font-mono rounded-none uppercase transition-all whitespace-nowrap cursor-pointer skew-x-[-8deg] border ${
                  selectedArc === arc
                    ? "bg-red-650 text-white font-black border-red-500 shadow-neon-red"
                    : "bg-neutral-900/60 text-neutral-400 border-neutral-800 hover:border-neutral-700 hover:text-white"
                }`}
              >
                <div className="skew-x-[8deg]">{arc === "ALL" ? "ALL CHAPTERS" : arc}</div>
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative min-w-[280px]">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chapters, issue #, story..."
              className="w-full bg-neutral-900/80 border border-neutral-800 rounded-none pl-9 pr-4 py-2 text-xs text-white font-mono placeholder-neutral-600 focus:outline-none focus:border-red-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white text-xs"
              >
                <X size={12} />
              </button>
            )}
          </div>

        </div>

        {/* COMIC ISSUES RACK GRID */}
        {filteredChapters.length === 0 ? (
          <div className="bg-neutral-900/40 border border-neutral-800 p-12 text-center rounded-none font-mono">
            <BookOpen size={36} className="mx-auto text-neutral-600 mb-3 animate-pulse" />
            <p className="text-neutral-400 text-sm font-bold uppercase">No Comic Chapters Found</p>
            <p className="text-neutral-600 text-xs mt-1">Try adjusting your search query or arc filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredChapters.map((chapter, idx) => {
              const isRead = readChapters[chapter.id];

              return (
                <motion.div
                  key={chapter.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  viewport={{ once: true }}
                  className="group relative bg-[#090909] border border-neutral-800 hover:border-red-500/60 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg hover:shadow-neon-red cursor-pointer"
                  onClick={() => openReader(chapter)}
                >
                  {/* Authentic Comic Book Cover Card */}
                  <div className="relative w-full aspect-[2/3] bg-neutral-950 overflow-hidden border-b border-neutral-800 flex flex-col justify-between p-4">
                    
                    {/* Background Cover Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${chapter.coverAccent} opacity-25 group-hover:opacity-40 transition-opacity`} />
                    <div className="absolute inset-0 halftone-pattern opacity-15 pointer-events-none" />

                    {/* Top Trade Dress Banner */}
                    <div className="relative z-10 flex items-center justify-between border-b-2 border-red-500 pb-2 bg-black/60 backdrop-blur-sm p-2 -mx-4 -mt-4 mb-2">
                      <div className="flex items-center space-x-1.5">
                        <span className="bg-red-650 text-white font-black text-[9px] px-1.5 py-0.5 font-mono">MARVEL</span>
                        <span className="text-[#00D9FF] font-mono font-extrabold text-[8px] tracking-wider uppercase">SPIDER-MAN</span>
                      </div>
                      <div className="text-neutral-400 font-mono text-[9px]">
                        $3.99 US
                      </div>
                    </div>

                    {/* Middle Title & Issue Badge */}
                    <div className="relative z-10 my-auto text-center space-y-2 py-4">
                      <div className="inline-block px-2.5 py-0.5 bg-black/80 border border-neutral-700 text-cyan-400 font-mono text-[9px] font-bold uppercase tracking-widest skew-x-[-8deg]">
                        <div className="skew-x-[8deg]">{chapter.arc}</div>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-black text-white italic uppercase leading-none tracking-tight group-hover:text-red-400 transition-colors">
                        {chapter.title}
                      </h3>

                      <p className="font-mono text-[10px] text-neutral-400 tracking-wider">
                        {chapter.subtitle}
                      </p>

                      {/* Cover SVG Visual Motif */}
                      <div className="w-16 h-16 mx-auto my-3 rounded-full border border-red-500/40 bg-red-950/30 flex items-center justify-center text-red-400 shadow-neon-red group-hover:scale-110 transition-transform">
                        <Zap size={28} className="animate-pulse" />
                      </div>
                    </div>

                    {/* Bottom Issue Footer */}
                    <div className="relative z-10 flex items-center justify-between pt-2 border-t border-neutral-800/80 bg-black/60 backdrop-blur-sm p-2 -mx-4 -mb-4 text-[9px] font-mono">
                      <span className="text-red-400 font-black">{chapter.issueNumber}</span>
                      <span className="text-neutral-500">{chapter.pages.length} PAGES</span>
                    </div>

                    {/* Read Status Badge */}
                    {isRead && (
                      <div className="absolute top-10 right-3 z-20 bg-emerald-500 text-black px-2 py-0.5 font-mono text-[9px] font-black uppercase tracking-wider flex items-center space-x-1 shadow-md">
                        <CheckCircle2 size={10} />
                        <span>READ</span>
                      </div>
                    )}
                  </div>

                  {/* Card Description & Action Bar */}
                  <div className="p-4 space-y-3 bg-[#0a0a0a]">
                    <p className="text-neutral-400 font-sans text-xs line-clamp-2 leading-relaxed">
                      {chapter.summary}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-neutral-900 text-xs font-mono">
                      <span className="text-neutral-500 text-[10px]">BY {chapter.writer.split(" ")[0]}</span>
                      <button className="text-red-400 group-hover:text-white font-bold flex items-center space-x-1 uppercase text-[11px] group-hover:translate-x-1 transition-transform">
                        <span>READ ISSUE</span>
                        <ArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

      </div>

      {/* FULLSCREEN COMIC READER MODAL */}
      <AnimatePresence>
        {activeChapter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between overflow-hidden"
          >
            {/* READER HEADER BAR */}
            <div className="bg-neutral-950 border-b border-neutral-800 px-6 py-3.5 flex items-center justify-between z-30">
              
              {/* Left Title details */}
              <div className="flex items-center space-x-4">
                <button
                  onClick={closeReader}
                  className="p-2 bg-neutral-900 border border-neutral-800 hover:border-red-500 text-neutral-400 hover:text-white transition-colors cursor-pointer"
                  title="Close Reader"
                >
                  <X size={16} />
                </button>
                <div>
                  <div className="flex items-center space-x-2 text-[10px] font-mono text-red-500 font-extrabold uppercase">
                    <span>{activeChapter.issueNumber}</span>
                    <span>//</span>
                    <span className="text-cyan-400">{activeChapter.arc}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-white italic uppercase leading-none">
                    {activeChapter.title}
                  </h3>
                </div>
              </div>

              {/* Right Controls (Mode, Audio, Close) */}
              <div className="flex items-center space-x-3 font-mono text-xs">
                
                {/* Page vs Panel Mode Toggle */}
                <div className="hidden sm:flex items-center bg-neutral-900 border border-neutral-800 p-1">
                  <button
                    onClick={() => setReaderMode("page")}
                    className={`px-3 py-1 text-[10px] font-bold uppercase transition-colors ${
                      readerMode === "page" ? "bg-red-650 text-white" : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    PAGE VIEW
                  </button>
                  <button
                    onClick={() => setReaderMode("panel")}
                    className={`px-3 py-1 text-[10px] font-bold uppercase transition-colors ${
                      readerMode === "panel" ? "bg-red-650 text-white" : "text-neutral-400 hover:text-white"
                    }`}
                  >
                    PANEL BREAKDOWN
                  </button>
                </div>

                {/* Sound FX Toggle */}
                <button
                  onClick={() => setSoundFxEnabled(!soundFxEnabled)}
                  className={`p-2 border transition-colors cursor-pointer ${
                    soundFxEnabled
                      ? "bg-purple-950/40 border-purple-500 text-purple-400"
                      : "bg-neutral-900 border-neutral-800 text-neutral-500"
                  }`}
                  title={soundFxEnabled ? "Mute Comic SFX" : "Enable Comic SFX"}
                >
                  {soundFxEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
                </button>

                {/* Page Indicator */}
                <div className="px-3 py-1.5 bg-neutral-900 border border-neutral-800 text-neutral-300 text-xs font-bold">
                  PAGE {currentPageIndex + 1} / {activeChapter.pages.length}
                </div>
              </div>
            </div>

            {/* READER MAIN CANVAS */}
            <div className="flex-grow overflow-y-auto p-4 sm:p-8 flex items-center justify-center relative z-10 scrollbar-thin">
              
              {/* Active Page Component */}
              {activeChapter.pages[currentPageIndex] && (
                <div className="w-full max-w-5xl bg-[#080808] border-2 border-neutral-800 shadow-2xl p-6 sm:p-10 relative my-auto">
                  
                  {/* Top Narration Yellow Caption Box */}
                  <div className="mb-6 bg-yellow-400 text-black border-2 border-black p-3 font-mono font-black text-xs sm:text-sm uppercase tracking-wider shadow-[4px_4px_0px_rgba(0,0,0,1)] relative">
                    <div className="absolute -top-2.5 left-4 bg-black text-yellow-400 text-[9px] px-2 py-0.5 font-bold">
                      NARRATOR // {activeChapter.issueNumber}
                    </div>
                    {activeChapter.pages[currentPageIndex].narration}
                  </div>

                  {/* PANELS DISPLAY (PAGE VIEW vs PANEL VIEW) */}
                  {readerMode === "page" ? (
                    /* FULL PAGE LAYOUT GRID */
                    <div className={`grid gap-6 ${
                      activeChapter.pages[currentPageIndex].layout === "single-splash"
                        ? "grid-cols-1"
                        : activeChapter.pages[currentPageIndex].layout === "tri-grid"
                        ? "grid-cols-1 md:grid-cols-3"
                        : "grid-cols-1 md:grid-cols-2"
                    }`}>
                      {activeChapter.pages[currentPageIndex].panels.map((panel, pIdx) => (
                        <div
                          key={panel.id}
                          onClick={() => {
                            setReaderMode("panel");
                            setCurrentPanelIndex(pIdx);
                            playComicSoundEffect(panel.soundEffect || "PAGE");
                          }}
                          className="group relative bg-neutral-950 border-2 border-white p-5 flex flex-col justify-between transition-all duration-300 hover:border-red-500 hover:shadow-neon-red cursor-pointer min-h-[260px] overflow-hidden"
                          style={{ backgroundColor: panel.illustrationTheme.bgColor }}
                        >
                          {/* Pattern Background Overlay */}
                          <div className={`absolute inset-0 opacity-20 pointer-events-none ${
                            panel.illustrationTheme.pattern === "speed-lines" ? "speed-lines-bg" : "halftone-pattern"
                          }`} />

                          {/* Top Panel Title & Caption */}
                          <div>
                            {panel.caption && (
                              <div className="bg-yellow-300 text-black text-[10px] font-mono font-bold p-1.5 border border-black mb-3 inline-block uppercase">
                                {panel.caption}
                              </div>
                            )}

                            {panel.title && (
                              <h4 className="font-mono text-xs font-extrabold text-cyan-400 uppercase tracking-widest mb-2">
                                {panel.title}
                              </h4>
                            )}
                          </div>

                          {/* Center Illustration Concept Description */}
                          <div className="my-4 p-3 bg-black/60 border border-neutral-800/80 backdrop-blur-sm relative z-10">
                            <p className="text-neutral-300 font-sans text-xs italic leading-relaxed">
                              "{panel.description}"
                            </p>
                          </div>

                          {/* Sound Effect Boom Speech Explosion */}
                          {panel.soundEffect && (
                            <div className="my-2 inline-block">
                              <span className="inline-block px-3 py-1 bg-red-650 text-yellow-300 font-black italic text-sm sm:text-base tracking-widest uppercase border-2 border-black transform -rotate-3 shadow-[3px_3px_0px_rgba(0,0,0,1)] animate-bounce">
                                {panel.soundEffect}
                              </span>
                            </div>
                          )}

                          {/* Dialogues list with speech bubbles */}
                          <div className="space-y-2 mt-auto relative z-10">
                            {panel.dialogues.map((dlg, dIdx) => (
                              <div
                                key={dIdx}
                                className={`p-2.5 rounded-lg border-2 text-xs font-bold leading-snug relative ${
                                  dlg.type === "thought"
                                    ? "bg-cyan-950/80 border-cyan-400 text-cyan-200 rounded-full italic"
                                    : dlg.type === "shout"
                                    ? "bg-red-950/90 border-red-500 text-yellow-300 font-black uppercase tracking-wider"
                                    : "bg-white text-black border-black"
                                }`}
                              >
                                <span className="font-mono text-[9px] uppercase tracking-wider font-black block text-neutral-500 mb-0.5">
                                  {dlg.speaker}:
                                </span>
                                "{dlg.text}"
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    /* STEP-BY-STEP PANEL BREAKDOWN VIEW */
                    <div className="w-full">
                      {activeChapter.pages[currentPageIndex].panels[currentPanelIndex] && (
                        <div
                          className="bg-neutral-950 border-4 border-red-500 p-6 sm:p-10 flex flex-col justify-between min-h-[360px] relative overflow-hidden shadow-neon-red"
                          style={{
                            backgroundColor: activeChapter.pages[currentPageIndex].panels[currentPanelIndex].illustrationTheme.bgColor
                          }}
                        >
                          {/* Big Sound Effect Explosive Marker */}
                          {activeChapter.pages[currentPageIndex].panels[currentPanelIndex].soundEffect && (
                            <div className="mb-4">
                              <span className="inline-block px-4 py-2 bg-red-650 text-yellow-300 font-black italic text-xl sm:text-2xl tracking-widest uppercase border-4 border-black transform -rotate-3 shadow-[5px_5px_0px_rgba(0,0,0,1)]">
                                {activeChapter.pages[currentPageIndex].panels[currentPanelIndex].soundEffect}
                              </span>
                            </div>
                          )}

                          {/* Yellow Caption */}
                          {activeChapter.pages[currentPageIndex].panels[currentPanelIndex].caption && (
                            <div className="bg-yellow-300 text-black text-xs font-mono font-bold p-2.5 border-2 border-black mb-4 uppercase inline-block">
                              {activeChapter.pages[currentPageIndex].panels[currentPanelIndex].caption}
                            </div>
                          )}

                          {/* Panel Scene Description */}
                          <div className="my-4 p-4 bg-black/80 border-2 border-cyan-500/50 text-neutral-200 font-sans text-sm leading-relaxed">
                            <span className="text-cyan-400 font-mono font-bold block mb-1 uppercase text-xs">VISUAL SCENE RECONSTRUCTION:</span>
                            {activeChapter.pages[currentPageIndex].panels[currentPanelIndex].description}
                          </div>

                          {/* Dialogues list with speech bubbles */}
                          <div className="space-y-3 mt-4">
                            {activeChapter.pages[currentPageIndex].panels[currentPanelIndex].dialogues.map((dlg, dIdx) => (
                              <div
                                key={dIdx}
                                className={`p-3 rounded-lg border-2 text-sm font-bold relative ${
                                  dlg.type === "thought"
                                    ? "bg-cyan-950/90 border-cyan-400 text-cyan-200 italic"
                                    : dlg.type === "shout"
                                    ? "bg-red-950/90 border-red-500 text-yellow-300 font-black uppercase tracking-wider text-base"
                                    : "bg-white text-black border-black"
                                }`}
                              >
                                <span className="font-mono text-[10px] uppercase tracking-wider font-black block text-neutral-500 mb-0.5">
                                  {dlg.speaker}
                                </span>
                                "{dlg.text}"
                              </div>
                            ))}
                          </div>

                          {/* Panel Stepper status */}
                          <div className="mt-6 pt-4 border-t border-neutral-800 flex items-center justify-between text-xs font-mono text-neutral-400">
                            <span>PANEL {currentPanelIndex + 1} OF {activeChapter.pages[currentPageIndex].panels.length}</span>
                            <span className="text-cyan-400 font-bold">CLICK NEXT OR USE ARROW KEYS →</span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                </div>
              )}

            </div>

            {/* READER BOTTOM NAVIGATION BAR */}
            <div className="bg-neutral-950 border-t border-neutral-800 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 z-30">
              
              {/* Prev / Next Page Buttons */}
              <div className="flex items-center space-x-3 w-full sm:w-auto">
                <button
                  onClick={goToPrev}
                  disabled={currentPageIndex === 0 && currentPanelIndex === 0}
                  className="flex-1 sm:flex-none px-5 py-2.5 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 disabled:opacity-30 disabled:cursor-not-allowed text-white text-xs font-mono font-bold uppercase transition-all flex items-center justify-center space-x-2 skew-x-[-8deg] cursor-pointer"
                >
                  <div className="skew-x-[8deg] flex items-center space-x-1.5">
                    <ChevronLeft size={16} />
                    <span>PREV PAGE</span>
                  </div>
                </button>

                <button
                  onClick={goToNext}
                  className="flex-1 sm:flex-none px-6 py-2.5 bg-red-650 hover:bg-red-600 border border-red-500 text-white text-xs font-mono font-black uppercase transition-all flex items-center justify-center space-x-2 skew-x-[-8deg] cursor-pointer shadow-neon-red"
                >
                  <div className="skew-x-[8deg] flex items-center space-x-1.5">
                    <span>NEXT PAGE</span>
                    <ChevronRight size={16} />
                  </div>
                </button>
              </div>

              {/* Center Page Thumbnails Strip */}
              <div className="flex items-center space-x-2 overflow-x-auto max-w-xs sm:max-w-md py-1 scrollbar-none">
                {activeChapter.pages.map((p, idx) => (
                  <button
                    key={p.pageNumber}
                    onClick={() => {
                      setCurrentPageIndex(idx);
                      setCurrentPanelIndex(0);
                      playComicSoundEffect("PAGE");
                    }}
                    className={`w-7 h-9 border text-[10px] font-mono font-bold flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                      currentPageIndex === idx
                        ? "bg-red-650 border-white text-white font-black"
                        : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-neutral-600"
                    }`}
                  >
                    {p.pageNumber}
                  </button>
                ))}
              </div>

              {/* Chapter Jumper Shortcuts */}
              <div className="flex items-center space-x-2 text-xs font-mono">
                <span className="text-neutral-500 hidden md:inline">CHAPTER:</span>
                {COMIC_CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.id}
                    onClick={() => openReader(ch)}
                    className={`px-2 py-1 text-[10px] border transition-colors cursor-pointer ${
                      ch.id === activeChapter.id
                        ? "bg-cyan-950 border-cyan-400 text-cyan-300 font-bold"
                        : "bg-neutral-900 border-neutral-800 text-neutral-500 hover:text-white"
                    }`}
                  >
                    #{idx + 1}
                  </button>
                ))}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
