import React from 'react';
import { MessageCircle, Mail, ExternalLink, Settings } from 'lucide-react';
import { companyProfile, developerContact } from '../data/engineeringData';

export const Footer = ({ onRequestDemo }) => {
  return (
    <footer className="bg-steel-950 pt-16 pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Highlight Banner for Prospective Website / ERP Clients */}
        <div className="mb-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-steel-900 via-steel-850 to-steel-900 border border-amber-500/30 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-wider text-amber-400">
              Built for Manufacturing &amp; GIDC Businesses
            </span>
            <h3 className="text-2xl font-display font-bold text-white">
              Want a Similar Custom Website + Odoo ERP System for Your Company?
            </h3>
            <p className="text-sm text-slate-300">
              Connect with <strong>{developerContact.name}</strong> (Vadodara, Gujarat) to schedule a personalized full live demo, discuss your factory requirements, and receive transparent project pricing.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => onRequestDemo('Full Interactive Demo & Custom Manufacturing Website')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-steel-950 font-bold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Demo Inquiry
            </button>
            <button
              onClick={() => onRequestDemo('Email Walkthrough & Custom Quote')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-steel-800 hover:bg-slate-700 text-white border border-slate-600 font-semibold text-sm transition-colors"
            >
              <Mail className="w-4 h-4 text-cyan-400" /> Email Inquiry
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-slate-800/80 text-xs text-slate-400">
          <div className="flex items-center gap-2.5">
            <Settings className="w-4 h-4 text-amber-400" />
            <span>
              <strong className="text-slate-200">{companyProfile.fullBrand}</strong> — Showcase Demo Website
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span>
              Crafted by <strong className="text-white">{developerContact.name}</strong>
            </span>
            <a
              href={developerContact.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-medium"
            >
              Portfolio <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
