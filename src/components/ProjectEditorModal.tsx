import React, { useState } from 'react';
import { Project } from '../types';
import { X, Plus, Trash2, Check, Globe, Github, Sparkles } from 'lucide-react';

interface ProjectEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  onSaveProjects: (projects: Project[]) => void;
}

export const ProjectEditorModal: React.FC<ProjectEditorModalProps> = ({
  isOpen,
  onClose,
  projects,
  onSaveProjects,
}) => {
  const [activeTab, setActiveTab] = useState<'add' | 'manage'>('add');

  // Form State for new project
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<'WEBSITES' | 'CLIENT PROJECTS' | 'PERSONAL PROJECTS'>('CLIENT PROJECTS');
  const [tagsInput, setTagsInput] = useState('HTML5, CSS3, JavaScript, UI/UX');
  const [status, setStatus] = useState<'LIVE PROJECT' | 'IN DEVELOPMENT' | 'CONCEPT'>('LIVE PROJECT');
  const [imageUrl, setImageUrl] = useState('');

  if (!isOpen) return null;

  const handleAddProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !liveUrl.trim() || !description.trim()) return;

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const newProj: Project = {
      id: `project-${Date.now()}`,
      title: title.trim(),
      subtitle: subtitle.trim() || 'Modern Digital Experience',
      status,
      liveUrl: liveUrl.trim(),
      githubUrl: githubUrl.trim() || undefined,
      description: description.trim(),
      category,
      tags: tags.length > 0 ? tags : ['HTML5', 'CSS3', 'JavaScript'],
      featured: true,
      previewType: 'browser',
      imageUrl: imageUrl.trim() || undefined,
      screenshotUrl: imageUrl.trim() || undefined,
      themeColor: '#2563eb',
    };

    onSaveProjects([...projects, newProj]);

    // Reset form
    setTitle('');
    setSubtitle('');
    setLiveUrl('');
    setGithubUrl('');
    setImageUrl('');
    setDescription('');
    setTagsInput('HTML5, CSS3, JavaScript, UI/UX');
    onClose();
  };

  const handleDeleteProject = (id: string) => {
    if (confirm('Are you sure you want to remove this project?')) {
      onSaveProjects(projects.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#EDEDED] border border-gray-300 rounded-2xl p-6 sm:p-8 shadow-2xl my-8">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl bg-white border border-gray-300 text-gray-600 hover:text-gray-900 hover:border-gray-400 transition-all cursor-pointer shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-1 pr-10">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span className="text-xs font-mono text-blue-600 uppercase tracking-widest">
              NOXAPEX PORTFOLIO MANAGER
            </span>
          </div>

          <h2 className="text-2xl font-bold italic text-gray-900">
            Manage & Add Projects
          </h2>

          <p className="text-gray-600 text-xs font-light">
            Easily append Project 03, 04, 05 or edit live deployment links.
          </p>
        </div>

        {/* Modal Tabs */}
        <div className="mt-6 flex items-center gap-2 border-b border-gray-300/80 pb-3">
          <button
            onClick={() => setActiveTab('add')}
            className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider transition-all cursor-pointer ${
              activeTab === 'add'
                ? 'bg-blue-600 text-white font-bold shadow-sm'
                : 'bg-white border border-gray-300 text-gray-700 hover:text-gray-900'
            }`}
          >
            + Add New Project
          </button>
          <button
            onClick={() => setActiveTab('manage')}
            className={`px-4 py-2 rounded-xl text-xs font-mono tracking-wider transition-all cursor-pointer ${
              activeTab === 'manage'
                ? 'bg-blue-600 text-white font-bold shadow-sm'
                : 'bg-white border border-gray-300 text-gray-700 hover:text-gray-900'
            }`}
          >
            Current Projects ({projects.length})
          </button>
        </div>

        {/* Tab 1: Add New Project Form */}
        {activeTab === 'add' ? (
          <form onSubmit={handleAddProjectSubmit} className="mt-6 space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono text-gray-600 uppercase block">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Project 03 — NextGen Platform"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:border-blue-600 focus:outline-none shadow-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-gray-600 uppercase block">
                  Subtitle
                </label>
                <input
                  type="text"
                  placeholder="e.g. Custom Web Application"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:border-blue-600 focus:outline-none shadow-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono text-gray-600 uppercase block">
                  Live Website URL *
                </label>
                <input
                  type="url"
                  required
                  placeholder="https://example.vercel.app"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:border-blue-600 focus:outline-none shadow-sm"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-gray-600 uppercase block">
                  GitHub URL (Optional)
                </label>
                <input
                  type="url"
                  placeholder="https://github.com/noxapex/project"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:border-blue-600 focus:outline-none shadow-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-mono text-gray-600 uppercase block">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:border-blue-600 focus:outline-none shadow-sm"
                >
                  <option value="CLIENT PROJECTS">CLIENT PROJECTS</option>
                  <option value="WEBSITES">WEBSITES</option>
                  <option value="PERSONAL PROJECTS">PERSONAL PROJECTS</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-gray-600 uppercase block">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as any)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:border-blue-600 focus:outline-none shadow-sm"
                >
                  <option value="LIVE PROJECT">LIVE PROJECT</option>
                  <option value="IN DEVELOPMENT">IN DEVELOPMENT</option>
                  <option value="CONCEPT">CONCEPT</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-gray-600 uppercase block">
                Description *
              </label>
              <textarea
                rows={3}
                required
                placeholder="A concise description of the project and its goals..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:border-blue-600 focus:outline-none resize-none shadow-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-gray-600 uppercase block">
                Screenshot / Image URL (Optional)
              </label>
              <input
                type="url"
                placeholder="https://example.com/screenshot.png"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:border-blue-600 focus:outline-none shadow-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-mono text-gray-600 uppercase block">
                Technologies (comma-separated)
              </label>
              <input
                type="text"
                placeholder="HTML5, CSS3, JavaScript, UI/UX, Web Performance"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-900 focus:border-blue-600 focus:outline-none shadow-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-widest transition-all cursor-pointer shadow-sm"
            >
              SAVE PROJECT TO PORTFOLIO
            </button>
          </form>
        ) : (
          /* Tab 2: Manage Existing Projects */
          <div className="mt-6 space-y-3 max-h-96 overflow-y-auto pr-1">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="p-4 rounded-xl bg-white border border-gray-200/80 flex items-center justify-between gap-4 shadow-sm"
              >
                <div className="overflow-hidden">
                  <div className="flex items-center gap-2">
                    <h4 className="text-gray-900 font-bold text-sm truncate">
                      {proj.title}
                    </h4>
                    <span className="text-[10px] font-mono text-emerald-600 font-bold">
                      {proj.status}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-blue-600 truncate mt-0.5">
                    {proj.liveUrl}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-gray-50 border border-gray-200 text-blue-600 hover:text-blue-800"
                    title="Visit site"
                  >
                    <Globe className="w-4 h-4" />
                  </a>

                  {projects.length > 2 && (
                    <button
                      onClick={() => handleDeleteProject(proj.id)}
                      className="p-2 rounded-lg bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 cursor-pointer"
                      title="Delete project"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
