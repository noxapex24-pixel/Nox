import React, { useState } from 'react';
import { Code2 } from 'lucide-react';

interface NavbarProps {
  onOpenManageProjects?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenManageProjects }) => {
  const [activeLink, setActiveLink] = useState('Story');

  const LogoSVG = () => (
    <svg width="18" height="18" viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        fill="rgb(84, 84, 84)"
        d="M 160 88 L 194 34 L 216 0 L 256 0 L 256 40 L 221.5 93.5 L 200 128 L 256 128 L 256 256 L 96 256 L 96 168 L 64.246 220 L 40 256 L 0 256 L 0 216 L 34 162 L 56 128 L 0 128 L 0 0 L 160 0 Z"
      />
    </svg>
  );

  const navItems = [
    { name: 'Story', href: '#about' },
    { name: 'Products', href: '#work' },
    { name: 'Help', href: '#services' },
    { name: 'Support', href: '#contact' },
  ];

  const handleNavClick = (name: string, href: string) => {
    setActiveLink(name);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (!element) return;
    
    if (window.__lenis) {
      window.__lenis.scrollTo(element, {
        offset: -20,
        duration: 1.3,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-auto">
      <nav className="flex items-center justify-center pt-4 sm:pt-6 px-4 sm:px-8 gap-2 sm:gap-3">
        {/* Left circular logo container */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('Story', '#home');
          }}
          className="flex items-center justify-center rounded-full w-10 h-10 sm:w-11 sm:h-11 shrink-0 transition-transform hover:scale-105 cursor-pointer shadow-sm"
          style={{ backgroundColor: '#EDEDED' }}
          title="NoxApex"
        >
          <LogoSVG />
        </a>

        {/* Right pill container */}
        <div
          className="flex items-center gap-4 sm:gap-10 rounded-xl px-4 sm:px-8 py-2.5 sm:py-3 shadow-sm"
          style={{ backgroundColor: '#EDEDED' }}
        >
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.name, item.href);
              }}
              className="text-[12px] sm:text-[14px] font-medium text-gray-700 hover:text-gray-900 transition-colors duration-200 cursor-pointer"
            >
              {item.name}
            </a>
          ))}

          {onOpenManageProjects && (
            <button
              onClick={onOpenManageProjects}
              className="text-[12px] sm:text-[14px] font-medium text-blue-600 hover:text-blue-800 transition-colors duration-200 flex items-center gap-1 cursor-pointer"
              title="Open Project Editor"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Manage</span>
            </button>
          )}
        </div>
      </nav>
    </header>
  );
};

