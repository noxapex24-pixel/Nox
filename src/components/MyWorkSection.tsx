import React, { useState } from 'react';
import { Project } from '../types';
import { ExternalLink, Github, Sparkles, Filter, Plus, Globe, Monitor, ShieldCheck, ChevronRight, Maximize2 } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

interface MyWorkSectionProps {
  projects: Project[];
  onOpenProjectDetail: (project: Project) => void;
  onOpenAddProject: () => void;
}

export const MyWorkSection: React.FC<MyWorkSectionProps> = ({
  projects,
  onOpenProjectDetail,
  onOpenAddProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const categories = ['ALL', 'CLIENT PROJECTS', 'WEBSITES', 'PERSONAL PROJECTS'];

  const filteredProjects = projects.filter((project) => {
    if (activeCategory === 'ALL') return true;
    return project.category === activeCategory;
  });

  return (
    <section id="work" className="relative py-24 bg-[#f0f0ee] overflow-hidden border-t border-gray-200/80">
      {/* Background glow & grid */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <ScrollReveal variant="fade-up" duration={800}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-xs font-mono uppercase tracking-widest">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                <span>LIVE PROJECTS</span>
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight">
                MY <span className="text-blue-600">WORK</span>
              </h2>

              <p className="text-blue-600 font-mono font-semibold text-lg sm:text-xl tracking-wide flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <span>Real websites. Real builds.</span>
              </p>
            </div>

            {/* Add Project Button */}
            <button
              onClick={onOpenAddProject}
              className="inline-flex items-center gap-2 px-5 py-3 bg-[#EDEDED] border border-gray-300 hover:border-blue-500 text-gray-800 hover:text-blue-600 font-bold text-xs uppercase tracking-wider transition-all self-start md:self-auto cursor-pointer rounded-xl shadow-sm"
            >
              <Plus className="w-4 h-4 text-blue-600" />
              <span>ADD NEW PROJECT</span>
            </button>
          </div>
        </ScrollReveal>

        {/* Category Filter System */}
        <ScrollReveal variant="fade-up" delay={100} duration={800}>
          <div className="mt-10 flex flex-wrap items-center gap-2 pb-4 border-b border-gray-200">
            <span className="text-gray-500 text-xs font-mono flex items-center gap-1.5 mr-2">
              <Filter className="w-3.5 h-3.5" />
              <span>FILTER:</span>
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider transition-all cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white font-bold shadow-sm'
                    : 'bg-[#EDEDED] border border-gray-300 text-gray-700 hover:text-gray-900 hover:border-gray-400'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Projects Grid: Browser-Window Style Previews */}
        <div className="mt-12 space-y-16">
          {filteredProjects.map((project, index) => (
            <ScrollReveal key={project.id} variant="card-stagger" delay={120} duration={850}>
              <div
                className={`group relative bg-[#EDEDED] rounded-2xl border border-gray-300/60 overflow-hidden shadow-sm transition-all duration-500 hover:border-blue-400 hover:shadow-md ${
                  index % 2 === 0 ? 'lg:rotate-[0.5deg]' : 'lg:-rotate-[0.5deg]'
                }`}
              >
                {/* Browser Header Bar */}
                <div className="px-4 sm:px-6 py-2.5 bg-gray-200/80 border-b border-gray-300/60 flex items-center justify-between text-xs font-mono text-gray-700">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 inline-block"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-green-400 inline-block"></span>
                    </div>
                    <span className="ml-3 font-semibold text-gray-800 hidden sm:inline uppercase tracking-wider">
                      {project.title}
                    </span>
                  </div>

                  {/* Simulated URL bar */}
                  <div className="hidden md:flex items-center gap-2 px-4 py-1 rounded-lg bg-white border border-gray-300 text-gray-600 text-[11px] max-w-xs truncate italic shadow-sm">
                    <Globe className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                    <span className="truncate text-gray-800">{project.liveUrl}</span>
                  </div>

                  {/* Status Badge */}
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                    </span>
                    <span className="text-[10px] font-bold text-blue-600 tracking-wider uppercase">
                      {project.status}
                    </span>
                  </div>
                </div>

                {/* Main Content: Split Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 lg:p-10 items-center">
                  
                  {/* Left Column: Details */}
                  <div className="lg:col-span-5 space-y-6">
                    
                    <div>
                      <span className="text-xs font-mono text-blue-600 uppercase tracking-widest block mb-1">
                        {project.subtitle || project.category}
                      </span>
                      <h3 className="text-3xl sm:text-4xl font-bold italic text-gray-900 tracking-tight group-hover:text-blue-600 transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-light">
                      {project.description}
                    </p>

                    {/* Technology Tags */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-gray-500 block uppercase tracking-widest">
                        Tech Stack
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-600 text-[10px] font-bold border border-blue-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-4 flex flex-wrap items-center gap-4">
                      {/* Primary VIEW LIVE WEBSITE ↗ button */}
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-all shadow-sm cursor-pointer"
                      >
                        <span>VIEW LIVE WEBSITE</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>

                      {/* VIEW DETAILS / CASE STUDY button */}
                      <button
                        onClick={() => onOpenProjectDetail(project)}
                        className="px-5 py-3 rounded-xl bg-white border border-gray-300 hover:bg-gray-50 text-gray-800 font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-all cursor-pointer shadow-sm"
                      >
                        <span>DETAILS</span>
                        <ChevronRight className="w-4 h-4 text-blue-600" />
                      </button>

                      {/* Optional Github button */}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 rounded-xl bg-white border border-gray-300 text-gray-700 hover:text-gray-900 transition-all shadow-sm"
                          title="View Code on GitHub"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                    </div>

                  </div>

                  {/* Right Column: Interactive Browser Preview Frame */}
                  <div className="lg:col-span-7">
                    <div className="relative rounded-2xl overflow-hidden bg-white border border-gray-300/80 group-hover:border-blue-400 transition-all shadow-sm">
                      
                      {/* Header inside preview */}
                      <div className="p-3 bg-gray-100 border-b border-gray-200 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-mono text-gray-700">
                          <Monitor className="w-4 h-4 text-blue-600" />
                          <span>LIVE DEPLOYMENT</span>
                        </div>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono text-blue-600 hover:text-blue-800 flex items-center gap-1"
                        >
                          <span>Open Tab</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>

                      {/* Visual Box with Real Screenshot */}
                      <div className="relative h-64 sm:h-80 md:h-[380px] w-full bg-gray-950 flex flex-col items-center justify-center text-center overflow-hidden group/frame cursor-pointer" onClick={() => onOpenProjectDetail(project)}>
                        
                        {/* Real Project Screenshot Image */}
                        {(project.imageUrl || project.screenshotUrl) ? (
                          <img
                            src={project.imageUrl || project.screenshotUrl}
                            alt={`${project.title} Preview`}
                            className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover/frame:scale-105"
                            referrerPolicy="no-referrer"
                          />
                        ) : (
                          <div
                            className="absolute inset-0 bg-cover bg-center opacity-40 group-hover/frame:opacity-50 transition-opacity"
                            style={{
                              backgroundImage: `url('https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600&auto=format')`,
                            }}
                          />
                        )}

                        {/* Subtle gradient vignette to keep UI elements clear */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10 opacity-70 group-hover/frame:opacity-85 transition-opacity" />

                        {/* Hover Overlay with Action Buttons */}
                        <div className="relative z-10 p-6 opacity-0 group-hover/frame:opacity-100 transition-all duration-300 transform translate-y-2 group-hover/frame:translate-y-0 flex flex-col items-center gap-3">
                          <div className="px-3.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-gray-900 text-xs font-mono font-bold shadow-md">
                            {project.title}
                          </div>

                          <div className="flex items-center gap-3">
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-all shadow-lg cursor-pointer"
                            >
                              <span>LAUNCH LIVE SITE</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenProjectDetail(project);
                              }}
                              className="px-4 py-2.5 rounded-xl bg-white/30 hover:bg-white/40 backdrop-blur-md text-white font-mono text-xs flex items-center gap-1.5 transition-all shadow-md cursor-pointer"
                            >
                              <Maximize2 className="w-3.5 h-3.5" />
                              <span>View Case</span>
                            </button>
                          </div>
                        </div>

                        {/* Bottom live indicator badge */}
                        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-white/90 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/15">
                          <span className="truncate max-w-[200px] text-left">{project.title}</span>
                          <span className="text-emerald-400 font-bold flex items-center gap-1.5 flex-shrink-0">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                            <span>Live on Vercel</span>
                          </span>
                        </div>

                      </div>

                    </div>
                  </div>

                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>
    </section>
  );
};
