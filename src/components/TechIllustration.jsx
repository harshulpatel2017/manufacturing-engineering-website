import React from 'react';

export const TechIllustration = ({ type, code, cadLabel }) => {
  return (
    <div className="relative h-44 w-full bg-steel-950/90 border-b border-slate-800 flex items-center justify-center overflow-hidden engineering-grid-bg">
      <span className="absolute top-2.5 left-3 text-[10px] font-mono text-cyan-400/80 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded">
        CAD // {code}
      </span>
      <span className="absolute bottom-2 right-3 text-[10px] font-mono text-slate-500">
        TOL ±0.005 mm
      </span>

      {type === 'shaft' && (
        <svg viewBox="0 0 260 110" className="w-56 h-28 text-amber-400">
          <line x1="15" y1="55" x2="245" y2="55" stroke="#06b6d4" strokeWidth="1" strokeDasharray="6 4" opacity="0.6" />
          <rect x="40" y="38" width="35" height="34" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.5" />
          <rect x="75" y="28" width="55" height="54" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.8" />
          <rect x="130" y="36" width="45" height="38" fill="#1e293b" stroke="#06b6d4" strokeWidth="1.5" />
          <rect x="175" y="42" width="45" height="26" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.5" />
          <line x1="85" y1="28" x2="85" y2="82" stroke="#f59e0b" strokeWidth="1" opacity="0.5" />
          <line x1="120" y1="28" x2="120" y2="82" stroke="#f59e0b" strokeWidth="1" opacity="0.5" />
          <line x1="75" y1="18" x2="130" y2="18" stroke="#94a3b8" strokeWidth="1" />
          <text x="86" y="14" fill="#cbd5e1" fontSize="8" fontFamily="monospace">{cadLabel || 'Ø 42.00 h6'}</text>
        </svg>
      )}

      {type === 'manifold' && (
        <svg viewBox="0 0 240 120" className="w-52 h-28">
          <rect x="48" y="22" width="144" height="76" rx="4" fill="#0f172a" stroke="#06b6d4" strokeWidth="1.8" />
          <rect x="58" y="32" width="124" height="56" rx="2" fill="#131d2e" stroke="#475569" strokeWidth="1" strokeDasharray="4 3" />
          <circle cx="84" cy="60" r="14" fill="#070b12" stroke="#f59e0b" strokeWidth="2" />
          <circle cx="84" cy="60" r="6" fill="none" stroke="#06b6d4" strokeWidth="1.2" />
          <circle cx="126" cy="60" r="10" fill="#070b12" stroke="#f59e0b" strokeWidth="1.8" />
          <circle cx="162" cy="60" r="12" fill="#070b12" stroke="#06b6d4" strokeWidth="1.8" />
          <circle cx="66" cy="38" r="3" fill="#94a3b8" />
          <circle cx="174" cy="38" r="3" fill="#94a3b8" />
          <circle cx="66" cy="82" r="3" fill="#94a3b8" />
          <circle cx="174" cy="82" r="3" fill="#94a3b8" />
          <text x="90" y="16" fill="#cbd5e1" fontSize="8" fontFamily="monospace">{cadLabel || '5-AXIS POCKET'}</text>
        </svg>
      )}

      {type === 'flange' && (
        <svg viewBox="0 0 220 120" className="w-48 h-28">
          <circle cx="110" cy="60" r="46" fill="#131d2e" stroke="#f59e0b" strokeWidth="2" />
          <circle cx="110" cy="60" r="34" fill="none" stroke="#06b6d4" strokeWidth="1" strokeDasharray="4 3" />
          <circle cx="110" cy="60" r="20" fill="#070b12" stroke="#f59e0b" strokeWidth="1.8" />
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 110 + 34 * Math.cos(rad);
            const cy = 60 + 34 * Math.sin(rad);
            return <circle key={deg} cx={cx} cy={cy} r="4" fill="#070b12" stroke="#06b6d4" strokeWidth="1.5" />;
          })}
          <text x="160" y="28" fill="#cbd5e1" fontSize="8" fontFamily="monospace">{cadLabel || 'SS 316L'}</text>
        </svg>
      )}

      {type === 'gear' && (
        <svg viewBox="0 0 220 120" className="w-48 h-28">
          <circle cx="110" cy="60" r="40" fill="#131d2e" stroke="#f59e0b" strokeWidth="2" strokeDasharray="8 4" />
          <circle cx="110" cy="60" r="32" fill="#0f172a" stroke="#06b6d4" strokeWidth="1.5" />
          <circle cx="110" cy="60" r="14" fill="#070b12" stroke="#f59e0b" strokeWidth="2" />
          <rect x="106" y="40" width="8" height="7" fill="#070b12" stroke="#06b6d4" strokeWidth="1.2" />
          <text x="155" y="26" fill="#cbd5e1" fontSize="8" fontFamily="monospace">{cadLabel || '60 HRC'}</text>
        </svg>
      )}
    </div>
  );
};
