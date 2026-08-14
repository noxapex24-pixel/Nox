import React from 'react';
import { NoxApexLogo } from './NoxApexLogo';
import { ScrollReveal } from './ScrollReveal';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (href: string) => {
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#e5e5e3] border-t border-gray-300/80 py-12 text-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            
            {/* Brand Identity Left */}
            <div className="flex items-center gap-4">
              <NoxApexLogo size="sm" />
              <div>
                <div className="font-extrabold text-lg text-gray-900 tracking-wider">
                  NOX<span className="text-blue-600">APEX</span>
                </div>
                <div className="text-[10px] font-mono tracking-widest text-gray-500 uppercase">
                  CODE. BUILD. ELEVATE.
                </div>
              </div>
            </div>

            {/* Quick Footer Links */}
            <nav className="flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-gray-600">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#home');
                }}
                className="hover:text-blue-600 transition-colors"
              >
                Home
              </a>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#about');
                }}
                className="hover:text-blue-600 transition-colors"
              >
                About
              </a>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#work');
                }}
                className="hover:text-blue-600 transition-colors"
              >
                My Work
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#contact');
                }}
                className="hover:text-blue-600 transition-colors"
              >
                Contact
              </a>
            </nav>

            {/* Copyright notice */}
            <div className="text-xs font-mono text-gray-500 text-center md:text-right">
              © {currentYear} NOXAPEX. ALL RIGHTS RESERVED.
            </div>

          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
};
