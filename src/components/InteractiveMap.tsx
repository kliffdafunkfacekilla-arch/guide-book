import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FACTIONS, MAP_EVENTS } from '../data/lore';
import { Faction, MapEvent } from '../types';
import { Shield, Sparkles, Flame, Eye, Landmark, Compass, Award, AlertTriangle, X, Radio, MapPin, Anchor } from 'lucide-react';

const normalizeAssetUrl = (url: string | undefined) => {
  if (!url) return '';
  return url;
};

export default function InteractiveMap() {
  const [selectedFaction, setSelectedFaction] = useState<Faction | null>(null);
  const [hoveredNode, setHoveredNode] = useState<{ type: 'faction' | 'event'; id: string; name: string; desc: string } | null>(null);
  const [activeEventFilter, setActiveEventFilter] = useState<'all' | 'critical'>('all');
  const [mapStyle, setMapStyle] = useState<'geopolitical' | 'visual' | 'cartography'>('geopolitical');

  const handleFactionClick = (faction: Faction) => {
    setSelectedFaction(faction);
  };

  const getThreatColor = (level: string) => {
    switch (level) {
      case 'Critical': return 'text-red-500 bg-red-950/40 border-red-500/50';
      case 'High': return 'text-orange-500 bg-orange-950/40 border-orange-500/50';
      case 'Medium': return 'text-amber-500 bg-amber-950/40 border-amber-500/50';
      default: return 'text-emerald-500 bg-emerald-950/40 border-emerald-500/50';
    }
  };

  const getFactionHexColor = (id: string) => {
    switch (id) {
      case 'guirillan': return '#a855f7'; // Purple
      case 'reliancean': return '#10b981'; // Emerald
      case 'hounds': return '#94a3b8'; // Slate
      case 'sylvanian': return '#22c55e'; // Green
      case 'ursinean': return '#06b6d4'; // Cyan
      case 'avian': return '#f59e0b'; // Amber
      case 'canopy': return '#84cc16'; // Lime
      case 'duskhusk': return '#eab308'; // Yellow
      case 'caladran': return '#ef4444'; // Red
      case 'sumpkin': return '#f97316'; // Orange
      case 'vaneer': return '#14b8a6'; // Teal
      case 'heartlands': return '#c084fc'; // Purple-light
      case 'riverfolk': return '#d97706'; // Dark Amber
      case 'flowervalley': return '#34d399'; // Mint
      case 'hivean': return '#8b5cf6'; // Violet
      case 'devilsisland': return '#f43f5e'; // Rose Red
      case 'coastaltheocracy': return '#3b82f6'; // Bright Blue
      case 'prismscale': return '#ec4899'; // Vibrant Pink
      case 'scute': return '#e11d48'; // Rose Red / Crimson
      case 'springghosts': return '#22d3ee'; // Iridescent Cyan
      default: return '#94a3b8';
    }
  };

  const getFactionIcon = (id: string, className = "w-6 h-6") => {
    const color = getFactionHexColor(id);
    switch (id) {
      case 'guirillan': return <Eye className={className} style={{ color }} />;
      case 'reliancean': return <Compass className={className} style={{ color }} />;
      case 'hounds': return <Sparkles className={className} style={{ color }} />;
      case 'sylvanian': return <Shield className={className} style={{ color }} />;
      case 'ursinean': return <Shield className={className} style={{ color }} />;
      case 'avian': return <Award className={className} style={{ color }} />;
      case 'canopy': return <Landmark className={className} style={{ color }} />;
      case 'duskhusk': return <Compass className={className} style={{ color }} />;
      case 'caladran': return <Flame className={className} style={{ color }} />;
      case 'sumpkin': return <Landmark className={className} style={{ color }} />;
      case 'vaneer': return <Shield className={className} style={{ color }} />;
      case 'heartlands': return <Shield className={className} style={{ color }} />;
      case 'riverfolk': return <Anchor className={className} style={{ color }} />;
      case 'flowervalley': return <Sparkles className={className} style={{ color }} />;
      case 'hivean': return <Radio className={className} style={{ color }} />;
      case 'devilsisland': return <Flame className={className} style={{ color }} />;
      case 'coastaltheocracy': return <Anchor className={className} style={{ color }} />;
      case 'prismscale': return <Eye className={className} style={{ color }} />;
      case 'scute': return <Landmark className={className} style={{ color }} />;
      case 'springghosts': return <Compass className={className} style={{ color }} />;
      default: return <Shield className={className} style={{ color }} />;
    }
  };

  return (
    <div className="relative w-full h-full min-h-[680px] bg-[#16110c] rounded-sm border border-[#5a4833]/40 overflow-hidden shadow-2xl flex flex-col md:flex-row" id="interactive-map-container">
      {/* Map Main Viewport */}
      <div className="relative flex-1 h-full min-h-[500px] md:min-h-0 bg-[#ebdcb9] overflow-hidden">
        {/* Subtle physical parchment wrinkle/grid pattern overlay */}
        <div className="absolute inset-0 bg-[#16110c]/5 pointer-events-none mix-blend-multiply opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black to-black" />

        {/* Floating Antique Controls Overlay */}
        <div className="absolute top-4 left-4 z-20 flex flex-col gap-2 max-w-xs pointer-events-auto bg-[#faf7ee] border-2 border-[#8e7544] p-4 rounded-sm shadow-xl">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-[#8e7544] animate-spin-slow" />
            <h3 className="font-serif text-[#1c1815] text-sm font-bold tracking-wide uppercase">Chronicle Map</h3>
          </div>
          <p className="text-[11px] text-[#4e4235] font-serif leading-relaxed">Select a wax-sealed regional capital node on the parchment map below to inspect local lord records and conflicts.</p>
          <div className="flex gap-1.5 mt-2">
            <button
              onClick={() => setActiveEventFilter('all')}
              className={`text-[9px] uppercase font-sans tracking-widest px-2.5 py-1 transition-colors border rounded-sm font-bold ${activeEventFilter === 'all' ? 'bg-[#8e7544] border-[#8e7544] text-white' : 'bg-transparent border-[#cda851] text-[#7c6543] hover:bg-[#eddcb9]/25'}`}
            >
              All Events
            </button>
            <button
              onClick={() => setActiveEventFilter('critical')}
              className={`text-[9px] uppercase font-sans tracking-widest px-2.5 py-1 transition-colors border rounded-sm font-bold ${activeEventFilter === 'critical' ? 'bg-[#8c3a38] border-[#8c3a38] text-white' : 'bg-transparent border-[#8c3a38]/40 text-[#8c3a38] hover:bg-red-50'}`}
            >
              Major Turmoils
            </button>
          </div>

          <div className="flex flex-col gap-1 mt-1 pt-2 border-t border-[#8e7544]/20">
            <span className="text-[9px] uppercase font-sans tracking-wider text-[#7c6543] font-bold">Cartography Style</span>
            <div className="grid grid-cols-3 gap-1">
              <button
                onClick={() => setMapStyle('geopolitical')}
                className={`text-[9px] uppercase font-sans tracking-wider py-1 px-1.5 transition-colors border rounded-sm font-bold text-center ${mapStyle === 'geopolitical' ? 'bg-[#8e7544] border-[#8e7544] text-white' : 'bg-[#faf7ee] border-[#cda851] text-[#7c6543] hover:bg-[#eddcb9]/25'}`}
              >
                Political
              </button>
              <button
                onClick={() => setMapStyle('visual')}
                className={`text-[9px] uppercase font-sans tracking-wider py-1 px-1.5 transition-colors border rounded-sm font-bold text-center ${mapStyle === 'visual' ? 'bg-[#8e7544] border-[#8e7544] text-white' : 'bg-[#faf7ee] border-[#cda851] text-[#7c6543] hover:bg-[#eddcb9]/25'}`}
              >
                Visual
              </button>
              <button
                onClick={() => setMapStyle('cartography')}
                className={`text-[9px] uppercase font-sans tracking-wider py-1 px-1.5 transition-colors border rounded-sm font-bold text-center ${mapStyle === 'cartography' ? 'bg-[#8e7544] border-[#8e7544] text-white' : 'bg-[#faf7ee] border-[#cda851] text-[#7c6543] hover:bg-[#eddcb9]/25'}`}
              >
                Vector
              </button>
            </div>
          </div>
        </div>

        {/* Responsive Cartography Canvas */}
        <svg
          className="w-full h-full text-slate-800 select-none bg-[#efe7d0]"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="xMidYMid meet"
          id="cartography-canvas"
        >
          <defs>
            <linearGradient id="abyssGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#7c5c43" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#543825" stopOpacity="0.8" />
            </linearGradient>
            <pattern id="waves" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 0 25 Q 12 20 25 25 T 50 25" fill="none" stroke="#b0a080" strokeWidth="1" opacity="0.4" />
              <path d="M 25 40 Q 37 35 50 40 T 100 40" fill="none" stroke="#b0a080" strokeWidth="1" opacity="0.25" />
            </pattern>
          </defs>

          {/* Real High-Resolution Custom Map Backgrounds Provided by the User */}
          {mapStyle === 'geopolitical' && (
            <image 
              href="/ostraka_map_geopolitical.jpeg" 
              width="1000" 
              height="1000" 
              x="0" 
              y="0" 
            />
          )}
          {mapStyle === 'visual' && (
            <image 
              href="/ostraka_map_visual.jpeg" 
              width="1000" 
              height="1000" 
              x="0" 
              y="0" 
            />
          )}

          {mapStyle === 'cartography' && (
            <>
              {/* Ocean Base with Waves */}
              <rect width="1000" height="1000" fill="#efe8d1" />
              <rect width="1000" height="1000" fill="url(#waves)" />
            </>
          )}

          {/* Antique Astrological Circles on top of map images / vectors */}
          <g opacity={mapStyle === 'cartography' ? "0.15" : "0.08"} stroke="#7c6543" strokeWidth="0.5" fill="none">
            <circle cx="500" cy="500" r="450" strokeDasharray="3,6" />
            <circle cx="500" cy="500" r="300" strokeDasharray="5,5" />
            <circle cx="500" cy="500" r="150" />
            <line x1="50" y1="500" x2="950" y2="500" strokeDasharray="4,4" />
            <line x1="500" y1="50" x2="500" y2="950" strokeDasharray="4,4" />
          </g>

          {/* GEOGRAPHY LAYERS (Hand-tinted Watercolor Continent Polygons) */}
          {mapStyle === 'cartography' && (
            <>
              {/* North-West Continent (Guirilla, Sylvania, Iron Caladran) */}
              <g opacity="0.85">
                <path
                  d="M 50,50 L 350,30 L 450,150 L 380,350 L 180,420 L 50,300 Z"
                  fill="#e6dbbc"
                  stroke="#baa37d"
                  strokeWidth="2.5"
                />
                <path
                  d="M 50,420 Q 180,430 200,550 T 150,750 T 50,600 Z"
                  fill="#e0d4b2"
                  stroke="#b59c73"
                  strokeWidth="2"
                />
              </g>

              {/* Central Mainland (Reliance, Ursinean, Heartlands, Vaneer, Sumpkin) */}
              <g opacity="0.9">
                <path
                  d="M 280,220 C 450,160 550,250 500,450 T 450,780 T 250,650 Z"
                  fill="#ded3b2"
                  stroke="#baa37d"
                  strokeWidth="2.5"
                />
              </g>

              {/* Eastern Steppes & Spires (Eastern Hounds, Empire of Avian) */}
              <g opacity="0.85">
                <path
                  d="M 550,50 Q 820,60 880,180 T 680,380 T 500,220 Z"
                  fill="#e5dabb"
                  stroke="#baa37d"
                  strokeWidth="2.5"
                />
              </g>

              {/* Canopy & Canyons (Canopy, DuskHusk, Hivean, Flower Valley, RiverFolk) */}
              <g opacity="0.88">
                <path
                  d="M 720,220 Q 980,220 950,450 T 800,750 T 550,650 Z"
                  fill="#dfd0aa"
                  stroke="#bca984"
                  strokeWidth="2"
                />
              </g>

              {/* Snail-Draught Red Stitched Trade Route */}
              <g opacity="0.85">
                <path
                  d="M 150,620 Q 280,730 450,660 T 570,770 T 750,660"
                  fill="none"
                  stroke="#a73a38"
                  strokeWidth="2.5"
                  strokeDasharray="5,7"
                />
                {/* Ink-drawn trade stops */}
                <circle cx="150" cy="620" r="4" fill="#a73a38" stroke="#fcfaf2" strokeWidth="1" />
                <circle cx="280" cy="730" r="4" fill="#a73a38" stroke="#fcfaf2" strokeWidth="1" />
                <circle cx="450" cy="660" r="4" fill="#a73a38" stroke="#fcfaf2" strokeWidth="1" />
                <circle cx="570" cy="770" r="4" fill="#a73a38" stroke="#fcfaf2" strokeWidth="1" />
                <circle cx="750" cy="660" r="4" fill="#a73a38" stroke="#fcfaf2" strokeWidth="1" />
                <text x="500" y="745" fill="#a73a38" fontSize="8" fontFamily="serif" letterSpacing="1" opacity="0.8" fontWeight="bold">SNAIL-ROUTE MARITIME HIGHWAY</text>
              </g>

              {/* The Grind Canyons Scar in Southeast */}
              <g opacity="0.75">
                <path
                  d="M 780,500 L 920,550 L 940,650 L 820,700 L 760,600 Z"
                  fill="url(#abyssGrad)"
                  stroke="#7c5c43"
                  strokeWidth="2"
                />
                <text x="815" y="625" fill="#543825" fontSize="8" fontFamily="serif" letterSpacing="2" opacity="0.9" fontWeight="bold">THE GRIND CANYONS</text>
              </g>

              {/* Southern Island - Devil's Island */}
              <g opacity="0.85">
                <path
                  d="M 200,900 Q 450,860 750,910 T 650,960 T 250,950 Z"
                  fill="#dacba2"
                  stroke="#b59e70"
                  strokeWidth="2"
                />
                <text x="410" y="945" fill="#8c3a38" fontSize="9" fontFamily="serif" letterSpacing="2" opacity="0.9" fontWeight="bold">THE GILDED LAGOON & ISLES</text>
              </g>
            </>
          )}

          {/* Geographic Ink Text Labels */}
          <g opacity="0.7" fill="#5c4e3b" fontFamily="serif" fontStyle="italic" letterSpacing="3">
            <text x="480" y="100" fontSize="11" fontWeight="bold">THE SEVERED SEA</text>
            <text x="220" y="380" fontSize="9">Ostraka Plains</text>
            <text x="820" y="340" fontSize="9">The Verdant Canopy</text>
            <text x="840" y="880" fontSize="8">Mare Tenebrosum</text>
          </g>

          {/* Elegant Compass Rose decoration in lower-left */}
          <g transform="translate(130, 810)" opacity="0.8">
            <circle cx="0" cy="0" r="40" fill="none" stroke="#8e7544" strokeWidth="1" strokeDasharray="3,3" />
            <line x1="-50" y1="0" x2="50" y2="0" stroke="#8e7544" strokeWidth="1" />
            <line x1="0" y1="-50" x2="0" y2="50" stroke="#8e7544" strokeWidth="1" />
            {/* North pointer */}
            <polygon points="0,-45 5,0 0,-3" fill="#8e7544" stroke="#5a4833" strokeWidth="0.5" />
            <polygon points="0,-45 -5,0 0,-3" fill="#cda851" stroke="#5a4833" strokeWidth="0.5" />
            <circle cx="0" cy="0" r="4" fill="#16110c" stroke="#cda851" strokeWidth="1.5" />
            <text x="-4" y="-52" fill="#8e7544" fontSize="10" fontFamily="serif" fontWeight="bold">N</text>
          </g>

          {/* INTERACTION HOTSPOTS - FACTION CAPITALS (Wax Seals) */}
          {FACTIONS.map((faction) => {
            const isSelected = selectedFaction?.id === faction.id;
            const isHovered = hoveredNode?.id === faction.id;

            return (
              <g
                key={faction.id}
                transform={`translate(${faction.coords.x}, ${faction.coords.y})`}
                className="cursor-pointer pointer-events-auto"
                onClick={() => handleFactionClick(faction)}
                onMouseEnter={() => setHoveredNode({
                  type: 'faction',
                  id: faction.id,
                  name: faction.name,
                  desc: faction.title
                })}
                onMouseLeave={() => setHoveredNode(null)}
              >
                {/* Royal Wax Seal outer ring */}
                <circle
                  cx="0"
                  cy="0"
                  r={isSelected ? 26 : 18}
                  fill="#8c3a38"
                  fillOpacity={isSelected ? "1" : "0.85"}
                  stroke="#cda851"
                  strokeWidth={isSelected ? 2 : 1}
                  className="transition-all duration-300"
                  style={{
                    filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.3))'
                  }}
                />
                
                {/* Inner crest ring */}
                <circle
                  cx="0"
                  cy="0"
                  r={isSelected ? 16 : 12}
                  fill="#732725"
                  stroke="#cda851"
                  strokeWidth="0.5"
                />

                {/* Draw dynamic capital mark inside */}
                <circle cx="0" cy="0" r="3" fill="#cda851" />

                {/* Capital Name Banner - Vintage Banner Scroll */}
                <g transform="translate(0, 24)">
                  <rect
                    x="-60"
                    y="-8"
                    width="120"
                    height="16"
                    rx="1"
                    fill="#faf7ee"
                    stroke="#8e7544"
                    strokeWidth="1"
                    style={{
                      filter: 'drop-shadow(0px 1px 2px rgba(0,0,0,0.15))'
                    }}
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fill="#1c1815"
                    fontSize="8.5"
                    fontWeight="bold"
                    fontFamily="serif"
                    letterSpacing="0.5"
                  >
                    {faction.name}
                  </text>
                </g>
              </g>
            );
          })}

          {/* INTERACTION HOTSPOTS - ANOMALOUS WORLD EVENTS */}
          {MAP_EVENTS.map((evt) => {
            if (activeEventFilter === 'critical' && evt.severity !== 'major') return null;

            const isHovered = hoveredNode?.id === evt.id;

            return (
              <g
                key={evt.id}
                transform={`translate(${evt.coords.x}, ${evt.coords.y})`}
                className="cursor-pointer pointer-events-auto"
                onMouseEnter={() => setHoveredNode({
                  type: 'event',
                  id: evt.id,
                  name: `CAMPAIGN: ${evt.title}`,
                  desc: `${evt.location} - ${evt.description}`
                })}
                onMouseLeave={() => setHoveredNode(null)}
              >
                {/* Dotted danger warning crest */}
                <circle
                  cx="0"
                  cy="0"
                  r={isHovered ? 24 : 14}
                  fill="transparent"
                  stroke="#a73a38"
                  strokeWidth="1.2"
                  strokeDasharray="2,3"
                  className="animate-[spin_12s_linear_infinite]"
                />

                {/* Antique Crimson Danger Shield */}
                <polygon
                  points="0,-8 7,4 -7,4"
                  fill="#8c3a38"
                  stroke="#cda851"
                  strokeWidth="1"
                  className="animate-pulse"
                />

                {/* Tiny exclamation mark */}
                <circle cx="0" cy="2" r="0.8" fill="#faf7ee" />
                <line x1="0" y1="-3" x2="0" y2="0" stroke="#faf7ee" strokeWidth="1" />
              </g>
            );
          })}
        </svg>

        {/* Hover Popup Tooltip Box - Antique style */}
        <AnimatePresence>
          {hoveredNode && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute pointer-events-none z-30 bottom-4 right-4 max-w-sm bg-[#faf7ee] p-4 rounded-sm border-2 border-[#8e7544] shadow-2xl flex items-start gap-3"
              id="map-hover-tooltip"
            >
              {hoveredNode.type === 'faction' ? (
                <Landmark className="w-5 h-5 text-[#8e7544] shrink-0 mt-0.5" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-[#8c3a38] shrink-0 mt-0.5" />
              )}
              <div>
                <h4 className="text-[#1c1815] font-serif text-sm font-bold tracking-wide">{hoveredNode.name}</h4>
                <p className="text-[#4e4235] text-xs mt-1 leading-relaxed font-serif">{hoveredNode.desc}</p>
                {hoveredNode.type === 'faction' && (
                  <span className="inline-block text-[9px] uppercase font-sans tracking-widest text-[#8e7544] mt-2 bg-[#8e7544]/10 px-2 py-0.5 rounded-sm border border-[#8e7544]/30 font-bold">
                    Click to Open Archive
                  </span>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Antique Ledger Codex Drawer for Faction Details */}
      <AnimatePresence>
        {selectedFaction && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
            className={`absolute md:relative top-0 right-0 h-full w-full md:w-96 bg-[#faf8f2] border-t md:border-t-0 md:border-l-2 border-[#d5ccb6] z-40 p-6 flex flex-col overflow-y-auto shadow-2xl text-[#201c18]`}
            id="faction-codex-drawer"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#ebdcb9] pb-4 mb-5">
              <div className="flex items-center gap-2.5">
                {getFactionIcon(selectedFaction.id, "w-6 h-6 text-[#8e7544]")}
                <div>
                  <h2 className="text-[#1c1815] font-serif font-bold text-lg leading-tight tracking-wide">{selectedFaction.name}</h2>
                  <span className="text-[10px] text-[#7c6543] uppercase font-sans tracking-widest font-bold">{selectedFaction.alignment}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedFaction(null)}
                className="p-1.5 rounded-sm bg-[#faf8f2] border border-[#d5ccb6] text-[#7c6543] hover:text-[#201c18] hover:bg-[#ebdcb9]/30 transition-colors"
                aria-label="Close codex"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 space-y-5">
              {/* Faction Concept Artwork */}
              <div className="w-full h-40 relative overflow-hidden rounded-sm border border-[#d5ccb6] group bg-[#f5f1e6]">
                <img
                  src={normalizeAssetUrl(selectedFaction.imgUrl)}
                  alt={selectedFaction.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#faf8f2] via-transparent to-transparent opacity-65" />
                <div className="absolute bottom-2 left-3">
                  <span className="text-[8px] text-[#faf8f2] font-sans tracking-[0.2em] uppercase font-bold bg-[#8e7544] px-2 py-0.5 rounded-sm border border-[#cda851]/40">
                    Chronicle Painting
                  </span>
                </div>
              </div>

              <div>
                <span className="text-[10px] text-[#8e7544] font-sans uppercase tracking-widest block mb-1 font-bold">Faction Motto</span>
                <p className="text-[#1c1815] font-serif italic text-sm">" {selectedFaction.title} "</p>
              </div>

              <div>
                <span className="text-[10px] text-[#7c6543] font-sans uppercase tracking-widest block mb-1 font-bold">Regional Seat of Power</span>
                <div className="flex items-center gap-1.5 text-[#2c2722] text-xs font-serif">
                  <Landmark className="w-3.5 h-3.5 text-[#8e7544]" />
                  {selectedFaction.baseOfPower}
                </div>
              </div>

              <div>
                <span className="text-[10px] text-[#7c6543] font-sans uppercase tracking-widest block mb-1 font-bold">Ruling Sovereign</span>
                <div className="flex items-center gap-1.5 text-[#2c2722] text-xs font-serif">
                  <Award className="w-3.5 h-3.5 text-[#8e7544]" />
                  {selectedFaction.leader}
                </div>
              </div>

              <div className="border-t border-[#ebdcb9] pt-4">
                <span className="text-[10px] text-[#8e7544] font-sans uppercase tracking-widest block mb-1.5 font-bold">Overview</span>
                <p className="text-[#2c2722] text-xs leading-relaxed text-justify font-serif">{selectedFaction.description}</p>
              </div>

              <div className="border-t border-[#ebdcb9]/60 pt-4">
                <span className="text-[10px] text-[#8e7544] font-sans uppercase tracking-widest block mb-1.5 font-bold">Historical Records</span>
                <p className="text-[#4e4235] text-xs leading-relaxed text-justify font-serif">{selectedFaction.history}</p>
              </div>

              {/* Active Local Conflict / Event */}
              <div className="border-t border-[#ebdcb9] pt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] text-[#8c3a38] font-sans uppercase tracking-widest flex items-center gap-1 font-bold">
                    <Compass className="w-3 h-3 animate-pulse" />
                    Active Campaign / Turmoil
                  </span>
                  <span className={`text-[9px] uppercase font-sans tracking-widest px-2 py-0.5 rounded-sm border font-bold ${getThreatColor(selectedFaction.activeEvent.dangerLevel)}`}>
                    GRAVITY: {selectedFaction.activeEvent.dangerLevel}
                  </span>
                </div>
                <div className="bg-[#f5ebd3]/40 rounded-sm p-4 border border-[#ebdcb9] shadow-inner">
                  <h4 className="text-[#1c1815] text-xs font-bold font-serif mb-1.5 tracking-wide">{selectedFaction.activeEvent.title}</h4>
                  <p className="text-[#4e4235] text-xs leading-relaxed font-serif">{selectedFaction.activeEvent.description}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#ebdcb9] pt-4 mt-6 text-center">
              <span className="text-[9px] text-[#7c6543] font-sans tracking-widest font-bold">OSTRAKA // CHRONICLE LEDGER</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
