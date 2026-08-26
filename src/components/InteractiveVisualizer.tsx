import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const normalizeAssetUrl = (url: string | undefined) => {
  if (!url) return '';
  return url;
};

interface VisualizerProps {
  type: 'nebula' | 'spires' | 'sundering' | 'forest';
  customImgUrl?: string;
  customTitle?: string;
  customSubtitle?: string;
  customHudText?: string;
}

const VISUAL_CONFIG = {
  nebula: {
    title: "Cosmological Core",
    subtitle: "The Twelve Sacred Gears // Cruorbus Orbit",
    imgUrl: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&w=1200&q=80",
    particleColor: "#f59e0b",
    glowColor: "rgba(245, 158, 11, 0.4)",
    hudText: "TELEMETRY SCAN: ACTIVE // DEEP COGNITIVE CORE"
  },
  spires: {
    title: "Sky-Sanctuary",
    subtitle: "Elevation: 4,500m // Skyroost Academy",
    imgUrl: "/Citizens_flying_in_amber_city_202608241512.jpeg",
    particleColor: "#cbd5e1",
    glowColor: "rgba(251, 191, 36, 0.4)",
    hudText: "ALTIMETER GAUGE: NORMAL // AETHER-SKIFF EN-ROUTE"
  },
  sundering: {
    title: "Tectonic Instability",
    subtitle: "Active Rift Sunder // Volcanic Core",
    imgUrl: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=1200&q=80",
    particleColor: "#ef4444",
    glowColor: "rgba(239, 68, 68, 0.5)",
    hudText: "SEISMIC WAVEFORM DETECTED // FLUX RATIO EXCEEDED"
  },
  forest: {
    title: "Bio-Canopy",
    subtitle: "Sylvan Leylines Active // Giant Flora",
    imgUrl: "/Plant-kin_shaping_tree_branch_202608241512.jpeg",
    particleColor: "#10b981",
    glowColor: "rgba(16, 185, 129, 0.4)",
    hudText: "LEYLINE CONGRUENCE: 98.2% // BIOMASS SCANNING"
  }
};

