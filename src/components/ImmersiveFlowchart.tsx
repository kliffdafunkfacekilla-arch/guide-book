import React from 'react';
import { Shield, Sparkles, Sun, Eye, AlertTriangle, Scroll, HelpCircle, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

interface ImmersiveFlowchartProps {
  content: string;
}

const ImmersiveFlowchart: React.FC<ImmersiveFlowchartProps> = ({ content }) => {
  const normalized = content.toLowerCase();

  // 1. Genesis & Primordial Architecture
  if (normalized.includes('genesis') && normalized.includes('clockwork')) {
    return (
      <div className="my-8 p-6 md:p-8 bg-[#faf6ed] border-2 border-[#d0c5ad] rounded-sm shadow-md font-sans">
        <div className="text-center mb-6">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#8e7544] font-bold">Cosmological Architecture</span>
          <h4 className="text-lg md:text-xl font-serif text-[#2a221b] mt-1 font-bold">Genesis of Ostraka</h4>
          <div className="w-16 h-0.5 bg-[#8e7544] mx-auto mt-2 opacity-50" />
        </div>

        <div className="flex flex-col items-center gap-6">
          {/* Top Node */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="w-full max-w-md bg-[#ebdcb9]/40 border border-[#bfae8f] p-4 text-center rounded-sm shadow-sm"
          >
            <div className="text-xs uppercase tracking-wider text-[#705030] font-bold flex items-center justify-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#8e7544]" />
              The Prime Divinity
            </div>
            <p className="text-xs text-[#5c4a35] mt-1 leading-relaxed">
              Sacrificed its cosmic essence to initiate universal motion and ignite the first great cosmic gear.
            </p>
          </motion.div>

          {/* Golden connector line */}
          <div className="w-0.5 h-6 bg-gradient-to-b from-[#bfae8f] to-[#8e7544]" />

          {/* Engine Node */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="w-full max-w-lg bg-[#ebdcb9]/20 border-2 border-[#8e7544] p-5 text-center rounded-sm shadow-md relative overflow-hidden"
          >
            {/* Clockwork ambient circular glow */}
            <div className="absolute -right-6 -bottom-6 w-20 h-20 rounded-full bg-[#ebdcb9]/30 border-2 border-dashed border-[#8e7544]/20 animate-[spin_60s_linear_infinite]" />
            <div className="text-sm font-serif font-bold text-[#1c1815] uppercase tracking-wider">
              The Celestial Clockwork
            </div>
            <p className="text-xs text-[#5c4a35] mt-1 leading-relaxed">
              An intricate mechanical grid of fundamental laws stabilizing the physical and metaphysical planes.
            </p>
          </motion.div>

          {/* Split pathways */}
          <div className="w-full max-w-2xl relative">
            <div className="absolute top-0 left-1/4 right-1/4 h-0.5 bg-[#8e7544]" />
            <div className="flex justify-between">
              <div className="w-0.5 h-6 bg-[#8e7544] ml-[25%]" />
              <div className="w-0.5 h-6 bg-[#8e7544] mr-[25%]" />
            </div>
          </div>

          {/* Symmetrical Domains */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
            {/* Physical */}
            <motion.div 
              whileHover={{ y: -2 }}
              className="bg-[#faf8f2] border border-[#d0c5ad] p-4 rounded-sm shadow-sm"
            >
              <div className="text-xs font-bold text-[#8c2a2a] uppercase tracking-wider border-b border-[#ebdcb9] pb-1.5 mb-2.5">
                Physical Domains (Tangible anchors)
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-xs text-[#4e3c28]">
                <div className="bg-[#ebdcb9]/20 p-1.5 rounded-sm text-center">NEXUS</div>
                <div className="bg-[#ebdcb9]/20 p-1.5 rounded-sm text-center">MASS</div>
                <div className="bg-[#ebdcb9]/20 p-1.5 rounded-sm text-center">MOTUS</div>
                <div className="bg-[#ebdcb9]/20 p-1.5 rounded-sm text-center">FLUX</div>
                <div className="bg-[#ebdcb9]/20 p-1.5 rounded-sm text-center">VITA</div>
                <div className="bg-[#ebdcb9]/20 p-1.5 rounded-sm text-center">ORDO</div>
              </div>
            </motion.div>

            {/* Metaphysical */}
            <motion.div 
              whileHover={{ y: -2 }}
              className="bg-[#faf8f2] border border-[#d0c5ad] p-4 rounded-sm shadow-sm"
            >
              <div className="text-xs font-bold text-[#2a5c8c] uppercase tracking-wider border-b border-[#ebdcb9] pb-1.5 mb-2.5">
                Metaphysical Domains (Intangible equations)
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-xs text-[#4e3c28]">
                <div className="bg-[#ebdcb9]/20 p-1.5 rounded-sm text-center">RATIO</div>
                <div className="bg-[#ebdcb9]/20 p-1.5 rounded-sm text-center">LUX</div>
                <div className="bg-[#ebdcb9]/20 p-1.5 rounded-sm text-center">OMEN</div>
                <div className="bg-[#ebdcb9]/20 p-1.5 rounded-sm text-center">AURA</div>
                <div className="bg-[#ebdcb9]/20 p-1.5 rounded-sm text-center">LEX</div>
                <div className="bg-[#ebdcb9]/20 p-1.5 rounded-sm text-center">ANUMIS</div>
              </div>
            </motion.div>
          </div>

          {/* Convergence Arrow */}
          <div className="w-0.5 h-6 bg-[#8e7544]" />

          {/* Bottom Convergence Node */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="w-full max-w-md bg-[#ebdcb9]/50 border-2 border-[#8e7544] p-4 text-center rounded-sm shadow-md"
          >
            <div className="text-xs uppercase tracking-wider text-[#5c4228] font-bold">
              The 12 Primordial Biomes
            </div>
            <p className="text-xs text-[#4e3c28] mt-1">
              Balanced global ecosystems originally stewarded and protected by the immortal Fae elders.
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

  // 2. The Sun-God's Covenant
  if (normalized.includes('sun-god') || normalized.includes('erranith')) {
    return (
      <div className="my-8 p-6 md:p-8 bg-[#faf6ed] border-2 border-[#d0c5ad] rounded-sm shadow-md font-sans">
        <div className="text-center mb-6">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#8e7544] font-bold">Celestial Covenant</span>
          <h4 className="text-lg md:text-xl font-serif text-[#2a221b] mt-1 font-bold">The Solar Covenant</h4>
          <div className="w-16 h-0.5 bg-[#8e7544] mx-auto mt-2 opacity-50" />
        </div>

        <div className="flex flex-col items-center gap-5">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="w-full max-w-md bg-[#ebdcb9]/40 border border-[#bfae8f] p-4 text-center rounded-sm shadow-sm"
          >
            <div className="text-xs uppercase tracking-wider text-[#705030] font-bold flex items-center justify-center gap-1.5">
              <Sun className="w-4 h-4 text-amber-500 animate-[pulse_2s_infinite]" />
              Covenant of the Sun-God
            </div>
            <p className="text-xs text-[#5c4a35] mt-1">
              A local solar deity bound his actual essence to his star to provide Ostraka with permanent sunlight.
            </p>
          </motion.div>

          {/* Split pathways */}
          <div className="w-full max-w-md relative">
            <div className="absolute top-0 left-1/4 right-1/4 h-0.5 bg-[#8e7544]" />
            <div className="flex justify-between">
              <div className="w-0.5 h-6 bg-[#8e7544] ml-[25%]" />
              <div className="w-0.5 h-6 bg-[#8e7544] mr-[25%]" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-lg">
            <motion.div 
              whileHover={{ y: -2 }}
              className="bg-[#faf8f2] border-2 border-[#8e7544] p-4 rounded-sm shadow-sm text-center"
            >
              <div className="text-xs font-bold text-[#1c1815] uppercase tracking-wider mb-1">
                The Undying Sun
              </div>
              <p className="text-[11px] text-[#5c4a35] leading-relaxed">
                The active, eternal star holding the bound deity, feeding Ostraka's growth cycles.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -2 }}
              className="bg-[#faf8f2] border border-[#d0c5ad] p-4 rounded-sm shadow-sm text-center"
            >
              <div className="text-xs font-bold text-[#705030] uppercase tracking-wider mb-1 flex items-center justify-center gap-1">
                <Eye className="w-3.5 h-3.5 text-[#8e7544]" />
                Sacrificed Remains
              </div>
              <div className="text-[11px] text-[#5c4a35] text-left mt-1.5 space-y-1">
                <div>• His discarded eye became the inert planetoid <strong className="text-[#1c1815]">Erranith</strong>.</div>
                <div>• His skeletal remains formed the dwarf core <strong className="text-[#1c1815]">Cruorbus</strong>.</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  // 3. The Cycle of Hubris
  if (normalized.includes('hubris') || normalized.includes('appreciation')) {
    return (
      <div className="my-8 p-6 bg-[#faf6ed] border-2 border-[#d0c5ad] rounded-sm shadow-md font-sans">
        <div className="text-center mb-6">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#8e7544] font-bold">Historical Rift</span>
          <h4 className="text-lg md:text-xl font-serif text-[#2a221b] mt-1 font-bold">The Cycle of Hubris</h4>
          <div className="w-16 h-0.5 bg-[#8e7544] mx-auto mt-2 opacity-50" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
          <motion.div 
            whileHover={{ y: -3 }}
            className="bg-[#faf8f2] border border-[#d0c5ad] p-4 rounded-sm shadow-sm relative flex flex-col justify-between"
          >
            <div>
              <div className="text-xs font-bold text-[#8e7544] uppercase tracking-wider border-b border-[#ebdcb9] pb-1.5 mb-2">
                1. From Appreciation
              </div>
              <p className="text-xs text-[#5c4a35] leading-relaxed">
                Mankind transitioned from sharing Fae guidance to aggressive individual hoarding, locking up metallurgical secrets.
              </p>
            </div>
            <div className="text-[10px] text-[#8e7544] italic mt-3 text-right">Erosion of Trust</div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -3 }}
            className="bg-[#faf8f2] border-2 border-[#8e7544] p-4 rounded-sm shadow-md relative flex flex-col justify-between"
          >
            <div>
              <div className="text-xs font-bold text-[#705030] uppercase tracking-wider border-b border-[#ebdcb9] pb-1.5 mb-2">
                2. Brute-Force Sorcery
              </div>
              <p className="text-xs text-[#5c4a35] leading-relaxed">
                Mankind rejected natural balances, forging rapid-use, violent magics fueled by consumption of minerals and raw lifeforce.
              </p>
            </div>
            <div className="text-[10px] text-[#705030] italic mt-3 text-right">Casualty Ignored</div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -3 }}
            className="bg-[#faf8f2] border border-[#d0c5ad] p-4 rounded-sm shadow-sm relative flex flex-col justify-between"
          >
            <div>
              <div className="text-xs font-bold text-[#8c2a2a] uppercase tracking-wider border-b border-[#ebdcb9] pb-1.5 mb-2 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5 text-[#8c2a2a]" />
                3. The Great Barrier
              </div>
              <p className="text-xs text-[#5c4a35] leading-relaxed">
                Fae wove the defensive Great Ward to block human expansion. Mankind took this as an unforgivable act of war and prison.
              </p>
            </div>
            <div className="text-[10px] text-[#8c2a2a] italic mt-3 text-right">Outbreak of War</div>
          </motion.div>
        </div>
      </div>
    );
  }

  // 4. The Crag of Final Judgement
  if (normalized.includes('judgement') || normalized.includes('twelve oaths')) {
    return (
      <div className="my-8 p-6 bg-[#faf6ed] border-2 border-[#d0c5ad] rounded-sm shadow-md font-sans">
        <div className="text-center mb-5">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#8e7544] font-bold">Unification Pact</span>
          <h4 className="text-lg md:text-xl font-serif text-[#2a221b] mt-1 font-bold">Crag of Final Judgement</h4>
          <div className="w-16 h-0.5 bg-[#8e7544] mx-auto mt-2 opacity-50" />
        </div>

        <div className="flex flex-col items-center gap-5">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="w-full max-w-md bg-[#201c18] border border-[#8e7544] p-4 rounded-sm shadow-lg text-center"
          >
            <div className="text-xs uppercase tracking-wider text-[#ecd4a2] font-bold flex items-center justify-center gap-1.5">
              <Scroll className="w-3.5 h-3.5 text-[#8e7544]" />
              Kyros' Cold Ultimatum
            </div>
            <p className="text-[11px] text-[#d5ccb6] mt-1.5 leading-relaxed">
              "We die tomorrow in service of the Fae's fear, or we unite to enslave the world together. There is no other path."
            </p>
          </motion.div>

          <div className="w-0.5 h-6 bg-gradient-to-b from-[#8e7544] to-[#bfae8f]" />

          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="w-full max-w-lg bg-[#faf8f2] border-2 border-[#8e7544] p-5 rounded-sm shadow-md"
          >
            <div className="text-xs uppercase tracking-wider text-[#1c1815] font-bold border-b border-[#ebdcb9] pb-2 mb-3 text-center">
              The Twelve Oaths of Iron and Blood
            </div>
            <ul className="text-xs text-[#5c4a35] space-y-2.5">
              <li className="flex items-start gap-2">
                <span className="text-[#8e7544] shrink-0 font-bold">I.</span>
                <span>Immediate cessation of all inter-tribal and Magistar-on-Magistar warfare.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8e7544] shrink-0 font-bold">II.</span>
                <span>Complete pooling of all hoarded Fae secrets and metallurgical knowledge in a single vault.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#8e7544] shrink-0 font-bold">III.</span>
                <span>Rebranding the Fae as planetary oppressors and targeting the Great Ward for absolute annihilation.</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    );
  }

  // 5. Spires of Stasis Cycle
  if (normalized.includes('stasis') || normalized.includes('spires of stasis')) {
    return (
      <div className="my-8 p-6 md:p-8 bg-[#faf6ed] border-2 border-[#d0c5ad] rounded-sm shadow-md font-sans">
        <div className="text-center mb-6">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#8e7544] font-bold">Tyrannical Perpetuation</span>
          <h4 className="text-lg md:text-xl font-serif text-[#2a221b] mt-1 font-bold">Spires of Stasis Cycle</h4>
          <div className="w-16 h-0.5 bg-[#8e7544] mx-auto mt-2 opacity-50" />
        </div>

        <div className="flex flex-col items-center gap-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-xl">
            <motion.div 
              whileHover={{ y: -2 }}
              className="bg-[#faf8f2] border border-[#d0c5ad] p-4 rounded-sm shadow-sm relative"
            >
              <div className="text-xs font-bold text-[#2a5c8c] uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <RefreshCw className="w-3.5 h-3.5 text-[#2a5c8c] animate-spin-slow" />
                Sleeping Magistars
              </div>
              <p className="text-[11px] text-[#5c4a35] leading-relaxed">
                Eleven Magistar souls are locked in deep organic stasis chambers inside precious-metal spires across the world.
              </p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -2 }}
              className="bg-[#faf8f2] border-2 border-[#8e7544] p-4 rounded-sm shadow-sm relative"
            >
              <div className="text-xs font-bold text-[#8c2a2a] uppercase tracking-wider mb-1">
                The Waking Tyrant
              </div>
              <p className="text-[11px] text-[#5c4a35] leading-relaxed">
                One Magistar remains awake to command the empire, harvest blood sacrifice, and expand the military forces.
              </p>
            </motion.div>
          </div>

          <div className="w-full max-w-xl relative my-1">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-dashed border-t border-[#8e7544]" />
            <div className="flex justify-center relative">
              <span className="bg-[#faf6ed] px-3 text-[10px] font-bold uppercase tracking-wider text-[#8e7544]">
                Soul Transference Cycle
              </span>
            </div>
          </div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="w-full max-w-md bg-[#ebdcb9]/40 border border-[#bfae8f] p-4 text-center rounded-sm shadow-sm"
          >
            <div className="text-xs font-bold text-[#1c1815] uppercase tracking-wider">
              Specially Bred Host vessels
            </div>
            <p className="text-[11px] text-[#5c4a35] mt-1 leading-relaxed">
              When the Waking Tyrant's physical body fails, their soul is vacuumed and bound into a blank, specially engineered human host.
            </p>
          </motion.div>
        </div>
      </div>
    );
  }

  // Fallback if none matched
  return (
    <div className="my-6 overflow-x-auto bg-[#fdfaf2] border-2 border-[#d5ccb6] rounded-sm p-5 shadow-inner">
      <pre className="font-mono text-xs md:text-sm text-[#4e3c28] leading-tight select-all whitespace-pre">
        {content}
      </pre>
    </div>
  );
};

export default ImmersiveFlowchart;
