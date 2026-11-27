import React, { useState } from 'react';
import { Settings, Lock, Unlock, Menu, X } from 'lucide-react';
import { companyProfile } from '../data/engineeringData';

export const Navbar = ({ isUnlocked, onRequestDemo }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { label: 'Part Catalog', href: '#catalog' },
    { label: 'Machinery', href: '#machinery' },
    { label: 'Quality Lab', href: '#quality' },
    { label: 'Industries', href: '#industries' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-steel-950/90 backdrop-blur-md border-b border-slate-800/80">
      {/* Top Preview Gate Notice Bar */}
      <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 py-1.5 text-center text-xs text-amber-200 flex flex-wrap items-center justify-center gap-2">
        {isUnlocked ? (
          <span className="inline-flex items-center gap-1.5 text-emerald-300 font-medium">
            <Unlock className="w-3.5 h-3.5" /> Full Interactive Client Demo Mode Active
          </span>
        ) : (
          <>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <strong>Preview Mode:</strong> Visitors can explore this showcase freely. CAD &amp; Costing portals require inquiry approval.
            </span>
            <button
              onClick={() => onRequestDemo('Full Interactive Website + Admin Portal')}
              className="underline font-semibold text-amber-400 hover:text-amber-300 ml-1"
            >
              Request Full Demo &rarr;
            </button>
          </>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-steel-950 shadow-lg shadow-amber-500/20">
            <Settings className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
          </div>
          <div>
            <div className="font-display font-bold text-white text-lg leading-tight">
              {companyProfile.brand} <span className="text-amber-400">Engg.</span>
            </div>
            <div className="text-[10px] font-mono text-slate-400 tracking-wider uppercase">
              ISO 9001:2015 Certified
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-300 hover:text-amber-400 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => onRequestDemo('Custom Website & Quotation Portal')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-steel-950 font-semibold text-sm transition-colors shadow-md shadow-amber-500/20"
          >
            {!isUnlocked && <Lock className="w-3.5 h-3.5" />}
            Request Full Demo / Quote
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-slate-300 hover:text-white"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-steel-900 border-b border-slate-800 px-4 py-4 space-y-3">
          {links.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium text-slate-200 hover:text-amber-400"
            >
              {item.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              onRequestDemo('Custom Website & Quotation Portal');
            }}
            className="w-full py-2.5 rounded-xl bg-amber-500 text-steel-950 font-semibold text-sm flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4" /> Request Full Demo / Quote
          </button>
        </div>
      )}
    </header>
  );
};
