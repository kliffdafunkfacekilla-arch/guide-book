import React, { useState } from 'react';
import { CODEX_ENTRIES, CodexEntry } from '../data/codex';
import { Search, Leaf, Compass, FlaskConical, Award, HelpCircle, BookOpen, ChevronRight, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function CodexViewer() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'fauna' | 'flora' | 'alchemy'>('all');
  const [selectedEntry, setSelectedEntry] = useState<CodexEntry | null>(null);

  // Filters the entries based on active tab and search input
  const filteredEntries = CODEX_ENTRIES.filter((entry) => {
    const matchesCategory = activeCategory === 'all' || entry.category === activeCategory;
    const matchesSearch =
      entry.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (entry.scientificName && entry.scientificName.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (entry.commonNames && entry.commonNames.some(n => n.toLowerCase().includes(searchQuery.toLowerCase()))) ||
      entry.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category: 'fauna' | 'flora' | 'alchemy', className: string) => {
    switch (category) {
      case 'fauna':
        return <Compass className={className} />;
      case 'flora':
        return <Leaf className={className} />;
      case 'alchemy':
        return <FlaskConical className={className} />;
    }
  };

  const getCategoryLabel = (category: 'fauna' | 'flora' | 'alchemy') => {
    switch (category) {
      case 'fauna': return 'Fauna';
      case 'flora': return 'Flora';
      case 'alchemy': return 'Alchemical';
    }
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row h-full overflow-hidden bg-[#f5f1e6] border-t border-[#d5ccb6] text-[#2c2518]" id="codex-root">
      
      {/* LEFT COLUMN: Search, Filters & Cards List */}
      <div className="flex-1 md:w-3/5 flex flex-col h-full border-r border-[#d5ccb6] overflow-hidden" id="codex-left-panel">
        
        {/* Header and Search section */}
        <div className="p-4 sm:p-6 bg-[#eae4d3] border-b border-[#d5ccb6] space-y-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#2c2518] text-[#f5f1e6] rounded-sm">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] text-amber-800 font-sans uppercase tracking-[0.2em] font-bold block">[ NATURAL SCIENCES & ALCHEMY ]</span>
              <h2 className="font-serif text-2xl font-light tracking-wide text-[#2c2518]">Imperial Field Codex</h2>
            </div>
          </div>

          <p className="text-xs text-amber-900/70 max-w-xl">
            Archival records detailing the biological mechanisms, industrial harvesting, and alchemical properties of Ostraka's native wildlife and strategic flora.
          </p>

          {/* Search and Categories Toolbar */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-amber-800/50" />
              <input
                type="text"
                placeholder="Search flora, fauna, substances..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#fcfaf2] pl-9 pr-4 py-2 border border-[#d5ccb6] rounded-sm text-xs focus:outline-none focus:border-amber-700 font-sans placeholder-amber-800/40 text-[#2c2518]"
                id="codex-search"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-2.5 hover:text-amber-700"
                >
                  <X className="w-3.5 h-3.5 text-amber-800/40" />
                </button>
              )}
            </div>

            {/* Categories Buttons */}
            <div className="flex gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none" role="tablist">
              {(['all', 'fauna', 'flora', 'alchemy'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-2 rounded-sm text-[10px] font-sans font-bold uppercase tracking-wider transition-all whitespace-nowrap border ${
                    activeCategory === cat
                      ? 'bg-[#2c2518] text-[#f5f1e6] border-[#2c2518]'
                      : 'bg-[#fcfaf2]/60 hover:bg-[#fcfaf2] text-amber-900/70 border-[#d5ccb6] hover:text-amber-950'
                  }`}
                  role="tab"
                  aria-selected={activeCategory === cat}
                >
                  {cat === 'all' ? 'All Entries' : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Cards Grid list */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#fcfaf2]/50" id="codex-cards-list">
          {filteredEntries.length === 0 ? (
            <div className="h-48 flex flex-col items-center justify-center text-center p-6 border-2 border-dashed border-[#d5ccb6] rounded-sm">
              <HelpCircle className="w-8 h-8 text-amber-800/30 mb-2" />
              <p className="text-sm font-serif text-amber-900/60">No archives match your search parameters</p>
              <button 
                onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
                className="text-xs text-amber-700 underline mt-1 hover:text-amber-900"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredEntries.map((entry) => {
                const isSelected = selectedEntry?.id === entry.id;
                return (
                  <div
                    key={entry.id}
                    onClick={() => setSelectedEntry(entry)}
                    className={`group relative flex flex-col h-44 bg-[#fcfaf2] border transition-all cursor-pointer overflow-hidden p-4 rounded-sm ${
                      isSelected
                        ? 'border-amber-700 ring-1 ring-amber-700/30'
                        : 'border-[#d5ccb6] hover:border-amber-800/50 hover:shadow-sm'
                    }`}
                    id={`codex-card-${entry.id}`}
                  >
                    {/* Category Label Pin */}
                    <div className="flex items-center justify-between mb-1.5 shrink-0">
                      <div className="flex items-center gap-1.5">
                        {getCategoryIcon(entry.category, "w-3.5 h-3.5 text-amber-800")}
                        <span className="text-[9px] font-sans uppercase tracking-widest font-bold text-amber-800/80">
                          {getCategoryLabel(entry.category)}
                        </span>
                      </div>
                      {entry.scientificName && (
                        <span className="text-[9px] italic text-amber-900/40 font-serif">
                          {entry.scientificName}
                        </span>
                      )}
                    </div>

                    {/* Entry Name */}
                    <h3 className="font-serif text-base font-bold text-[#2c2518] group-hover:text-amber-900 transition-colors shrink-0 mb-1">
                      {entry.name}
                    </h3>

                    {/* Common names if available */}
                    {entry.commonNames && entry.commonNames.length > 0 && (
                      <span className="text-[10px] font-sans text-amber-900/50 tracking-wide truncate mb-1">
                        Known as: {entry.commonNames.join(', ')}
                      </span>
                    )}

                    {/* Brief description clipping */}
                    <p className="text-xs text-amber-900/70 font-sans line-clamp-3 leading-relaxed mt-1 flex-1">
                      {entry.description}
                    </p>

                    {/* Card Footer Indicator */}
                    <div className="flex items-center justify-between pt-2 border-t border-dashed border-[#d5ccb6]/40 text-[10px] text-amber-800/60 font-sans font-semibold shrink-0">
                      <span>{entry.habitat ? entry.habitat : 'Ostraka Wilderness'}</span>
                      <span className="flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                        Read Records <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: Detailed Records Sheet */}
      <div className="flex-1 md:w-2/5 h-full bg-[#fcfaf2] overflow-hidden flex flex-col" id="codex-right-panel">
        <AnimatePresence mode="wait">
          {selectedEntry ? (
            <motion.div
              key={selectedEntry.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col h-full overflow-hidden"
              id="codex-detail-sheet"
            >
              {/* Cover Banner Illustration */}
              <div className="w-full h-44 relative overflow-hidden shrink-0 border-b border-[#d5ccb6] bg-[#eae4d3]">
                {selectedEntry.imgUrl && (
                  <img
                    src={selectedEntry.imgUrl}
                    alt={selectedEntry.name}
                    className="w-full h-full object-cover select-none pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                )}
                {/* Vignette styling shadow */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
                
                {/* Close Panel Button */}
                <button
                  onClick={() => setSelectedEntry(null)}
                  className="absolute top-4 right-4 p-1.5 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors"
                  title="Close Record Panel"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Overlaid Title Tag */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-1 mb-1">
                    {getCategoryIcon(selectedEntry.category, "w-4 h-4 text-amber-400")}
                    <span className="text-[10px] uppercase font-sans tracking-widest font-bold text-amber-200">
                      {getCategoryLabel(selectedEntry.category)} Logbook
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl font-bold tracking-wide drop-shadow-md">
                    {selectedEntry.name}
                  </h2>
                </div>
              </div>

              {/* Scrollable Records Sheet */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin" id="codex-detail-content">
                
                {/* Header Metadata table */}
                <div className="bg-[#f5f1e6] border border-[#d5ccb6] p-4 rounded-sm space-y-2.5 text-xs font-serif text-amber-950">
                  {selectedEntry.scientificName && (
                    <div className="flex justify-between border-b border-[#d5ccb6]/50 pb-1.5">
                      <span className="font-sans font-bold text-amber-800/75 uppercase text-[10px]">Scientific Name</span>
                      <span className="italic font-semibold">{selectedEntry.scientificName}</span>
                    </div>
                  )}
                  {selectedEntry.commonNames && (
                    <div className="flex justify-between border-b border-[#d5ccb6]/50 pb-1.5">
                      <span className="font-sans font-bold text-amber-800/75 uppercase text-[10px]">Common Name</span>
                      <span>{selectedEntry.commonNames.join(' / ')}</span>
                    </div>
                  )}
                  {selectedEntry.habitat && (
                    <div className="flex justify-between border-b border-[#d5ccb6]/50 pb-1.5">
                      <span className="font-sans font-bold text-amber-800/75 uppercase text-[10px]">Environment</span>
                      <span>{selectedEntry.habitat}</span>
                    </div>
                  )}
                  {selectedEntry.role && (
                    <div className="flex justify-between pb-0.5">
                      <span className="font-sans font-bold text-amber-800/75 uppercase text-[10px] shrink-0 w-24">Strategic Role</span>
                      <span className="text-right leading-tight">{selectedEntry.role}</span>
                    </div>
                  )}
                </div>

                {/* Quote Block if available */}
                {selectedEntry.quote && (
                  <blockquote className="border-l-2 border-amber-700 pl-4 py-1 italic text-xs text-amber-900/80 bg-[#f5f1e6]/40 font-serif leading-relaxed">
                    {selectedEntry.quote}
                  </blockquote>
                )}

                {/* Primary Description */}
                <div className="space-y-2">
                  <h4 className="text-xs font-sans uppercase font-bold tracking-wider text-amber-800">[ OVERVIEW ]</h4>
                  <p className="text-sm font-sans text-amber-900/90 leading-relaxed">
                    {selectedEntry.description}
                  </p>
                </div>

                {/* Render All Lore Sections */}
                {selectedEntry.sections.map((section, sIdx) => (
                  <div key={sIdx} className="space-y-3 pt-4 border-t border-[#d5ccb6]/40">
                    <h4 className="font-serif text-base font-bold text-[#2c2518] tracking-wide">
                      {section.title}
                    </h4>
                    <div className="space-y-3">
                      {section.content.map((para, pIdx) => {
                        // Check if paragraph is formatted as a sub-bullet or normal text
                        const isBullet = para.trim().startsWith('•') || para.trim().startsWith('-');
                        return (
                          <p
                            key={pIdx}
                            className={`text-xs font-sans text-amber-900/95 leading-relaxed ${
                              isBullet ? 'pl-2 text-amber-950 font-medium' : ''
                            }`}
                          >
                            {para}
                          </p>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-[#eae4d3]/30" id="codex-empty-detail">
              <div className="w-16 h-16 border-2 border-dashed border-[#d5ccb6] rounded-full flex items-center justify-center text-amber-800/40 mb-4">
                <Sparkles className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="font-serif text-lg font-light text-[#2c2518] mb-1">Archival Record Sheet</h3>
              <p className="text-xs text-amber-900/60 max-w-xs leading-relaxed">
                Select any fauna, flora, or alchemical specimen in the directory to inspect its physical structure, hunting behavior, or commercial derivatives.
              </p>
            </div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
