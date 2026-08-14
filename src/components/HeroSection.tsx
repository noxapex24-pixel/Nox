import React from 'react';
import { ScrollReveal } from './ScrollReveal';

interface HeroSectionProps {
  onViewWorkClick: () => void;
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onViewWorkClick,
  onContactClick,
}) => {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-[#f0f0ee]">
      {/* Fullscreen autoplaying, muted, looping, playsInline background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4"
          type="video/mp4"
        />
      </video>

      {/* Foreground content wrapper */}
      <div className="relative z-10 flex flex-col min-h-screen pt-20">
        
        {/* Bottom-left aligned hero content */}
        <div className="flex-1 flex items-end pb-10 sm:pb-16 lg:pb-20 px-6 sm:px-12 md:px-20 lg:px-28">
          <ScrollReveal>
            <div className="max-w-xs backdrop-blur-sm bg-white/40 p-4 rounded-2xl border border-white/30 shadow-lg">
              
              {/* Animated Name with Waving Hand Motion */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 border border-blue-400/40 shadow-sm mb-3 whitespace-nowrap">
                <span className="animate-hand-wave text-base inline-block flex-shrink-0">👋</span>
                <span className="text-[12px] font-bold tracking-wider text-gray-900 uppercase inline-flex items-center overflow-hidden whitespace-nowrap">
                  <span className="animate-name-reveal whitespace-nowrap">
                    AHMED QURESHI
                  </span>
                </span>
              </div>

              {/* 1. Badge link */}
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  onViewWorkClick();
                }}
                className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-blue-500 hover:text-blue-600 transition-colors mb-3 group cursor-pointer"
              >
                <span>Seen on Shark Tank in India</span>
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </a>

              {/* 2. Headline */}
              <h1 className="text-[1.5rem] sm:text-[1.75rem] leading-[1.15] font-medium text-gray-900 tracking-tight mb-3">
                Simple, smart prosthetics made for people who keep fighting.
              </h1>

              {/* 3. Subtext */}
              <p className="text-[13px] text-gray-600 font-normal mb-3">
                Reclaim your movement now.
              </p>

              {/* 4. CTA anchor */}
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  onViewWorkClick();
                }}
                className="inline-flex items-center gap-2 text-[13px] font-medium text-blue-500 border border-blue-400 rounded-full px-5 py-2.5 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all duration-200 group cursor-pointer"
              >
                <span>Try a free fitting</span>
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </a>

            </div>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
};

