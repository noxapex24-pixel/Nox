import React, { useState } from 'react';
import { Project } from '../types';
import { ExternalLink, Check, Sparkles, Layers, ShieldCheck, Terminal, ArrowRight } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface FeaturedSectionProps {
  projects: Project[];
}

export const FeaturedSection: React.FC<FeaturedSectionProps> = ({ projects }) => {
  const featuredList = projects.filter((p) => p.featured);
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    featuredList[0]?.id || projects[0]?.id || ''
  );

  const currentProject = projects.find((p) => p.id === selectedProjectId) || projects[0];

  if (!currentProject) return null;

  return (
    <section id="featured" className="relative py-24 bg-[#f0f0ee] overflow-hidden border-t border-gray-200/80">
      {/* Background glow & grid */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <ScrollReveal variant="fade-up" duration={800}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-xs font-mono uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                <span>FEATURED PROJECTS</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                Case Studies & <span className="text-blue-600">Architecture.</span>
              </h2>

              <p className="text-gray-600 text-base font-light max-w-xl">
                In-depth technical breakdown of built digital solutions and live platforms.
              </p>
            </div>

            {/* Project Selector Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {projects.map((proj) => (
                <button
                  key={proj.id}
                  onClick={() => setSelectedProjectId(proj.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider transition-all cursor-pointer ${
                    selectedProjectId === proj.id
                      ? 'bg-blue-600 text-white font-bold shadow-sm'
                      : 'bg-[#EDEDED] border border-gray-300 text-gray-700 hover:text-gray-900 hover:border-gray-400'
                  }`}
                >
                  {proj.title}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Project Case Study Card */}
        <ScrollReveal variant="fade-up" delay={150} duration={850}>
          <div className="mt-12 bg-[#EDEDED] rounded-2xl border border-gray-300/60 p-6 sm:p-10 space-y-8 shadow-sm">
            
            {/* Top Title Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-300/60">
              <div>
                <span className="text-xs font-mono text-blue-600 uppercase tracking-widest block mb-1">
                  {currentProject.subtitle || currentProject.category}
                </span>
                <h3 className="text-3xl font-bold italic text-gray-900">
                  {currentProject.title}
                </h3>
              </div>

              <a
                href={currentProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-widest transition-all self-start md:self-auto cursor-pointer shadow-sm"
              >
                <span>VISIT LIVE SITE</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Visual Screenshot Banner if available */}
            {(currentProject.imageUrl || currentProject.screenshotUrl) && (
              <div className="rounded-2xl overflow-hidden border border-gray-300 bg-gray-900 shadow-sm">
                <div className="px-4 py-2 bg-gray-800 border-b border-gray-700/60 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
                    <span className="ml-2 text-[11px] font-mono text-gray-300 truncate">Active Deployment: {currentProject.liveUrl}</span>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-400 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    Verified Live
                  </span>
                </div>
                <div className="relative max-h-64 sm:max-h-80 overflow-hidden bg-gray-950">
                  <img
                    src={currentProject.imageUrl || currentProject.screenshotUrl}
                    alt={`${currentProject.title} Case Preview`}
                    className="w-full h-auto object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            )}

            {/* Grid Content: Overview vs Solution & Key Features */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left 6 cols: Project Overview & Challenge */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h4 className="text-sm font-mono text-blue-600 uppercase tracking-wider flex items-center gap-2 mb-2">
                    <Terminal className="w-4 h-4" />
                    <span>PROJECT OVERVIEW</span>
                  </h4>
                  <p className="text-gray-700 text-base leading-relaxed font-light">
                    {currentProject.longDescription || currentProject.description}
                  </p>
                </div>

                {currentProject.challenge && (
                  <div className="p-5 rounded-xl bg-white border border-gray-200/80 shadow-sm">
                    <h5 className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-2">
                      Core Challenge
                    </h5>
                    <p className="text-gray-800 text-sm leading-relaxed">
                      {currentProject.challenge}
                    </p>
                  </div>
                )}

                {currentProject.solution && (
                  <div className="p-5 rounded-xl bg-blue-50 border border-blue-200/80">
                    <h5 className="text-xs font-mono text-blue-600 uppercase tracking-wider mb-2">
                      Technical Solution
                    </h5>
                    <p className="text-gray-900 text-sm leading-relaxed">
                      {currentProject.solution}
                    </p>
                  </div>
                )}
              </div>

              {/* Right 6 cols: Key Features List */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h4 className="text-sm font-mono text-blue-600 uppercase tracking-wider flex items-center gap-2 mb-4">
                    <ShieldCheck className="w-4 h-4" />
                    <span>KEY IMPLEMENTATION HIGHLIGHTS</span>
                  </h4>

                  <div className="space-y-3">
                    {currentProject.features ? (
                      currentProject.features.map((feat, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-gray-200/80 shadow-sm"
                        >
                          <div className="p-1 rounded bg-blue-50 text-blue-600 mt-0.5">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-gray-800 text-sm font-normal">
                            {feat}
                          </span>
                        </div>
                      ))
                    ) : (
                      <div className="text-gray-500 text-sm italic">
                        Standard responsive architecture and custom visual layout.
                      </div>
                    )}
                  </div>
                </div>

                {/* Technologies list */}
                <div className="pt-4 border-t border-gray-200">
                  <span className="text-xs font-mono text-gray-500 block uppercase mb-3">
                    Confirmed Stack Tags
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {currentProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-lg bg-blue-50 border border-blue-200 text-blue-600 text-xs font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>

            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
