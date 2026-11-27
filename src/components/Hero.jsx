import React from 'react';
import { ArrowRight, ShieldCheck, Lock, Unlock, MapPin, Cpu } from 'lucide-react';
import { companyProfile, plantStats } from '../data/engineeringData';

export const Hero = ({ isUnlocked, onOpenTool, onRequestDemo }) => {
  return (
    <section id="top" className="relative overflow-hidden engineering-grid-bg pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-slate-800/80">
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full bg-steel-850 border border-slate-700 text-xs text-slate-300">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span className="font-semibold text-white">{companyProfile.certification}</span>
              <span className="text-slate-500">•</span>
              <span className="inline-flex items-center gap-1 text-cyan-400">
                <MapPin className="w-3.5 h-3.5" /> {companyProfile.location}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.1]">
              Precision CNC Machining &amp;{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-cyan-400">
                Industrial Engineering
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              High-accuracy CNC turned components, 5-axis VMC milled parts, and custom hydraulic manifolds built for automotive, pharma, and energy OEMs — backed by real-time ERP lot traceability.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-steel-950 font-bold text-sm transition-all shadow-lg shadow-amber-500/20"
              >
                Explore Component Catalog <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={() =>
                  isUnlocked
                    ? onOpenTool('calculator', null)
                    : onRequestDemo('Batch RFQ Costing Calculator & Live ERP Sync')
                }
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-steel-850 hover:bg-steel-800 text-white border border-slate-700 font-semibold text-sm transition-all"
              >
                {isUnlocked ? (
                  <Unlock className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Lock className="w-4 h-4 text-amber-400" />
                )}
                Batch RFQ Cost Estimator
              </button>
            </div>
          </div>

          {/* Right Technical HUD Card */}
          <div className="lg:col-span-5">
            <div className="blueprint-card rounded-2xl p-6 shadow-2xl relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2.5">
                  <Cpu className="w-5 h-5 text-cyan-400" />
                  <span className="font-mono text-xs uppercase tracking-wider text-slate-300">
                    Plant Telemetry Spec
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  QA VERIFIED
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 py-5">
                {plantStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-3.5 rounded-xl bg-steel-950/80 border border-slate-800/80"
                  >
                    <div className="text-2xl font-display font-extrabold text-amber-400">
                      {stat.value}
                    </div>
                    <div className="text-xs font-semibold text-white mt-0.5">{stat.label}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{stat.sub}</div>
                  </div>
                ))}
              </div>

              <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-between text-xs">
                <div>
                  <div className="font-semibold text-white">Want this exact portal for your factory?</div>
                  <div className="text-slate-300">Custom built with Odoo ERP + WhatsApp alerts</div>
                </div>
                <button
                  onClick={() => onRequestDemo('Live Factory Website + Odoo ERP Integration')}
                  className="shrink-0 px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-steel-950 font-bold"
                >
                  Inquire
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
