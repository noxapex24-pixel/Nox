import React, { useState, useEffect } from 'react';
import { Sparkles, Play } from 'lucide-react';

interface IntroAnimationProps {
  onComplete?: () => void;
}

export const IntroAnimation: React.FC<IntroAnimationProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<'wave' | 'text' | 'subtext' | 'fade'>('wave');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Sequence timelines
    const t1 = setTimeout(() => setStage('text'), 600);
    const t2 = setTimeout(() => setStage('subtext'), 1400);
    const t3 = setTimeout(() => setStage('fade'), 2800);
    const t4 = setTimeout(() => {
      setIsVisible(false);
      if (onComplete) onComplete();
    }, 3400);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  if (!isVisible) return null;

  const nameLetters = "AHMED QURESHI".split("");

  return (
    <div
      className={`fixed inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center p-6 text-white transition-all duration-700 select-none ${
        stage === 'fade' ? 'opacity-0 pointer-events-none scale-105 blur-sm' : 'opacity-100'
      }`}
    >
      {/* Background radial glow */}
      <div className="absolute w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

      {/* Main intro box */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl">
        
        {/* Animated Hand Waving Icon */}
        <div className="mb-6 relative">
          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-blue-600/20 to-blue-400/30 border border-blue-500/40 flex items-center justify-center shadow-2xl glow-blue">
            <span className="text-4xl sm:text-5xl animate-hand-wave inline-block transform-gpu">
              👋
            </span>
          </div>
          <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-blue-500 animate-ping" />
        </div>

        {/* Clean Introduction */}
        <p
          className={`text-lg sm:text-2xl md:text-3xl font-medium tracking-tight text-blue-300 mb-3 transition-all duration-700 whitespace-nowrap ${
            stage !== 'wave'
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4'
          }`}
        >
          Hello, I am
        </p>

        {/* Welcome Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-white/10 text-blue-400 text-xs font-mono tracking-widest uppercase mb-4 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 animate-spin" />
          <span>PORTFOLIO INTRO</span>
        </div>

        {/* Name Animated Letter Reveal */}
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-tight sm:tracking-wider italic text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-blue-500 min-h-[1.2em] flex flex-nowrap justify-center items-center whitespace-nowrap select-none">
          {nameLetters.map((char, index) => (
            <span
              key={index}
              className={`inline-block transition-all duration-500 transform ${
                stage !== 'wave'
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-8 scale-90'
              }`}
              style={{ transitionDelay: `${index * 40}ms` }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          ))}
        </h1>

        {/* Subtitle / Role reveal */}
        <p
          className={`mt-4 text-xs sm:text-sm font-mono tracking-[0.3em] text-white/70 uppercase transition-all duration-700 ${
            stage === 'subtext' || stage === 'fade'
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4'
          }`}
        >
          FULL-STACK ARCHITECT & DIGITAL DESIGNER
        </p>

        {/* Progress bar line */}
        <div className="w-48 sm:w-64 h-1 bg-white/10 rounded-full mt-8 overflow-hidden relative">
          <div
            className={`h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full transition-all duration-[2400ms] ease-out ${
              stage !== 'wave' ? 'w-full' : 'w-0'
            }`}
          />
        </div>

        {/* Skip button */}
        <button
          onClick={() => setIsVisible(false)}
          className="mt-6 text-[11px] font-mono tracking-widest text-white/40 hover:text-white uppercase transition-colors flex items-center gap-1 cursor-pointer"
        >
          <span>SKIP INTRO</span>
          <Play className="w-3 h-3 fill-current" />
        </button>
      </div>
    </div>
  );
};
