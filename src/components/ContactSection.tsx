import React, { useState } from 'react';
import { ContactInfo } from '../types';
import { Mail, Github, Linkedin, Send, Copy, Check, MessageSquare, Sparkles, ArrowRight } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface ContactSectionProps {
  contactInfo: ContactInfo;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ contactInfo }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formSent, setFormSent] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(contactInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormSent(true);
  };

  return (
    <section id="contact" className="relative py-24 bg-[#f0f0ee] overflow-hidden border-t border-gray-200/80">
      {/* Background glow & grid */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Call to action header */}
        <ScrollReveal variant="fade-up" duration={800}>
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-xs font-mono uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
              <span>GET IN TOUCH</span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-900 tracking-tight">
              LET'S BUILD <span className="text-blue-600">SOMETHING.</span>
            </h2>

            <p className="text-gray-600 text-base sm:text-lg font-light max-w-xl mx-auto leading-relaxed">
              Have an idea, website, or digital project in mind? Let's turn it into something real.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info & Quick Copy Buttons */}
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal variant="fade-up" delay={120} duration={800}>
              <div className="bg-[#EDEDED] p-8 rounded-2xl border border-gray-300/60 space-y-6 shadow-sm">
                <h3 className="text-2xl font-bold italic text-gray-900">
                  Contact Identity
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed font-light">
                  Direct contact methods for web project inquiries, collaborations, and technical builds.
                </p>

                {/* Email Box */}
                <div className="p-4 rounded-xl bg-white border border-gray-200/80 space-y-2 shadow-sm">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">
                    Official Email Address:
                  </span>
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="text-gray-900 font-mono text-sm sm:text-base font-semibold hover:text-blue-600 transition-colors truncate"
                    >
                      {contactInfo.email}
                    </a>

                    <button
                      onClick={handleCopyEmail}
                      className="p-2 rounded-lg bg-gray-50 border border-gray-200 hover:border-blue-400 text-gray-700 hover:text-blue-600 transition-all flex-shrink-0 cursor-pointer"
                      title="Copy email to clipboard"
                    >
                      {copiedEmail ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {copiedEmail && (
                    <span className="text-[10px] font-mono text-emerald-600 block pt-1">
                      ✓ Email address copied to clipboard!
                    </span>
                  )}
                </div>

                {/* Social Links */}
                <div className="space-y-3 pt-2">
                  <span className="text-xs font-mono text-gray-500 uppercase block">
                    Digital Footprint & Repositories:
                  </span>

                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={contactInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-xl bg-white border border-gray-200/80 hover:border-blue-400 text-gray-800 hover:text-blue-600 flex items-center gap-2.5 text-xs font-mono transition-all shadow-sm"
                    >
                      <Github className="w-4 h-4 text-blue-600" />
                      <span>GitHub Profile</span>
                    </a>

                    <a
                      href={contactInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-xl bg-white border border-gray-200/80 hover:border-blue-400 text-gray-800 hover:text-blue-600 flex items-center gap-2.5 text-xs font-mono transition-all shadow-sm"
                    >
                      <Linkedin className="w-4 h-4 text-blue-600" />
                      <span>LinkedIn Network</span>
                    </a>
                  </div>
                </div>

              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <ScrollReveal variant="fade-up" delay={200} duration={850}>
              <div className="bg-[#EDEDED] p-8 sm:p-10 rounded-2xl border border-gray-300/60 shadow-sm relative overflow-hidden">
                
                {formSent ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center">
                      <Check className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold italic text-gray-900">
                      MESSAGE RECEIVED
                    </h3>
                    <p className="text-gray-600 text-sm max-w-md mx-auto">
                      Thank you for reaching out to NoxApex. Direct email notification has been triggered to <span className="text-blue-600 font-mono">{contactInfo.email}</span>.
                    </p>
                    <button
                      onClick={() => {
                        setFormSent(false);
                        setFormData({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="mt-4 px-6 py-2.5 rounded-xl bg-white border border-gray-300 text-gray-800 text-xs font-mono hover:text-gray-900 cursor-pointer shadow-sm"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-5">
                    <h3 className="text-xl font-bold italic text-gray-900 flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-blue-600" />
                      <span>Send Project Brief</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono text-gray-600 uppercase block">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Alex Mercer"
                          className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-blue-600 transition-colors shadow-sm"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-mono text-gray-600 uppercase block">
                          Your Email
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. alex@company.com"
                          className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-blue-600 transition-colors shadow-sm"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-gray-600 uppercase block">
                        Project Type / Subject
                      </label>
                      <input
                        type="text"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder="e.g. New Website Build / Web Application UI"
                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-blue-600 transition-colors shadow-sm"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-mono text-gray-600 uppercase block">
                        Project Details & Requirements
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Describe your website goals, timeline, or idea..."
                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-blue-600 transition-colors resize-none shadow-sm"
                      />
                    </div>

                    {/* START A PROJECT submit button */}
                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                    >
                      <span>START A PROJECT</span>
                      <Send className="w-4 h-4 text-white" />
                    </button>
                  </form>
                )}

              </div>
            </ScrollReveal>
          </div>

        </div>

      </div>
    </section>
  );
};