export default function InteractiveVisualizer({ 
  type,
  customImgUrl,
  customTitle,
  customSubtitle,
  customHudText
}: VisualizerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 250, y: 225, isHovering: false });
  const [time, setTime] = useState(0);

  // Smooth animation clock
  useEffect(() => {
    let frameId: number;
    const start = Date.now();
    const update = () => {
      setTime((Date.now() - start) * 0.001);
      frameId = requestAnimationFrame(update);
    };
    frameId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Track mouse relative to visualizer container
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      isHovering: true
    });
  };

  const handleMouseLeave = () => {
    setMousePos(prev => ({ ...prev, isHovering: false }));
  };

  // Dynamic responsive particles
  const [particles, setParticles] = useState<{
    id: number;
    x: number;
    y: number;
    size: number;
    speedX: number;
    speedY: number;
    phase: number;
  }[]>([]);

  useEffect(() => {
    const count = type === 'forest' ? 50 : type === 'sundering' ? 40 : 30;
    const arr = Array.from({ length: count }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1.5,
      speedX: Math.random() * 0.4 - 0.2,
      speedY: Math.random() * 0.4 - 0.2,
      phase: Math.random() * Math.PI * 2
    }));
    setParticles(arr);
  }, [type]);

  const config = {
    ...VISUAL_CONFIG[type],
    ...(customImgUrl ? { imgUrl: customImgUrl } : {}),
    ...(customTitle ? { title: customTitle } : {}),
    ...(customSubtitle ? { subtitle: customSubtitle } : {}),
    ...(customHudText ? { hudText: customHudText } : {}),
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-80 md:h-[450px] bg-[#030303] rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] transition-all duration-700 select-none group"
      id={`visualizer-${type}`}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={type}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 w-full h-full overflow-hidden"
        >
          {/* Panoramic Unsplash Artwork with Slow Ken Burns Float */}
          <motion.img
            src={normalizeAssetUrl(config.imgUrl)}
            alt={config.title}
            referrerPolicy="no-referrer"
            animate={{
              scale: [1, 1.06, 1],
              x: [0, 4, 0],
              y: [0, -4, 0]
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
          />

          {/* Deep Cinematic Atmosphere Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10 pointer-events-none z-10" />
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/30 to-black/85 pointer-events-none z-10" />

          {/* Dynamic Holographic Vector Overlay Grid */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-20 opacity-45" viewBox="0 0 500 500" preserveAspectRatio="none">
            <defs>
              <linearGradient id="scangrid" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#d4cfc4" stopOpacity="0.05" />
                <stop offset="50%" stopColor="#d4cfc4" stopOpacity="0.15" />
                <stop offset="100%" stopColor="#d4cfc4" stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {/* Tactical Grid lines */}
            <path d="M 0,100 L 500,100 M 0,200 L 500,200 M 0,300 L 500,300 M 0,400 L 500,400" fill="none" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.1" />
            <path d="M 100,0 L 100,500 M 200,0 L 200,500 M 300,0 L 300,500 M 400,0 L 400,500" fill="none" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.1" />

            {/* Central Scope Target */}
            <circle cx="250" cy="225" r="140" fill="none" stroke="#d4cfc4" strokeWidth="0.75" strokeOpacity="0.15" strokeDasharray="5,10" className="animate-[spin_120s_linear_infinite]" />
            <circle cx="250" cy="225" r="70" fill="none" stroke="#d4cfc4" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="3,6" className="animate-[spin_40s_linear_infinite_reverse]" />
            <circle cx="250" cy="225" r="4" fill="#ffffff" fillOpacity="0.3" />

            {/* Corner Bracket Borders */}
            <path d="M 20,40 L 20,20 L 40,20" fill="none" stroke="#d4cfc4" strokeWidth="1.5" strokeOpacity="0.4" />
            <path d="M 480,40 L 480,20 L 460,20" fill="none" stroke="#d4cfc4" strokeWidth="1.5" strokeOpacity="0.4" />
            <path d="M 20,460 L 20,480 L 40,480" fill="none" stroke="#d4cfc4" strokeWidth="1.5" strokeOpacity="0.4" />
            <path d="M 480,460 L 480,480 L 460,480" fill="none" stroke="#d4cfc4" strokeWidth="1.5" strokeOpacity="0.4" />
          </svg>

          {/* Interactive Scanning Sight HUD tracker */}
          {mousePos.isHovering && (
            <div
              className="absolute pointer-events-none z-30 transition-all duration-100 ease-out"
              style={{
                left: mousePos.x - 30,
                top: mousePos.y - 30,
                width: '60px',
                height: '60px'
              }}
            >
              {/* Tactical reticle rings */}
              <div className="absolute inset-0 rounded-full border border-dashed border-white/20 animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-2 rounded-full border border-double border-white/30" />
              <div className="absolute w-2 h-2 bg-white/60 rounded-full left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
            </div>
          )}

          {/* Interactive Floating Micro-Particles (Magnetic Attraction and Physics-drift) */}
          <div className="absolute inset-0 pointer-events-none z-20">
            {particles.map((p) => {
              // Physics magnetic pull: particles gravitate towards pointer on hover
              const hoverFactor = mousePos.isHovering ? 1 : 0;
              const targetX = (mousePos.x / (containerRef.current?.offsetWidth || 500)) * 100;
              const targetY = (mousePos.y / (containerRef.current?.offsetHeight || 450)) * 100;

              const dx = targetX - p.x;
              const dy = targetY - p.y;
              const dist = Math.sqrt(dx * dx + dy * dy);

              // Subtly pull particle toward pointer if it's within 30% distance
              const pullX = dist < 30 ? (dx / dist) * (30 - dist) * 0.35 * hoverFactor : 0;
              const pullY = dist < 30 ? (dy / dist) * (30 - dist) * 0.35 * hoverFactor : 0;

              // Basic drift sway over time
              const driftX = Math.sin(p.phase + time * 1.5) * 8;
              const driftY = Math.cos(p.phase + time * 1.2) * 8;

              return (
                <div
                  key={p.id}
                  className="absolute rounded-full transition-all duration-500 ease-out"
                  style={{
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    transform: `translate3d(${pullX + driftX}px, ${pullY + driftY}px, 0)`,
                    backgroundColor: config.particleColor,
                    boxShadow: `0 0 12px ${config.glowColor}`,
                    opacity: 0.2 + Math.abs(Math.sin(p.phase + time * 0.5)) * 0.75
                  }}
                />
              );
            })}
          </div>

          {/* Animated Sine-Wave Audio Waveform Overlay at the bottom */}
          <div className="absolute bottom-16 inset-x-8 h-8 pointer-events-none z-20 opacity-30 flex items-end justify-between">
            {Array.from({ length: 40 }).map((_, i) => {
              // Procedural audio height modulated by time and sine waves
              const waveHeight = 4 + Math.abs(Math.sin(i * 0.25 + time * 3) * Math.cos(i * 0.15 + time * 1.5)) * 24;
              return (
                <div
                  key={i}
                  className="w-[2px] rounded-full transition-all duration-100"
                  style={{
                    height: `${waveHeight}px`,
                    backgroundColor: config.particleColor,
                    opacity: 0.3 + (i % 3 === 0 ? 0.4 : 0)
                  }}
                />
              );
            })}
          </div>

          {/* Elegant HUD Overlay Labels */}
          <div className="absolute top-6 left-8 z-20 flex flex-col font-mono text-[10px] tracking-widest text-white/50">
            <span className="text-white text-xs tracking-[0.15em] font-sans uppercase font-bold">{config.title}</span>
            <span className="mt-1 text-white/80">{config.subtitle}</span>
          </div>

          <div className="absolute top-6 right-8 z-20 text-[10px] font-mono text-white/40 tracking-widest uppercase">
            [ COORDINATES: {(124.53 + Math.sin(time * 0.1) * 2).toFixed(4)}°N // {(35.12 + Math.cos(time * 0.08) * 1.5).toFixed(4)}°E ]
          </div>

          <div className="absolute bottom-6 left-8 z-20 flex items-center gap-2 font-mono text-[10px] text-white/40 tracking-widest uppercase">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            <span>{config.hudText}</span>
          </div>

          <div className="absolute bottom-6 right-8 z-20 text-[10px] font-mono text-white/40 tracking-widest uppercase">
            CHRONO: {new Date().getFullYear() + 600} A.W.
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
