import React from 'react';

interface NoxApexLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showSubtitle?: boolean;
  animated?: boolean;
  className?: string;
}

export const NoxApexLogo: React.FC<NoxApexLogoProps> = ({
  size = 'md',
  showSubtitle = false,
  animated = false,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
    hero: 'w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80',
  };

  const containerSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
    hero: 'text-3xl sm:text-4xl md:text-5xl',
  };

  return (
    <div className={`inline-flex flex-col items-center justify-center select-none ${className}`}>
      <div className={`relative flex items-center justify-center ${sizeClasses[size]}`}>
        {/* Subtle glowing halo ring for hero / large size */}
        {(size === 'lg' || size === 'hero') && (
          <div
            className={`absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-500/10 to-transparent blur-xl ${
              animated ? 'animate-pulse-glow' : ''
            }`}
          />
        )}

        {/* Outer orbital circular line matching the original NoxApex logo */}
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full drop-shadow-[0_0_15px_rgba(0,210,255,0.3)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Chrome metallic gradient */}
            <linearGradient id="chromeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="30%" stopColor="#E2E8F0" />
              <stop offset="50%" stopColor="#94A3B8" />
              <stop offset="70%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#64748B" />
            </linearGradient>

            {/* Electric Blue Cyan gradient */}
            <linearGradient id="cyanGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#00D2FF" />
              <stop offset="100%" stopColor="#0088FF" />
            </linearGradient>

            {/* Glowing Ring gradient */}
            <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255, 255, 255, 0.9)" />
              <stop offset="25%" stopColor="rgba(56, 189, 248, 0.8)" />
              <stop offset="70%" stopColor="rgba(15, 23, 42, 0.4)" />
              <stop offset="100%" stopColor="rgba(0, 136, 255, 0.6)" />
            </linearGradient>

            {/* Cyan Glow Filter */}
            <filter id="electricGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Outer Ring */}
          <circle
            cx="100"
            cy="100"
            r="94"
            stroke="url(#ringGradient)"
            strokeWidth="1.5"
            className={animated ? 'animate-slow-rotate origin-center' : ''}
            style={{ transformOrigin: '100px 100px' }}
          />

          {/* Background circular subtle shade */}
          <circle cx="100" cy="100" r="92" fill="#080a0f" fillOpacity="0.85" />

          {/* Stylized Apex Chrome 'N' / 'A' Emblem */}
          <g transform="translate(0, -2)">
            {/* Left Wing / 'N' leg */}
            <path
              d="M 62 135 L 62 60 L 88 100 L 100 80 L 76 42 L 50 135 Z"
              fill="url(#chromeGradient)"
            />

            {/* Right Wing / 'A' leg */}
            <path
              d="M 138 135 L 138 60 L 112 100 L 100 80 L 124 42 L 150 135 Z"
              fill="url(#chromeGradient)"
            />

            {/* Central Apex Peak */}
            <polygon
              points="100,52 118,80 100,105 82,80"
              fill="url(#chromeGradient)"
              opacity="0.9"
            />

            {/* Electric Blue Code Bracket Symbol < /> */}
            <g filter="url(#electricGlow)">
              {/* < bracket */}
              <path
                d="M 90 92 L 82 98 L 90 104"
                stroke="url(#cyanGradient)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              {/* / slash */}
              <path
                d="M 103 90 L 97 106"
                stroke="url(#cyanGradient)"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
              {/* > bracket */}
              <path
                d="M 110 92 L 118 98 L 110 104"
                stroke="url(#cyanGradient)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>
          </g>

          {/* Inner metallic accent arc */}
          <path
            d="M 30 100 A 70 70 0 0 1 170 100"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      </div>

      {/* Optional typography display underneath for stand-alone logo uses */}
      {showSubtitle && (
        <div className="mt-4 text-center">
          <div className={`font-syne font-extrabold tracking-[0.25em] ${containerSizes[size]}`}>
            <span className="text-white">NOX</span>
            <span className="text-cyan-400 ml-2 drop-shadow-[0_0_12px_rgba(0,210,255,0.5)]">
              APEX
            </span>
          </div>
          <div className="text-[10px] sm:text-xs font-mono tracking-[0.3em] text-slate-400 mt-1 uppercase flex items-center justify-center gap-2">
            <span className="w-4 h-[1px] bg-cyan-500/40"></span>
            <span>CODE. BUILD. ELEVATE.</span>
            <span className="w-4 h-[1px] bg-cyan-500/40"></span>
          </div>
        </div>
      )}
    </div>
  );
};
