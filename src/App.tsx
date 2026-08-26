import { useState, useEffect, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CHAPTERS } from './data/lore';
import { soundscape } from './lib/audioEngine';
import ChapterViewer from './components/ChapterViewer';
import InteractiveMap from './components/InteractiveMap';
import CodexViewer from './components/CodexViewer';
import { 
  BookOpen, 
  Compass, 
  ChevronLeft, 
  ChevronRight, 
  Music, 
  Volume2, 
  ShieldAlert, 
  Sparkles, 
  BookMarked, 
  Upload, 
  Play, 
  Pause, 
  Sliders, 
  X, 
  Headphones, 
  VolumeX,
  Book
} from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState<number>(1); // 1-9: Chapters, 10: Factions Map, 11: Bestiary & Botanical Codex
  const [ambientPlaying, setAmbientPlaying] = useState<boolean>(true);
  const [ambientVolume, setAmbientVolume] = useState<number>(0.08);

  const [themeAudio] = useState(() => {
    // Beautiful local user ambient track
    const audio = new Audio("Whispers of Bramblekeep.mp3");
    audio.loop = true;
    return audio;
  });

  // Synchronize background soundtrack playback
  useEffect(() => {
    if (ambientPlaying) {
      themeAudio.play().catch(err => console.log("Audio autoplay prevented:", err));
    } else {
      themeAudio.pause();
    }

    return () => {
      themeAudio.pause();
    };
  }, [ambientPlaying, themeAudio]);

  // Sync volume level
  useEffect(() => {
    themeAudio.volume = ambientVolume;
  }, [ambientVolume, themeAudio]);

  const handleNextPage = () => {
    if (activePage < 11) {
      setActivePage(prev => prev + 1);
    }
  };

  const handlePrevPage = () => {
    if (activePage > 1) {
      setActivePage(prev => prev - 1);
    }
  };

  const handleToggleAmbient = () => {
    setAmbientPlaying(prev => !prev);
  };

  return (
    <div className="h-screen bg-[#050505] text-[#d4cfc4] flex flex-col justify-between overflow-hidden selection:bg-amber-500/20 selection:text-amber-300 font-serif select-text" id="app-root">
      
      {/* 1. ARCHIVAL HEADER AND COMPASS PROGRESS NAVIGATION */}
      <header className="border-b border-white/10 bg-[#0a0a0a] z-40 px-6 md:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4" id="app-header">
        {/* Brand / Title */}
        <div className="flex flex-col text-center sm:text-left">
          <span className="text-[10px] uppercase tracking-[0.3em] text-amber-500 font-sans font-bold">
            Cosmology of Ostraka
          </span>
          <h1 className="text-xl md:text-2xl font-light tracking-tight text-white font-serif">
            {activePage <= 9 ? CHAPTERS[activePage - 1].title : activePage === 10 ? "The Factions of Ostraka" : "Imperial Field Codex"}
          </h1>
        </div>

        {/* Right Controls: Simple Persistent Volume and Mute Controls directly in the Header */}
        <div className="flex items-center gap-4">
          <div className="flex items-center bg-white/5 rounded-full border border-white/10 px-4 py-1.5 gap-3" id="header-audio-controls">
            {/* Play/Pause / Mute Toggle Button */}
            <button 
              onClick={handleToggleAmbient}
              className="text-white hover:text-amber-500 transition-colors focus:outline-none flex items-center justify-center p-1.5"
              title={ambientPlaying ? "Mute Background Music" : "Play Background Music"}
              id="btn-header-mute"
            >
              {ambientPlaying && ambientVolume > 0 ? (
                <Volume2 className="w-4 h-4 text-amber-500" />
              ) : (
                <VolumeX className="w-4 h-4 text-white/40" />
              )}
            </button>

            {/* Volume Slider */}
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0"
                max="0.5"
                step="0.01"
                value={ambientVolume}
                onChange={(e) => setAmbientVolume(parseFloat(e.target.value))}
                className="w-20 sm:w-28 accent-amber-500 h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #d97706 0%, #d97706 ${ambientVolume * 200}%, rgba(255,255,255,0.1) ${ambientVolume * 200}%, rgba(255,255,255,0.1) 100%)`
                }}
                id="header-volume-slider"
                title="Adjust Volume"
              />
              <span className="font-mono text-[10px] text-white/50 w-8 select-none">
                {Math.round(ambientVolume * 100)}%
              </span>
            </div>
          </div>

          {/* Nav pills */}
          <nav className="hidden md:flex items-center gap-2" aria-label="Chronology Navigation">
            {CHAPTERS.map((ch) => {
              const isActive = activePage === ch.id;
              return (
                <button
                  key={ch.id}
                  onClick={() => setActivePage(ch.id)}
                  className={`px-3 py-1.5 rounded-md text-[11px] font-sans uppercase tracking-wider transition-all border ${
                    isActive
                      ? 'bg-amber-600/10 border-amber-500 text-amber-500 font-bold'
                      : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:border-white/30'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  0{ch.id}
                </button>
              );
            })}
            <button
              onClick={() => setActivePage(10)}
              className={`px-3 py-1.5 rounded-md text-[11px] font-sans uppercase tracking-wider transition-all border flex items-center gap-1.5 ${
                activePage === 10
                  ? 'bg-indigo-600/10 border-indigo-500 text-indigo-400 font-bold'
                  : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:border-white/30'
              }`}
              id="tab-map-page"
              aria-current={activePage === 10 ? 'page' : undefined}
            >
              <Compass className={`w-3.5 h-3.5 ${activePage === 10 ? 'text-indigo-400 animate-spin-slow' : 'text-white/60'}`} />
              <span>Map</span>
            </button>
            <button
              onClick={() => setActivePage(11)}
              className={`px-3 py-1.5 rounded-md text-[11px] font-sans uppercase tracking-wider transition-all border flex items-center gap-1.5 ${
                activePage === 11
                  ? 'bg-amber-600/10 border-amber-500 text-amber-500 font-bold'
                  : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:border-white/30'
              }`}
              id="tab-codex-page"
              aria-current={activePage === 11 ? 'page' : undefined}
            >
              <Book className={`w-3.5 h-3.5 ${activePage === 11 ? 'text-amber-500' : 'text-white/60'}`} />
              <span>Codex</span>
            </button>
          </nav>
        </div>
      </header>

      {/* 2. CORE VIEWPORT */}
      <main className="flex-1 w-full overflow-hidden flex flex-col" id="app-viewport">
        <AnimatePresence mode="wait">
          {activePage <= 9 ? (
            <motion.div
              key={`chapter-${activePage}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="flex-1 flex overflow-hidden w-full"
            >
              <ChapterViewer
                chapter={CHAPTERS[activePage - 1]}
                ambientPlaying={ambientPlaying}
                onToggleAmbient={handleToggleAmbient}
                ambientVolume={ambientVolume}
                onAmbientVolumeChange={setAmbientVolume}
              />
            </motion.div>
          ) : activePage === 10 ? (
            <motion.div
              key="interactive-map-page"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5 }}
              className="flex-1 flex flex-col overflow-hidden p-6 md:p-8"
            >
              {/* Map Title introduction */}
              <div className="text-center max-w-xl mx-auto space-y-2 mb-4 shrink-0">
                <span className="text-[10px] text-indigo-400 font-sans uppercase tracking-[0.25em] font-bold block">[ GEOPOLITICAL PRESENT DAY ]</span>
                <h1 className="font-serif text-3xl font-light text-white tracking-wide">The Factions of Ostraka</h1>
                <p className="text-xs text-[#d4cfc4]/70">
                  Select key capital hubs to inspect current conflicts, local threat alerts, and leader records across the sundered landscape.
                </p>
              </div>

              <div className="flex-1 min-h-0">
                <InteractiveMap />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="codex-page"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.5 }}
              className="flex-1 flex flex-col overflow-hidden"
            >
              <CodexViewer />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 3. PAGINATION BOTTOM DRAWER */}
      <footer className="h-20 bg-[#050505] border-t border-white/10 flex items-center justify-between px-6 md:px-8 shrink-0" id="app-footer">
        {/* Step progress dots/pills */}
        <div className="flex gap-2.5 h-1 items-center flex-1">
          {Array.from({ length: 11 }).map((_, idx) => {
            const pageNum = idx + 1;
            const isCompletedOrActive = activePage >= pageNum;
            const isActive = activePage === pageNum;
            return (
              <div
                key={pageNum}
                onClick={() => setActivePage(pageNum)}
                className={`h-full rounded-full transition-all duration-300 cursor-pointer ${
                  isActive 
                    ? 'w-16 bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.5)]' 
                    : isCompletedOrActive 
                      ? 'w-12 bg-white/40 hover:bg-white/60' 
                      : 'w-12 bg-white/10 hover:bg-white/20'
                }`}
                title={pageNum === 11 ? "Go to Alchemical Codex" : pageNum === 10 ? "Go to Geopolitical Map" : `Go to Page 0${pageNum}`}
              />
            );
          })}
        </div>

        {/* Stepper controls */}
        <div className="flex items-center gap-4">
          <button
            onClick={handlePrevPage}
            disabled={activePage === 1}
            className={`px-6 py-2.5 text-[11px] font-sans font-bold uppercase tracking-widest transition-all ${
              activePage === 1
                ? 'text-white/20 cursor-not-allowed'
                : 'text-white/50 hover:text-white'
            }`}
            id="btn-prev-page"
          >
            Previous
          </button>

          <button
            onClick={handleNextPage}
            disabled={activePage === 11}
            className={`px-8 py-3 bg-amber-600 hover:bg-amber-500 text-black text-[11px] font-sans font-bold uppercase tracking-widest transition-all rounded-sm shadow-lg shadow-amber-500/10 ${
              activePage === 11 ? 'opacity-30 cursor-not-allowed' : ''
            }`}
            id="btn-next-page"
          >
            {activePage === 9 ? 'The Great Map' : activePage === 10 ? 'Field Codex' : 'Next Sequence'}
          </button>
        </div>
      </footer>

    </div>
  );
}
