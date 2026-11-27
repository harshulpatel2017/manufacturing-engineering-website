import React, { useState } from 'react';
import { X, FileSpreadsheet, Calculator, CheckCircle2, Unlock } from 'lucide-react';

export const UnlockedToolsModal = ({ isOpen, onClose, activeTool, selectedProduct }) => {
  const [qty, setQty] = useState(500);
  const [materialFactor, setMaterialFactor] = useState(1.25);

  if (!isOpen) return null;

  const estimatedUnitCost = Math.round(420 * materialFactor * (qty >= 1000 ? 0.82 : qty >= 500 ? 0.9 : 1));
  const totalEstimate = estimatedUnitCost * qty;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="w-full max-w-xl bg-steel-900 border border-emerald-500/40 rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-5 bg-steel-850 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Unlock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-wider">
                Full Interactive Demo Unlocked
              </span>
              <h3 className="text-lg font-display font-bold text-white">
                {activeTool === 'cad'
                  ? `Technical CAD Datasheet — ${selectedProduct?.code || 'DPE-CNC-402'}`
                  : 'Batch Production & RFQ Cost Estimator'}
              </h3>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {activeTool === 'cad' && selectedProduct ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-steel-950 border border-slate-800 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Part Name:</span>
                  <span className="text-white font-semibold">{selectedProduct.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Grade / Material:</span>
                  <span className="text-cyan-400 font-mono">{selectedProduct.material}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">GD&amp;T Tolerance:</span>
                  <span className="text-amber-400 font-mono">{selectedProduct.tolerance}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Surface Roughness:</span>
                  <span className="text-white">{selectedProduct.finish}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Inspection Protocol:</span>
                  <span className="text-emerald-400">100% CMM + PMI Report</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 p-3 rounded-lg">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                Live STEP / PDF Engineering Package verified for ERP quotation attachment.
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Batch Quantity ({qty} units)
                </label>
                <input
                  type="range"
                  min="100"
                  max="2500"
                  step="50"
                  value={qty}
                  onChange={(e) => setQty(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">Alloy / Complexity Grade</label>
                <select
                  value={materialFactor}
                  onChange={(e) => setMaterialFactor(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-lg bg-steel-950 border border-slate-700 text-white text-sm"
                >
                  <option value={1}>Mild Steel / Aluminum 6061 (1.0x)</option>
                  <option value={1.25}>EN24 / Alloy Steel 4140 (1.25x)</option>
                  <option value={1.65}>SS 316L Sanitary / Duplex (1.65x)</option>
                  <option value={2.2}>Inconel / Titanium Grade 5 (2.2x)</option>
                </select>
              </div>
              <div className="p-4 rounded-xl bg-steel-950 border border-slate-800 grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-slate-400">Est. Unit Price</div>
                  <div className="text-xl font-display font-bold text-amber-400">₹ {estimatedUnitCost.toLocaleString('en-IN')}</div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Estimated Batch Total</div>
                  <div className="text-xl font-display font-bold text-emerald-400">₹ {totalEstimate.toLocaleString('en-IN')}</div>
                </div>
              </div>
            </div>
          )}

          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium"
            >
              Close Tool
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
