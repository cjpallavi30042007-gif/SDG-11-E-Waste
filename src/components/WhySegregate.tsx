import React from 'react';
import { ShieldCheck, RefreshCw, HeartPulse } from 'lucide-react';

export const WhySegregate: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 relative z-10">
      <div className="bg-[#0b2413]/90 backdrop-blur-xl border border-emerald-800/60 text-white rounded-3xl p-8 sm:p-12 shadow-lg relative overflow-hidden">
        
        {/* Subtle background glow effect */}
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-lime-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950 text-emerald-300 text-xs font-semibold mb-4 border border-emerald-700/50">
            <span>SDG 11 · Sustainable Cities & Communities</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3 text-white">
            Why Source Segregation Matters
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Proper waste sorting at the point of origin transforms municipal management, reduces landfill burdens, and powers circular economies worldwide.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#07190c] border border-emerald-800/60 rounded-2xl p-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-300 flex items-center justify-center mb-4 border border-emerald-700/60">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">Divert From Landfills</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Prevents organic matter from trapped decomposition, drastically reducing greenhouse methane emissions and toxic leachate.
            </p>
          </div>

          <div className="bg-[#07190c] border border-emerald-800/60 rounded-2xl p-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-300 flex items-center justify-center mb-4 border border-emerald-700/60">
              <RefreshCw className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">Enable Circular Recycling</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Uncontaminated recyclables and e-waste components can be processed cleanly without expensive, energy-heavy secondary sorting.
            </p>
          </div>

          <div className="bg-[#07190c] border border-emerald-800/60 rounded-2xl p-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-300 flex items-center justify-center mb-4 border border-emerald-700/60">
              <HeartPulse className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="text-base font-bold text-white mb-2">Protect Sanitation Workers</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Isolating hazardous materials and sharp electronic waste safeguards municipal collection staff from toxic chemical exposure and injury.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
