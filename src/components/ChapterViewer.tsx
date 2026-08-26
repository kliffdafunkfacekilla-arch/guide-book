import { useState, useRef } from 'react';
import { Chapter } from '../types';
import { useTTS } from '../hooks/useTTS';
import ImmersiveFlowchart from './ImmersiveFlowchart';
import { Volume2, Play, Pause, Square, Music, HelpCircle, MapPin, Calendar, Info, Sliders, VolumeX, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ChapterViewerProps {
  chapter: Chapter;
  ambientPlaying: boolean;
  onToggleAmbient: () => void;
  ambientVolume: number;
  onAmbientVolumeChange: (vol: number) => void;
}

// Vocabulary details for lore popups
const LORE_GLOSSARY: Record<string, string> = {
  "Ostraka": "A stable, solid globe of permanent landmasses where shifting aetheric leylines dictate dynamic zones of danger and safety.",
  "Cruorbus": "Ostraka's tidally locked, shattered primary moon—the glowing blood-red remains of the sacrificed ancient Sun God.",
  "Erranith": "The wandering phantom Ghost Moon. A dry, airless rock serving as the asylum for millions of exiled, mutated Fae.",
  "Dragonstone": "A finite, meteoric resource born from cosmic collisions, serving as raw battery cells of concentrated primordial chaos.",
  "The Groan": "A low-frequency planetary seismic hum emitted when the invisible subterranean leyline lattice re-tensions itself every 49 days.",
  "Flesh-Lathes": "Surgical biomantic chambers built by the ancient human Magistars to genetically re-engineer humanity into twelve warped animal-lineages.",
  "Sigil-Threads": "Intricate metal wiring surgically sewn through a Grey Warden's muscle tissue to channel raw chaos and prevent neural blowout.",
  "Null-Chains": "Advanced wearable conductors of osmium, lead, and silicon, designed specifically for the magic-void Null populace.",
  "Skyroost Academy": "The elite, neutral high-altitude training school for legendary Red Sash crews, maintaining global technological balance by controlled dissemination of Aether-tech.",
  "Blackstone": "An unrefined, magically inert stone powder coated in a temporary alchemical aura to counterfeit valuable Dragonstone Dust, causing economic fraud and engine blowouts.",
  "Aetherium Coin": "The absolute, unforgeable currency of Ostraka, minted exclusively by the Avian Empire's Fulcrum Bank during the absolute magical silence of Shadow Week.",
  "Pop-Bolt": "A silent, cost-effective magical crossbow bolt inscribed with a refined Dusted Ink sigil used by Guerrilla Clans to disable targets without explosive flash or noise.",
  "The Tearing": "A periodic cataclysm occurring every 169 years during Erranith's closest orbital pass, pulling down meteoric fragments of Dragonstone from the sky.",
  "The Whisperers": "The decentralized 13th cult serving Sh'lar, operating through ambient cognitive static to manipulate leaders and subvert global stabilization seals.",
  "Ozone-Milk": "A glowing bio-galvanic fluid siphoned from massive floating Sky-Grazers, fermented with Ghost Flowers to brew the corruption cure Aether-Clear.",
  "Avian Silk": "A premium, molecular-dyed static fabric created by the accidental spill of failed Thunder-Swill moonshine, prized for its neon vibrancy.",
  "Law of the Chain": "The severe judicial code of the Scute Confederacy, sentencing state enemies to labor in deep mines where their liberty was forged."
};

const normalizeAssetUrl = (url: string | undefined) => {
  if (!url) return '';
  return url;
};

export default function ChapterViewer({
  chapter,
  ambientPlaying,
  onToggleAmbient,
  ambientVolume,
  onAmbientVolumeChange
}: ChapterViewerProps) {
  const {
    isPlaying,
    isPaused,
    currentParagraphIndex,
    voices,
    selectedVoice,
    rate,
    pitch,
    speak,
    pause,
    resume,
    stop,
    updateSettings,
    changeVoice
  } = useTTS();  const [selectedTerm, setSelectedTerm] = useState<string>("Ostraka");
  const [activeRightTab, setActiveRightTab] = useState<'codex' | 'glossary'>('codex');
  const [showTTSPanel, setShowTTSPanel] = useState(false);
  const ttsRef = useRef<HTMLDivElement>(null);

  // Persistent user reflection states for the interactive Archival Interrogations Q&A
  const [reflections, setReflections] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('ostraka_reflections');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [stampedQuestions, setStampedQuestions] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('ostraka_stamped_questions');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const handleSaveReflection = (qIdx: number, text: string) => {
    const key = `${chapter.id}-${qIdx}`;
    const newReflections = { ...reflections, [key]: text };
    setReflections(newReflections);
    localStorage.setItem('ostraka_reflections', JSON.stringify(newReflections));

    // Mark as stamped (approved by Scribe!)
    const newStamps = { ...stampedQuestions, [key]: true };
    setStampedQuestions(newStamps);
    localStorage.setItem('ostraka_stamped_questions', JSON.stringify(newStamps));
  };

  const renderInlineTable = (tableContent: string, idx: number) => {
    const lines = tableContent.split('\n').filter(l => l.trim().length > 0);
    if (lines.length === 0) return null;
    const headers = lines[0].split('|').map(s => s.trim()).filter((s, i, a) => i > 0 && i < a.length - 1);
    const rows = lines.slice(2).map(line => line.split('|').map(s => s.trim()).filter((s, i, a) => i > 0 && i < a.length - 1));

    return (
      <div className="overflow-x-auto my-6 border border-[#d5ccb6] rounded-sm bg-[#fafcf7]/40 shadow-inner" key={idx} id={`table-inline-${idx}`}>
        <table className="w-full text-left font-serif text-sm border-collapse">
          <thead>
            <tr className="bg-[#ebdcb9]/30 border-b border-[#d5ccb6]">
              {headers.map((h, i) => (
                <th key={i} className="p-3 uppercase tracking-wider font-sans font-bold text-[#705030] border-r border-[#ebdcb9]/50 last:border-r-0 text-xs">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#ebdcb9]/35">
            {rows.map((row, rowIdx) => (
              <tr key={rowIdx} className="hover:bg-[#ebdcb9]/10 transition-colors odd:bg-[#faf8f2]/20">
                {row.map((cell, cellIdx) => (
                  <td key={cellIdx} className="p-3 text-[#362719] align-top border-r border-[#ebdcb9]/30 last:border-r-0 leading-relaxed text-xs md:text-sm">
                    {renderParagraph(cell, idx * 100 + cellIdx)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const renderInlineFlowchart = (chartContent: string, idx: number) => {
    return (
      <div key={idx} className="my-6 bg-[#faf6ed]/50 border-2 border-[#d0c5ad]/70 rounded-sm p-4 relative overflow-hidden shadow-inner" id={`flowchart-inline-${idx}`}>
        <div className="absolute top-0 left-0 w-1 h-full bg-[#8e7544]" />
        <span className="block text-[10px] font-sans uppercase tracking-widest text-[#8e7544] mb-3 font-bold">
          Core Structural Schematic Diagram
        </span>
        <ImmersiveFlowchart content={chartContent} />
      </div>
    );
  };

  // Parse paragraphs and inject button triggers for lore definitions
  const renderParagraph = (text: string, pIdx: number) => {
    const cleanText = text.replace(/\[\d+(?:\s*,\s*\d+)*\]/g, '');
    // Sort words by length descending so that multi-word phrases or longer words are matched first
    const words = Object.keys(LORE_GLOSSARY).sort((a, b) => b.length - a.length);
    // Create a regex to match the glossary words safely
    const regex = new RegExp(`\\b(${words.join('|')})\\b`, 'gi');
    const parts = cleanText.split(regex);

    return parts.map((part, index) => {
      // Check if this part matches any of the glossary terms (case-insensitive)
      const matchedTerm = words.find(w => w.toLowerCase() === part.toLowerCase());
      if (matchedTerm) {
        const isCurrent = selectedTerm === matchedTerm;
        return (
          <button
            key={index}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedTerm(matchedTerm);
              setActiveRightTab('glossary');
            }}
            onMouseEnter={() => {
              setSelectedTerm(matchedTerm);
              setActiveRightTab('glossary');
            }}
            className={`inline-block border-b-2 border-dotted cursor-help font-bold transition-all px-1 rounded-sm ${
              isCurrent 
                ? 'border-[#8e7544] text-[#8e7544] bg-[#ebdcb9]/40' 
                : 'border-[#b0935d] text-[#8e7544] hover:text-[#2a1c0b] hover:bg-[#ebdcb9]/20'
            }`}
            id={`glossary-btn-${pIdx}-${index}`}
          >
            {part}
          </button>
        );
      }
      return part;
    });
  };

  const cleanCitations = (text: string) => {
    return text.replace(/\[\d+(?:\s*,\s*\d+)*\]/g, '');
  };

  const handleStartRead = () => {
    const welcomeSpeech = `Welcome back, traveler! I am your companion and guide through the archives of Ostraka. Today, we are exploring chapter ${chapter.id}: "${chapter.title}", located in "${chapter.location}" during the era of "${chapter.era}". 

Here is what I have prepared for you on this page: On the left is the main hand-crafted parchment scroll containing our narrative history blocks. You can hover over or click any of the gold highlighted words to instantly retrieve definitions from the Scribe's glossary. 

To the right of your widescreen display, the Scribe's Desk panel is fully active. It houses our dedicated interactive flowcharts, comparative status tables, and specialized side notes for this exact chapter. 

Let us begin our guided tour of the core chronicle text now:`;

    const cleanContent = [welcomeSpeech, ...chapter.content.map(cleanCitations)];
    speak(cleanContent, 0);
  };

  const handleParagraphClick = (pIdx: number) => {
    // Jump straight to reading this specific paragraph
    const cleanContent = chapter.content.map(cleanCitations);
    speak(cleanContent, pIdx);
  };

  // ────────────────────────────────────────────────────────
  // DYNAMICALLY EXTRACT DIAGRAMS, TABLES, AND SIDE NOTES
  // ────────────────────────────────────────────────────────
  const narrativeContent: { text: string; idx: number }[] = [];
  const extractedFlowcharts: { text: string; idx: number }[] = [];
  const extractedTables: { text: string; idx: number }[] = [];

  chapter.content.forEach((block, idx) => {
    const trimmed = block.trim();
    if (!trimmed) return;

    if (trimmed.startsWith('|')) {
      extractedTables.push({ text: block, idx });
      return;
    }

    if (
      trimmed.startsWith('[') || 
      trimmed.includes('│') || 
      trimmed.includes('▼') || 
      trimmed.includes('┌') || 
      (trimmed.includes('•') && trimmed.includes(' stasis')) || 
      (trimmed.includes('•') && trimmed.includes('becomes'))
    ) {
      extractedFlowcharts.push({ text: block, idx });
      return;
    }

    narrativeContent.push({ text: block, idx });
  });

  return (
    <div className="flex flex-col lg:flex-row w-full h-full overflow-hidden bg-[#0d0907]" id="chapter-viewer">
      
      {/* LEFT PANEL: Independent Scrollable Narrative Parchment Column (58% Width) */}
      <div className="w-full lg:w-[58%] h-full flex flex-col bg-[#16110d] border-r border-[#2e241c]" id="narrative-column">
        
        {/* Scrollable Parchment Area */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-3 md:p-6 lg:p-8" id="manuscript-viewport">
          <div className="w-full bg-[#faf8f2] text-[#201c18] border border-[#d5ccb6] rounded-sm shadow-xl flex flex-col relative" id="manuscript-card">
            
            {/* Golden Ribbon Border */}
            <div className="h-2 bg-gradient-to-r from-[#8e7544] via-[#ecd4a2] to-[#8e7544] w-full shrink-0" />

            {/* Banner Illustration */}
            <div className="w-full h-48 md:h-60 relative overflow-hidden shrink-0 border-b border-[#d5ccb6]">
              <img 
                src={normalizeAssetUrl(chapter.imgUrl)} 
                alt={chapter.title} 
                className="w-full h-full object-cover select-none pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#faf8f2] via-transparent to-[#1c1612]/30" />
            </div>

            {/* Narrative Content Body */}
            <div className="p-5 md:p-8 lg:p-10 flex-1 flex flex-col justify-between" id="chronicle-inner-body">
              <div>
                
                {/* Meta Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#ebdcb9] pb-3 mb-5 text-[11px] font-sans uppercase tracking-[0.15em] text-[#705a3e]">
                  <span className="font-bold flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#8e7544]" />
                    {chapter.era}
                  </span>
                  <span className="flex items-center gap-1.5 font-bold">
                    <MapPin className="w-3.5 h-3.5 text-[#8e7544]" />
                    {chapter.location}
                  </span>
                </div>

                {/* Chapter Title */}
                <h1 className="text-2xl md:text-3xl lg:text-4xl leading-tight text-[#1a1714] mb-6 font-serif tracking-normal font-light">
                  {chapter.title}
                </h1>
                {/* Main Parchment Paragraph blocks */}
                <div className="space-y-4 font-serif" id="chronicle-blocks">
                  {(() => {
                    let renderedDropcap = false;
                    let isInsideInterrogationsSection = false;
                    
                    return chapter.content.map((blockText, idx) => {
                      const cleanParagraphText = blockText.replace(/\[\d+(?:\s*,\s*\d+)*\]/g, '');
                      const trimmed = cleanParagraphText.trim();
                      if (!trimmed) return null;

                      // Check if we hit the interrogations section
                      const isInterrogationsHeader = trimmed.startsWith('### 👁️') || trimmed.includes('Archival Interrogations');
                      if (isInterrogationsHeader) {
                        isInsideInterrogationsSection = true;
                      }

                      // Skip rendering interrogations here, they're grouped below
                      if (isInsideInterrogationsSection) {
                        return null;
                      }

                      // 1. Horizontal Divider
                      if (trimmed === '---') {
                        return <hr className="my-6 border-[#ebdcb9] border-t-2 border-dashed" key={idx} id={`block-hr-${idx}`} />;
                      }

                      // 2. Headings
                      if (trimmed.startsWith('#')) {
                        const match = trimmed.match(/^(#{1,6})\s+(.*)$/);
                        if (match) {
                          const level = match[1].length;
                          const headerText = match[2];
                          if (level === 1) {
                            return (
                              <h1 className="text-2xl md:text-3xl font-serif text-[#1a1714] mt-8 mb-4 font-light leading-tight" key={idx} id={`block-h1-${idx}`}>
                                {renderParagraph(headerText, idx)}
                              </h1>
                            );
                          } else if (level === 2) {
                            return (
                              <h2 className="text-xl md:text-2xl font-serif text-[#362719] mt-6 mb-3 border-b border-[#ebdcb9] pb-1.5 font-light" key={idx} id={`block-h2-${idx}`}>
                                {renderParagraph(headerText, idx)}
                              </h2>
                            );
                          } else if (level === 3) {
                            return (
                              <h3 className="text-lg md:text-xl font-serif text-[#5c4228] mt-5 mb-2 font-bold" key={idx} id={`block-h3-${idx}`}>
                                {renderParagraph(headerText, idx)}
                              </h3>
                            );
                          } else {
                            return (
                              <h4 className="text-base font-serif text-[#705030] mt-4 mb-1.5 font-semibold" key={idx} id={`block-h4-${idx}`}>
                                {renderParagraph(headerText, idx)}
                              </h4>
                            );
                          }
                        }
                      }

                      // 3. Tables
                      if (trimmed.startsWith('|')) {
                        return renderInlineTable(trimmed, idx);
                      }

                      // 4. Flowcharts / Diagrams
                      if (
                        trimmed.startsWith('[') || 
                        trimmed.includes('│') || 
                        trimmed.includes('▼') || 
                        trimmed.includes('┌') || 
                        (trimmed.includes('•') && trimmed.includes(' stasis')) || 
                        (trimmed.includes('•') && trimmed.includes('becomes'))
                      ) {
                        return renderInlineFlowchart(trimmed, idx);
                      }

                      // 5. Lists
                      if (trimmed.startsWith('* ') || trimmed.startsWith('- ') || /^\d+\.\s+/.test(trimmed)) {
                        const isOrdered = /^\d+\.\s+/.test(trimmed);
                        const cleaned = trimmed.replace(/^(\*\s+|-\s+|\d+\.\s+)/, '');
                        
                        return (
                          <div className="flex items-start gap-2.5 my-2 pl-3 text-sm md:text-base text-[#2c2722]" key={idx} id={`block-list-${idx}`}>
                            <span className="text-[#8e7544] select-none shrink-0 mt-1 font-bold text-xs">
                              {isOrdered ? (trimmed.match(/^(\d+)\./)?.[1] + '.') : '•'}
                            </span>
                            <div className="flex-1 text-left">
                              {renderParagraph(cleaned, idx)}
                            </div>
                          </div>
                        );
                      }

                      // 6. Normal Paragraph
                      const isActive = currentParagraphIndex === idx && isPlaying;
                      const shouldRenderDropcap = !renderedDropcap && /^[a-zA-Z]/.test(trimmed);
                      if (shouldRenderDropcap) {
                        renderedDropcap = true;
                      }

                      return (
                        <motion.div
                          key={idx}
                          id={`block-para-${idx}`}
                          onClick={() => handleParagraphClick(idx)}
                          className={`transition-all duration-300 cursor-pointer p-3 rounded-sm border relative my-3 ${
                            isActive
                              ? 'bg-[#eddcb9]/50 border-[#8e7544] text-[#1c1815] shadow-sm'
                              : 'border-transparent hover:bg-[#ebdcb9]/15 hover:text-[#000]'
                          }`}
                          whileHover={{ x: isActive ? 0 : 2 }}
                        >
                          {isActive && (
                            <span className="absolute left-0 top-0 bottom-0 w-1 bg-[#8e7544]" />
                          )}
                          
                          <p className="text-sm md:text-base leading-relaxed text-[#2c2722] text-left">
                            {shouldRenderDropcap ? (
                              <>
                                <span className="float-left text-4xl md:text-5xl font-serif font-bold text-[#8e7544] mr-2 mt-1 line-height-none">
                                  {trimmed[0]}
                                </span>
                                {renderParagraph(trimmed.slice(1), idx)}
                              </>
                            ) : (
                              renderParagraph(trimmed, idx)
                            )}
                          </p>
                        </motion.div>
                      );
                    });
                  })()}
                </div>



                {/* Footnotes interactive indicator */}
                <div className="mt-8 pt-4 border-t border-[#ebdcb9] flex items-center gap-2 text-[11px] text-[#7c6543] font-sans">
                  <HelpCircle className="w-3.5 h-3.5 text-[#8e7544] shrink-0" />
                  <span>Hover or click highlights to view instant archival ledgers on the Scribes Desk right panel.</span>
                </div>

              </div>

              {/* Narrator TTS Control Box */}
              <div className="mt-10 pt-5 border-t border-[#ebdcb9]/60 shrink-0 flex flex-col gap-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {!isPlaying ? (
                      <button
                        onClick={handleStartRead}
                        className="flex items-center gap-2 bg-[#8e7544] hover:bg-[#7a6438] text-white px-4 py-2 text-xs font-sans font-bold uppercase tracking-widest transition-colors rounded-sm shadow-sm"
                        id="btn-read-aloud"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        Listen to Chapter
                      </button>
                    ) : (
                      <div className="flex items-center gap-1.5 bg-[#f5f1e6] p-1 rounded-sm border border-[#d5ccb6] shadow-inner">
                        {isPaused ? (
                          <button
                            onClick={resume}
                            className="p-1.5 rounded-sm hover:bg-[#eddcb9] text-[#5c4a35] transition-colors"
                            title="Resume"
                          >
                            <Play className="w-3.5 h-3.5 fill-current text-[#8e7544]" />
                          </button>
                        ) : (
                          <button
                            onClick={pause}
                            className="p-1.5 rounded-sm hover:bg-[#eddcb9] text-[#5c4a35] transition-colors"
                            title="Pause"
                          >
                            <Pause className="w-3.5 h-3.5 text-[#8e7544]" />
                          </button>
                        )}
                        <button
                          onClick={stop}
                          className="p-1.5 rounded-sm hover:bg-red-100 text-red-700 transition-colors"
                          title="Halt"
                        >
                          <Square className="w-3.5 h-3.5 fill-current" />
                        </button>
                      </div>
                    )}

                    <button
                      onClick={() => setShowTTSPanel(!showTTSPanel)}
                      className={`p-2 rounded-sm border transition-all ${
                        showTTSPanel 
                          ? 'bg-[#eddcb9] border-[#8e7544] text-[#8e7544]' 
                          : 'bg-[#faf8f2] border-[#d5ccb6] text-[#7c6543] hover:bg-[#f5f1e6]'
                      }`}
                      title="Narrator Settings"
                    >
                      <Sliders className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="text-[10px] font-sans tracking-[0.2em] uppercase text-[#7c6543] font-bold">
                    Segment {chapter.id} of 9
                  </div>
                </div>

                {/* TTS Expandable Panel */}
                <AnimatePresence>
                  {showTTSPanel && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="bg-[#f5f1e6] border border-[#d5ccb6] rounded-sm p-3.5 space-y-3.5 shadow-inner overflow-hidden text-xs text-[#4e4235]"
                      id="tts-settings-panel"
                    >
                      <div className="flex flex-col gap-3">
                        <div className="space-y-1">
                          <label className="text-[9px] text-[#7c6543] font-sans uppercase tracking-widest block font-bold">Scribe Voice</label>
                          <select
                            value={selectedVoice?.name || ''}
                            onChange={(e) => changeVoice(e.target.value)}
                            className="w-full bg-[#faf8f2] border border-[#d5ccb6] rounded-sm p-1.5 text-xs text-[#2c2722] font-sans focus:outline-none"
                          >
                            {voices.length === 0 ? (
                              <option>Detecting voices...</option>
                            ) : (
                              voices.map(v => (
                                <option key={v.name} value={v.name}>
                                  {v.name} ({v.lang})
                                </option>
                              ))
                            )}
                          </select>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="flex flex-col gap-1 text-[9px] text-[#7c6543] font-sans uppercase font-bold">
                            <span>Speed: {rate.toFixed(1)}x</span>
                            <input
                              type="range"
                              min="0.7"
                              max="1.5"
                              step="0.05"
                              value={rate}
                              onChange={(e) => updateSettings(parseFloat(e.target.value), pitch)}
                              className="w-full accent-[#8e7544] h-1 bg-[#d5ccb6] rounded cursor-pointer"
                            />
                          </div>
                          <div className="flex flex-col gap-1 text-[9px] text-[#7c6543] font-sans uppercase font-bold">
                            <span>Pitch: {pitch.toFixed(1)}</span>
                            <input
                              type="range"
                              min="0.5"
                              max="1.3"
                              step="0.05"
                              value={pitch}
                              onChange={(e) => updateSettings(rate, parseFloat(e.target.value))}
                              className="w-full accent-[#8e7544] h-1 bg-[#d5ccb6] rounded cursor-pointer"
                            />
                          </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-[#ebdcb9] pt-2">
                          <span className="text-[9px] text-[#7c6543] font-sans uppercase tracking-widest font-bold">Soundscape Vol:</span>
                          <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.05"
                            value={ambientVolume}
                            onChange={(e) => onAmbientVolumeChange(parseFloat(e.target.value))}
                            className="w-28 accent-[#8e7544] h-1 bg-[#d5ccb6] rounded cursor-pointer"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL: Scribe's Deck / Companion Codex Panel (42% Width) */}
      <div className="w-full lg:w-[42%] h-full flex flex-col bg-[#0c0907] text-[#e3ded5]" id="companion-column">
        
        {/* Ancient Copper Gilded Navigation Tabs Header */}
        <div className="flex border-b border-[#2e241c] bg-[#120e0a] shrink-0" id="scribe-deck-tabs">
          <button
            onClick={() => setActiveRightTab('codex')}
            className={`flex-1 py-3.5 px-2 text-center text-xs font-sans uppercase tracking-[0.12em] font-bold transition-all border-b-2 flex items-center justify-center gap-1.5 ${
              activeRightTab === 'codex'
                ? 'border-[#8e7544] bg-[#1a1410] text-[#ecd4a2]'
                : 'border-transparent text-[#7c6543] hover:text-[#e3ded5] hover:bg-[#15100c]'
            }`}
          >
            <Music className="w-3.5 h-3.5 text-[#8e7544]" />
            MAPS & SCHEMICS
          </button>
          
          <button
            onClick={() => setActiveRightTab('glossary')}
            className={`flex-1 py-3.5 px-2 text-center text-xs font-sans uppercase tracking-[0.12em] font-bold transition-all border-b-2 flex items-center justify-center gap-1.5 ${
              activeRightTab === 'glossary'
                ? 'border-[#8e7544] bg-[#1a1410] text-[#ecd4a2]'
                : 'border-transparent text-[#7c6543] hover:text-[#e3ded5] hover:bg-[#15100c]'
            }`}
          >
            <Info className="w-3.5 h-3.5 text-[#8e7544]" />
            GLOSSARY ({selectedTerm || 'None'})
          </button>
        </div>

        {/* Companion Tab Viewport with custom vintage scrollbar */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-5 md:p-6 space-y-6 bg-[#0a0705]" id="scribe-deck-viewport">
          <AnimatePresence mode="wait">
            
            {/* TAB 1: CODES & MAPS (Flowcharts & Tables) */}
            {activeRightTab === 'codex' && (
              <motion.div
                key="codex"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-sm font-sans uppercase tracking-[0.2em] text-[#8e7544] mb-1 font-bold">CHAPTER MAPS & STRUCTURES</h3>
                  <p className="text-xs text-[#7c6543] leading-relaxed">Dynamic visualization systems and structural logs extracted for clear, high-resolution landscape analysis.</p>
                </div>

                {/* Flowcharts section */}
                {extractedFlowcharts.length > 0 ? (
                  <div className="space-y-4">
                    {extractedFlowcharts.map(({ text: chartContent, idx }) => (
                      <div key={idx} className="bg-[#120d09] border border-[#2e241c] rounded-sm p-4 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-[#8e7544]" />
                        <span className="block text-[10px] font-sans uppercase tracking-widest text-[#7c6543] mb-3 font-bold">
                          Schematic Sequence
                        </span>
                        <ImmersiveFlowchart content={chartContent} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-8 text-center text-xs text-[#7c6543] border border-dashed border-[#2e241c] rounded-sm">
                    No active geometric schematics in this chapter ledger.
                  </div>
                )}

                {/* Tables section */}
                {extractedTables.length > 0 && (
                  <div className="space-y-4">
                    <h4 className="text-xs font-sans uppercase tracking-wider text-[#8e7544] font-bold border-b border-[#2e241c] pb-1.5">
                      Extracted Archive Tables
                    </h4>
                    {extractedTables.map(({ text: tableContent, idx }) => {
                      const lines = tableContent.split('\n').filter(l => l.trim().length > 0);
                      if (lines.length === 0) return null;
                      const headers = lines[0].split('|').map(s => s.trim()).filter((s, i, a) => i > 0 && i < a.length - 1);
                      const rows = lines.slice(2).map(line => line.split('|').map(s => s.trim()).filter((s, i, a) => i > 0 && i < a.length - 1));

                      return (
                        <div className="overflow-x-auto border border-[#2e241c] rounded-sm bg-[#120d09]" key={idx}>
                          <table className="w-full text-left font-serif text-xs border-collapse">
                            <thead>
                              <tr className="bg-[#1a1410] border-b border-[#2e241c]">
                                {headers.map((h, i) => (
                                  <th key={i} className="p-2.5 uppercase tracking-wider font-sans font-bold text-[#ecd4a2] border-r border-[#2e241c] last:border-r-0">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#2e241c]/50">
                              {rows.map((row, rowIdx) => (
                                <tr key={rowIdx} className="hover:bg-[#1a1410]/50 transition-colors">
                                  {row.map((cell, cellIdx) => (
                                    <td key={cellIdx} className="p-2.5 text-[#ccc5b9] align-top border-r border-[#2e241c] last:border-r-0 leading-relaxed">
                                      {cell.replace(/\*\*|__/g, '')}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      );
                    })}
                  </div>
                )}
              </motion.div>
            )}

            {/* TAB 2: GLOSSARY LEDGER (Definition Cards) */}
            {activeRightTab === 'glossary' && (
              <motion.div
                key="glossary"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-sm font-sans uppercase tracking-[0.2em] text-[#8e7544] mb-1 font-bold">OSTRAKA GLOSSARY LEDGER</h3>
                  <p className="text-xs text-[#7c6543] leading-relaxed">Hover over or click any highlighted gold word in the parchment to retrieve instant lore files from the library databases.</p>
                </div>

                {selectedTerm ? (
                  <div className="bg-[#120d09] border-2 border-[#8e7544] p-6 rounded-sm shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[220px]">
                    
                    {/* Corner decorative scroll ornaments */}
                    <div className="absolute top-0 right-0 w-16 h-16 border-t-2 border-r-2 border-[#8e7544]/25 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-16 h-16 border-b-2 border-l-2 border-[#8e7544]/25 pointer-events-none" />

                    <div>
                      <div className="flex items-center gap-2 border-b border-[#2e241c] pb-3 mb-4">
                        <div className="bg-[#8e7544]/20 p-1.5 rounded-sm">
                          <Info className="w-5 h-5 text-[#ecd4a2]" />
                        </div>
                        <div>
                          <span className="block text-[10px] font-sans tracking-widest text-[#7c6543] uppercase font-bold">Archival Concept</span>
                          <span className="text-base font-serif font-bold text-[#ecd4a2]">{selectedTerm}</span>
                        </div>
                      </div>

                      <p className="text-sm text-[#dcd6cd] font-serif leading-relaxed italic">
                        " {LORE_GLOSSARY[selectedTerm] || "Definition not found in ancient records."} "
                      </p>
                    </div>

                    <div className="mt-6 pt-3 border-t border-[#2e241c]/40 text-[10px] font-sans tracking-wider text-[#7c6543] uppercase flex justify-between">
                      <span>Source: Codex Ostraka</span>
                      <span>Verified Historical Ledger</span>
                    </div>

                  </div>
                ) : (
                  <div className="py-12 text-center text-xs text-[#7c6543] border border-dashed border-[#2e241c] rounded-sm">
                    Hover over or select a highlighted term in the chapter text to view corresponding ledger records here.
                  </div>
                )}
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
