import React from 'react';
import { Project } from '../types';
import { X, ExternalLink, Github, CheckCircle2, Globe, ShieldCheck, Terminal, Maximize2 } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#EDEDED] border border-gray-300 rounded-2xl p-6 sm:p-8 shadow-2xl my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-white border border-gray-300 text-gray-600 hover:text-gray-900 hover:border-gray-400 transition-all cursor-pointer shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 pr-10">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-blue-600 uppercase tracking-widest">
              {project.category}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            <span className="text-xs font-mono text-emerald-600 font-bold">
              {project.status}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold italic text-gray-900">
            {project.title}
          </h2>

          <p className="text-gray-600 text-sm font-mono">
            {project.subtitle}
          </p>
        </div>

        {/* Live URL Banner */}
        <div className="mt-6 p-4 rounded-xl bg-white border border-gray-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-mono text-gray-800 truncate max-w-md">
            <Globe className="w-4 h-4 text-blue-600 flex-shrink-0" />
            <span className="truncate">{project.liveUrl}</span>
          </div>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase flex items-center gap-2 transition-all cursor-pointer shadow-sm"
          >
            <span>LAUNCH WEBSITE ↗</span>
          </a>
        </div>

        {/* Project Screenshot Showcase Frame */}
        {(project.imageUrl || project.screenshotUrl) && (
          <div className="mt-6 rounded-2xl overflow-hidden border border-gray-300 bg-gray-900 shadow-md">
            <div className="px-4 py-2 bg-gray-800 border-b border-gray-700/60 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
                <span className="ml-2 text-[11px] font-mono text-gray-300 truncate">{project.title} Preview</span>
              </div>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] font-mono text-blue-400 hover:text-blue-300 flex items-center gap-1"
              >
                <span>Live View</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="relative max-h-72 sm:max-h-96 overflow-hidden bg-gray-950 flex items-center justify-center">
              <img
                src={project.imageUrl || project.screenshotUrl}
                alt={`${project.title} Screenshot`}
                className="w-full h-auto object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="mt-6 space-y-6">
          
          <div>
            <h4 className="text-xs font-mono text-blue-600 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Terminal className="w-4 h-4" />
              <span>Full Description</span>
            </h4>
            <p className="text-gray-700 text-base leading-relaxed">
              {project.longDescription || project.description}
            </p>
          </div>

          {project.features && (
            <div>
              <h4 className="text-xs font-mono text-blue-600 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Features & Architecture</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-3 rounded-xl bg-white border border-gray-200/80 text-xs text-gray-800 shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <h4 className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-2">
              Technology Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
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
  );
};
