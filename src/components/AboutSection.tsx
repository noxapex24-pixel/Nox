import React from 'react';
import { Layers, Zap, Compass, CheckCircle2 } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const AboutSection: React.FC = () => {
  const highlights = [
    {
      icon: <Layers className="w-5 h-5 text-blue-600" />,
      title: 'Thoughtful Architecture',
      description: 'Clean, structured code bases built for durability, scalability, and seamless future updates.',
    },
    {
      icon: <Zap className="w-5 h-5 text-blue-600" />,
      title: 'Precision Execution',
      description: 'Bridging high-end aesthetic design with optimized speed, smooth animations, and touch fluidity.',
    },
    {
      icon: <Compass className="w-5 h-5 text-blue-600" />,
      title: 'User-Centric Vision',
      description: 'Every interface element serves a purposeful functional outcome for real human interaction.',
    },
  ];

  return (
    <section id="about" className="relative py-24 bg-[#f0f0ee] overflow-hidden border-t border-gray-200/80">
      {/* Background glow & grid */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal variant="fade-up" duration={800}>
          <div className="max-w-3xl">
            {/* Section Subtitle */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-xs font-mono uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
              <span>ABOUT NOXAPEX</span>
            </div>

            {/* Heading */}
            <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
              Built for the <span className="text-blue-600">next level.</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Brand Statement */}
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal variant="fade-up" delay={150} duration={850}>
              <div className="bg-[#EDEDED] p-8 sm:p-10 rounded-2xl border border-gray-300/60 space-y-6 shadow-sm">
                <p className="text-gray-800 text-lg sm:text-xl leading-relaxed font-normal">
                  NoxApex is a digital identity focused on turning ideas into modern, functional, and memorable digital experiences.
                </p>

                <blockquote className="border-l-2 border-blue-600 pl-6 py-2 text-gray-900 font-bold italic text-xl sm:text-2xl leading-snug">
                  "I don't just write code. I turn concepts into experiences people can actually use."
                </blockquote>

                <p className="text-gray-600 text-base leading-relaxed font-light">
                  Driven by modern web standards and visual precision, NoxApex combines clean front-end architecture with refined micro-interactions to build web applications and digital interfaces that feel premium, reliable, and effortless to navigate.
                </p>

                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700 font-mono">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span>Modern Tech Stack</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span>Responsive Web Layouts</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span>Frictionless User Experience</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span>High-Performance Builds</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Key Philosophy Cards */}
          <div className="lg:col-span-5 space-y-4">
            {highlights.map((item, idx) => (
              <ScrollReveal key={idx} variant="card-stagger" delay={200 + idx * 100} duration={750}>
                <div
                  className="bg-[#EDEDED] p-6 rounded-2xl border border-gray-300/60 hover:bg-white transition-all shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-100 text-blue-600">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-gray-900 font-bold text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-gray-600 text-sm leading-relaxed font-light">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
