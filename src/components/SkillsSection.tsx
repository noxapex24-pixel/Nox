import React, { useState } from 'react';
import { SkillCategory } from '../types';
import { Plus, Terminal } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';
import { InteractiveSkillCard } from './InteractiveSkillCard';
import { SkillIcon } from './SkillIcon';

interface SkillsSectionProps {
  categories: SkillCategory[];
  onAddSkill?: (skillName: string) => void;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({
  categories,
  onAddSkill,
}) => {
  const [newSkillInput, setNewSkillInput] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [customSkills, setCustomSkills] = useState<string[]>([]);

  const handleAddSkillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillInput.trim()) return;
    const cleanSkill = newSkillInput.trim();
    if (onAddSkill) {
      onAddSkill(cleanSkill);
    } else {
      setCustomSkills((prev) => [...prev, cleanSkill]);
    }
    setNewSkillInput('');
    setShowAddForm(false);
  };

  // Extract all initial skills + custom added skills
  const allSkills = [
    ...(categories[0]?.skills || []),
    ...customSkills.map((s) => ({ name: s, popular: true })),
  ];

  return (
    <section id="skills" className="relative py-24 bg-[#f0f0ee] overflow-hidden border-t border-gray-200/80">
      {/* Background glow & grid */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />

      {/* Ambient Floating Tech Badges (Non-obtrusive decorative background layer) */}
      <div className="absolute top-12 left-6 sm:left-16 pointer-events-none opacity-20 hidden md:block animate-float-slow">
        <div className="p-3 rounded-2xl bg-white/70 border border-gray-300 shadow-sm backdrop-blur-xs">
          <SkillIcon name="HTML5" className="w-6 h-6" />
        </div>
      </div>
      <div className="absolute bottom-20 left-10 pointer-events-none opacity-20 hidden md:block animate-float-delayed">
        <div className="p-3 rounded-2xl bg-white/70 border border-gray-300 shadow-sm backdrop-blur-xs">
          <SkillIcon name="CSS3" className="w-6 h-6" />
        </div>
      </div>
      <div className="absolute top-20 right-8 sm:right-20 pointer-events-none opacity-20 hidden md:block animate-float-slow">
        <div className="p-3 rounded-2xl bg-white/70 border border-gray-300 shadow-sm backdrop-blur-xs">
          <SkillIcon name="JavaScript" className="w-6 h-6" />
        </div>
      </div>
      <div className="absolute bottom-16 right-12 pointer-events-none opacity-20 hidden md:block animate-float-delayed">
        <div className="p-3 rounded-2xl bg-white/70 border border-gray-300 shadow-sm backdrop-blur-xs">
          <SkillIcon name="Git & GitHub" className="w-6 h-6" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <ScrollReveal variant="fade-up" duration={800}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-xs font-mono uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                <span>SKILLS & TECHNOLOGIES</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                Tech Stack & <span className="text-blue-600">Capabilities.</span>
              </h2>

              <p className="text-gray-600 text-base font-light max-w-xl">
                Core tools and modern standards utilized to craft performant web applications.
              </p>
            </div>

            {/* Quick Add Skill Toggle */}
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#EDEDED] border border-gray-300 hover:border-blue-500 text-gray-800 hover:text-blue-600 text-xs font-mono transition-all self-start md:self-auto rounded-xl cursor-pointer shadow-sm"
            >
              <Plus className="w-3.5 h-3.5 text-blue-600" />
              <span>{showAddForm ? 'Close Add Skill' : 'Add Technology'}</span>
            </button>
          </div>
        </ScrollReveal>

        {/* Quick Add Skill Input Form */}
        {showAddForm && (
          <form onSubmit={handleAddSkillSubmit} className="mt-6 p-4 bg-white rounded-2xl border border-blue-400 shadow-sm flex items-center gap-3 max-w-md">
            <input
              type="text"
              value={newSkillInput}
              onChange={(e) => setNewSkillInput(e.target.value)}
              placeholder="e.g. React, Tailwind CSS, TypeScript..."
              className="flex-1 bg-gray-50 border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:border-blue-600"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-widest cursor-pointer shadow-sm"
            >
              Add
            </button>
          </form>
        )}

        {/* Interactive Skills Grid with Tech Icons & 3D Tilt */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
          {allSkills.map((skill, index) => (
            <ScrollReveal key={index} variant="card-stagger" delay={Math.min(index * 45, 360)} duration={700}>
              <InteractiveSkillCard name={skill.name} />
            </ScrollReveal>
          ))}
        </div>

        {/* Tech Ecosystem Summary bar */}
        <ScrollReveal variant="fade-up" delay={200} duration={800}>
          <div className="mt-12 p-6 rounded-2xl bg-[#EDEDED] border border-gray-300/60 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-600">
            <div className="flex items-center gap-3">
              <Terminal className="w-4 h-4 text-blue-600" />
              <span>Fully modular skill configuration ready for expansion</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-500">Standards: W3C / ES2026 / HTML5</span>
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
              <span className="text-blue-600 font-semibold">100% Validated Code</span>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
