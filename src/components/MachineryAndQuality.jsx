import React from 'react';
import { Wrench, CheckCircle2, Factory, Shield, Lock, Unlock } from 'lucide-react';
import { machineryList, qualitySteps, industryVerticals } from '../data/engineeringData';

export const MachineryAndQuality = ({ isUnlocked, onOpenTool, onRequestDemo }) => {
  return (
    <>
      {/* Machinery & Plant Infrastructure */}
      <section id="machinery" className="py-20 scroll-mt-28 bg-steel-900 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
                Shop Floor Infrastructure
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white mt-2">
                CNC, VMC &amp; Metrology Fleet
              </h2>
            </div>

            <button
              onClick={() =>
                isUnlocked
                  ? onOpenTool('calculator', null)
                  : onRequestDemo('Live Machine Capacity & Production ERP Access')
              }
              className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-steel-850 hover:bg-steel-800 border border-slate-700 text-xs font-semibold text-white transition-colors"
            >
              {isUnlocked ? (
                <Unlock className="w-4 h-4 text-emerald-400" />
              ) : (
                <Lock className="w-4 h-4 text-amber-400" />
              )}
              Open Live ERP Capacity Calculator
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {machineryList.map((m) => (
              <div
                key={m.name}
                className="p-6 rounded-2xl bg-steel-950/70 border border-slate-800 hover:border-cyan-500/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                      <Wrench className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-display font-bold text-white">{m.name}</h3>
                      <div className="text-xs text-amber-400 font-mono">{m.models}</div>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-slate-300 mb-4">{m.capacity}</p>
                <div className="flex flex-wrap gap-2">
                  {m.highlights.map((hl) => (
                    <span
                      key={hl}
                      className="inline-flex items-center gap-1.5 text-xs bg-steel-900 border border-slate-800 px-3 py-1 rounded-full text-slate-300"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      {hl}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Lab Workflow */}
      <section id="quality" className="py-20 scroll-mt-28 bg-steel-950 border-b border-slate-800/80 engineering-grid-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
              Zero-Defect Standards
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white mt-2">
              4-Stage Quality Assurance Pipeline
            </h2>
            <p className="text-sm sm:text-base text-slate-400 mt-2">
              Every manufactured lot follows strict dimensional and metallurgical verification before dispatch.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {qualitySteps.map((q) => (
              <div
                key={q.step}
                className="blueprint-card rounded-2xl p-6 relative"
              >
                <div className="text-3xl font-mono font-bold text-amber-500/25 mb-3">{q.step}</div>
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-4 h-4 text-amber-400 shrink-0" />
                  <h3 className="font-display font-bold text-white text-base">{q.title}</h3>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{q.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section id="industries" className="py-20 scroll-mt-28 bg-steel-900 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">
              Domain Expertise
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white mt-2">
              Industries We Serve
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {industryVerticals.map((ind) => (
              <div
                key={ind.name}
                className="p-5 rounded-2xl bg-steel-950/70 border border-slate-800 flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0 mt-0.5">
                  <Factory className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-sm sm:text-base">{ind.name}</h3>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{ind.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
