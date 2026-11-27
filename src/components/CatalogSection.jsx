import React, { useState } from 'react';
import { Lock, Unlock, Layers, FileText, ArrowUpRight } from 'lucide-react';
import { catalogCategories, productsCatalog } from '../data/engineeringData';
import { TechIllustration } from './TechIllustration';

export const CatalogSection = ({ isUnlocked, onOpenTool, onRequestDemo }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProducts =
    selectedCategory === 'All'
      ? productsCatalog
      : productsCatalog.filter((item) => item.category === selectedCategory);

  return (
    <section id="catalog" className="py-20 scroll-mt-28 bg-steel-950 border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
              Precision Components
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white mt-2">
              Machined Parts &amp; Capabilities Catalog
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
              Explore sample OEM components manufactured across our CNC and 5-Axis VMC lines. Technical CAD packages are gated in Preview Mode.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {catalogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-steel-950 shadow-md shadow-amber-500/20'
                    : 'bg-steel-900 text-slate-300 border border-slate-800 hover:border-slate-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="blueprint-card rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-xl"
            >
              <div>
                <TechIllustration type={product.svgType} code={product.code} cadLabel={product.cadLabel} />

                <div className="p-5 space-y-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[11px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                        {product.category}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">{product.moq}</span>
                    </div>
                    <h3 className="text-lg font-display font-bold text-white leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed">{product.summary}</p>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-slate-800/80 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400 flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5 text-cyan-400" /> Material:
                      </span>
                      <span className="text-slate-200 font-medium text-right">{product.material}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400">Tolerance:</span>
                      <span className="text-amber-400 font-mono text-right">{product.tolerance}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-400">Finish:</span>
                      <span className="text-slate-200 text-right">{product.finish}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 flex items-center gap-2.5">
                <button
                  onClick={() =>
                    isUnlocked
                      ? onOpenTool('cad', product)
                      : onRequestDemo(`CAD Technical Datasheet (${product.code})`)
                  }
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-steel-950 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-semibold transition-colors"
                >
                  {isUnlocked ? (
                    <Unlock className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-amber-400" />
                  )}
                  <FileText className="w-3.5 h-3.5" /> CAD Spec
                </button>

                <button
                  onClick={() => onRequestDemo(`RFQ Inquiry for ${product.name} (${product.code})`)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500 text-amber-400 hover:text-steel-950 border border-amber-500/30 text-xs font-bold transition-all"
                >
                  Get Quote <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
