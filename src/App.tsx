import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { SkillsSection } from './components/SkillsSection';
import { MyWorkSection } from './components/MyWorkSection';
import { FeaturedSection } from './components/FeaturedSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ProjectEditorModal } from './components/ProjectEditorModal';
import { BackgroundParticles } from './components/BackgroundParticles';
import { TechBackground3D } from './components/TechBackground3D';
import { ScrollProgress } from './components/ScrollProgress';
import { ScrollToTop } from './components/ScrollToTop';
import { IntroAnimation } from './components/IntroAnimation';
import { SmoothScroll } from './components/SmoothScroll';

import {
  INITIAL_PROJECTS,
  INITIAL_SERVICES,
  INITIAL_SKILLS,
  INITIAL_CONTACT_INFO,
} from './data/portfolioData';
import { Project } from './types';

export default function App() {
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem('noxapex_projects');
      if (saved) {
        const parsed: Project[] = JSON.parse(saved);
        // Merge latest default screenshots if not present
        return parsed.map((p) => {
          const defaultProj = INITIAL_PROJECTS.find((ip) => ip.id === p.id);
          if (defaultProj && !p.imageUrl) {
            return { ...p, imageUrl: defaultProj.imageUrl, screenshotUrl: defaultProj.screenshotUrl };
          }
          return p;
        });
      }
    } catch (e) {
      // fallback
    }
    return INITIAL_PROJECTS;
  });

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('noxapex_projects', JSON.stringify(projects));
    } catch (e) {
      // ignore
    }
  }, [projects]);

  const handleSaveProjects = (newProjectsList: Project[]) => {
    setProjects(newProjectsList);
  };

  const handleScrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    
    if (window.__lenis) {
      window.__lenis.scrollTo(el, {
        offset: -20,
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#f0f0ee] text-gray-900 font-outfit selection:bg-blue-500/20 selection:text-blue-700 overflow-x-hidden">
        {/* Scroll Progress Indicator Bar at Top */}
        <ScrollProgress />

        {/* Initial Intro Screen Animation for AHMED QURESHI */}
        <IntroAnimation />

        {/* Subtle 3D Ambient Tech Background Canvas */}
        <TechBackground3D />

        {/* Background Particles Canvas */}
        <BackgroundParticles />

        {/* Navigation Bar */}
        <Navbar onOpenManageProjects={() => setEditorOpen(true)} />

        {/* Main Sections */}
        <main className="relative z-10">
          {/* 01 — HOME / HERO */}
          <HeroSection
            onViewWorkClick={() => handleScrollToSection('work')}
            onContactClick={() => handleScrollToSection('contact')}
          />

          {/* 02 — ABOUT */}
          <AboutSection />

          {/* 03 — SERVICES */}
          <ServicesSection
            services={INITIAL_SERVICES}
            onSelectService={() => handleScrollToSection('contact')}
          />

          {/* 04 — SKILLS */}
          <SkillsSection categories={INITIAL_SKILLS} />

          {/* 05 — MY WORK (PRIMARY FEATURE) */}
          <MyWorkSection
            projects={projects}
            onOpenProjectDetail={(proj) => setSelectedProject(proj)}
            onOpenAddProject={() => setEditorOpen(true)}
          />

          {/* 06 — FEATURED PROJECTS / CASE STUDIES */}
          <FeaturedSection projects={projects} />

          {/* 07 — CONTACT */}
          <ContactSection contactInfo={INITIAL_CONTACT_INFO} />
        </main>

        {/* 08 — FOOTER */}
        <Footer />

        {/* Floating Scroll To Top Button */}
        <ScrollToTop />

        {/* Modals */}
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <ProjectEditorModal
          isOpen={editorOpen}
          onClose={() => setEditorOpen(false)}
          projects={projects}
          onSaveProjects={handleSaveProjects}
        />
      </div>
    </SmoothScroll>
  );
}
