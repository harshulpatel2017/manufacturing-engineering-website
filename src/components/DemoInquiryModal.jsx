import React, { useState } from 'react';
import {
  X,
  Lock,
  MessageCircle,
  Mail,
  CheckCircle2,
  KeyRound,
  Copy,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { developerContact } from '../data/engineeringData';

export const DemoInquiryModal = ({ isOpen, onClose, requestedFeature, onUnlockSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    industry: 'Manufacturing & Engineering',
    channel: 'whatsapp',
    notes: '',
  });
  const [submittedChannel, setSubmittedChannel] = useState(null);
  const [copied, setCopied] = useState(false);
  const [showPasskey, setShowPasskey] = useState(false);
  const [passkey, setPasskey] = useState('');
  const [passkeyError, setPasskeyError] = useState('');

  if (!isOpen) return null;

  const buildInquiryMessage = () => {
    return [
      `Hello ${developerContact.name},`,
      ``,
      `I visited your Website Brochure Preview and would like to request Full Interactive Demo access & pricing details.`,
      ``,
      `• Industry Selected: ${formData.industry}`,
      `• Feature Requested: ${requestedFeature || 'Full Website + ERP Portal Demo'}`,
      `• Name: ${formData.name || 'N/A'}`,
      `• Company / Factory: ${formData.company || 'N/A'}`,
      `• Phone: ${formData.phone || 'N/A'}`,
      `• Email: ${formData.email || 'N/A'}`,
      formData.notes ? `• Requirements: ${formData.notes}` : null,
      ``,
      `Please share the live demo credentials/walkthrough schedule.`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const messageText = buildInquiryMessage();

    if (formData.channel === 'whatsapp') {
      const waUrl = `https://wa.me/${developerContact.whatsappDigits}?text=${encodeURIComponent(messageText)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      setSubmittedChannel('whatsapp');
    } else {
      const subject = encodeURIComponent(
        `Demo Request: ${formData.industry} Website (${formData.company || formData.name || 'New Lead'})`
      );
      const mailUrl = `mailto:${developerContact.email}?subject=${subject}&body=${encodeURIComponent(messageText)}`;
      window.location.href = mailUrl;
      setSubmittedChannel('email');
    }
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildInquiryMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  const handlePasskeySubmit = (e) => {
    e.preventDefault();
    if (passkey.trim().toUpperCase() === 'HARSHUL26') {
      setPasskeyError('');
      onUnlockSuccess();
      onClose();
    } else {
      setPasskeyError('Invalid Demo Passkey. Request a valid key via WhatsApp or Email above.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-steel-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-start justify-between p-5 sm:p-6 bg-steel-850 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded mb-1">
                Preview Mode Restriction
              </span>
              <h3 className="text-lg sm:text-xl font-display font-bold text-white">
                Request Full Live Demo &amp; Pricing
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {requestedFeature && (
            <div className="mb-5 p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
              <div className="text-sm text-slate-200">
                You are currently browsing the <strong>Visitor Preview</strong>. Submit a quick demo inquiry to unlock:{' '}
                <span className="text-amber-400 font-semibold">{requestedFeature}</span>
              </div>
            </div>
          )}

          {submittedChannel ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-display font-bold text-white">
                Inquiry Ready via {submittedChannel === 'whatsapp' ? 'WhatsApp' : 'Email'}!
              </h4>
              <p className="text-sm text-slate-300 max-w-md mx-auto">
                Your demo request for <strong>{formData.industry}</strong> has been prepared for{' '}
                <strong>{developerContact.name}</strong>. We will discuss your exact business requirements and share live walkthrough access shortly.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium border border-slate-700 transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied Inquiry Text!' : 'Copy Inquiry Text'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedChannel(null);
                    onClose();
                  }}
                  className="px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-steel-950 font-semibold text-sm transition-colors"
                >
                  Back to Website Preview
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="inq-name" className="block text-xs font-medium text-slate-300 mb-1.5">Your Full Name *</label>
                  <input
                    id="inq-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Rajesh Patel"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-steel-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label htmlFor="inq-company" className="block text-xs font-medium text-slate-300 mb-1.5">Company / Factory Name *</label>
                  <input
                    id="inq-company"
                    name="company"
                    type="text"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Apex Gears Pvt. Ltd."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-steel-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label htmlFor="inq-phone" className="block text-xs font-medium text-slate-300 mb-1.5">Phone / WhatsApp *</label>
                  <input
                    id="inq-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-steel-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label htmlFor="inq-email" className="block text-xs font-medium text-slate-300 mb-1.5">Business Email</label>
                  <input
                    id="inq-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="info@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-steel-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="inq-industry" className="block text-xs font-medium text-slate-300 mb-1.5">Select Industry</label>
                <select
                  id="inq-industry"
                  name="industry"
                  value={formData.industry}
                  onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-steel-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-500"
                >
                  <option value="Manufacturing & Engineering">Manufacturing &amp; Engineering (GIDC)</option>
                  <option value="Real Estate & Brokerage">Real Estate &amp; Brokerage</option>
                  <option value="E-Commerce & Storefront">E-Commerce &amp; Storefront</option>
                  <option value="Healthcare & Clinic">Healthcare &amp; Clinic</option>
                  <option value="Tours & Travels">Tours &amp; Travels</option>
                  <option value="Odoo ERP + Website Integration">Odoo ERP + Custom Website</option>
                </select>
              </div>

              <div>
                <label htmlFor="inq-notes" className="block text-xs font-medium text-slate-300 mb-1.5">Your Requirements (Optional)</label>
                <textarea
                  id="inq-notes"
                  name="notes"
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Tell us what modules or features you need (Product catalog, RFQ portal, Odoo sync...)"
                  className="w-full px-3.5 py-2 rounded-lg bg-steel-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Channel Selector: WhatsApp or Email */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-2">
                  Where should we send your Demo Inquiry? *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, channel: 'whatsapp' })}
                    className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                      formData.channel === 'whatsapp'
                        ? 'bg-emerald-500/15 border-emerald-500 text-white'
                        : 'bg-steel-950 border-slate-700 text-slate-400 hover:border-slate-500'
                    }`}
                  >
                    <MessageCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div>
                      <div className="text-sm font-semibold">WhatsApp Inquiry</div>
                      <div className="text-[11px] opacity-80">Instant chat with {developerContact.name}</div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, channel: 'email' })}
                    className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                      formData.channel === 'email'
                        ? 'bg-cyan-500/15 border-cyan-500 text-white'
                        : 'bg-steel-950 border-slate-700 text-slate-400 hover:border-slate-500'
                    }`}
                  >
                    <Mail className="w-5 h-5 text-cyan-400 shrink-0" />
                    <div>
                      <div className="text-sm font-semibold">Email Inquiry</div>
                      <div className="text-[11px] opacity-80">{developerContact.email}</div>
                    </div>
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPasskey(!showPasskey)}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-400 transition-colors"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  Already received a Demo Passkey?
                </button>

                <button
                  type="submit"
                  className={`w-full sm:w-auto px-6 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${
                    formData.channel === 'whatsapp'
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-steel-950'
                      : 'bg-cyan-500 hover:bg-cyan-400 text-steel-950'
                  }`}
                >
                  {formData.channel === 'whatsapp' ? (
                    <>
                      <MessageCircle className="w-4 h-4" /> Send Inquiry on WhatsApp
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4" /> Send Inquiry via Email
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* Client Passkey Unlock Input */}
          {showPasskey && !submittedChannel && (
            <form onSubmit={handlePasskeySubmit} className="mt-4 pt-4 border-t border-slate-800 flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={passkey}
                onChange={(e) => setPasskey(e.target.value)}
                placeholder="Enter passkey provided by developer..."
                className="flex-1 px-3 py-2 rounded-lg bg-steel-950 border border-slate-700 text-white text-sm focus:outline-none focus:border-amber-500"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-steel-950 font-semibold text-sm"
              >
                Unlock Full Demo
              </button>
              {passkeyError && <p className="text-xs text-rose-400 sm:col-span-2">{passkeyError}</p>}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
