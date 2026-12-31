/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import { ActionPillButton } from './components/ActionPillButton';
import { ArjunMark, DisciplineStrip } from './components/BrandLogos';
import { OverlayPanels, type PanelMode } from './components/OverlayPanels';
import { PortfolioSections } from './components/PortfolioSections';
import { ScrollFrames } from './components/ScrollFrames';
import { CinematicScroll } from './components/CinematicScroll';
import { ScrollReveals } from './components/ScrollReveals';
import { OpeningReveal } from './components/OpeningReveal';
import { type ProjectCard } from './data/portfolioData';

export default function App() {
  const [activePanel, setActivePanel] = useState<PanelMode>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectCard | null>(null);
  const [contactTopic, setContactTopic] = useState('');

  const handleOpenContact = (topic = '') => {
    setContactTopic(topic);
    setSelectedProject(null);
    setActivePanel('contact');
  };

  const handleSelectProject = (project: ProjectCard) => {
    setSelectedProject(project);
    setActivePanel('project');
  };

  return (
    <div className="portfolio-page min-h-screen w-full text-white font-sans">
      <ScrollFrames />
      <CinematicScroll />
      <ScrollReveals />
      <OpeningReveal />
      {/* 01. HOME — Hero Banner */}
      <div id="top" className="hero-scene">
        <div className="hero-stage">
          <div className="hero-content w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 pt-6 sm:pt-8 flex flex-col justify-between">
        <header className="w-full flex items-center justify-start">
          <div className="inline-flex items-center justify-between gap-8 sm:gap-12 py-2">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                setActivePanel(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2.5 text-white hover:opacity-85 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-full"
            >
              <ArjunMark className="w-5 h-5 shrink-0" />
              <span className="text-[15px] font-medium tracking-[-0.015em] text-white">
                Arjun
              </span>
            </a>

            <button
              type="button"
              onClick={() => setActivePanel('menu')}
              aria-label="Open navigation menu"
              className="w-8 h-8 rounded-full inline-flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Menu className="w-4 h-4" strokeWidth={2} />
            </button>
          </div>
        </header>

        <section
          aria-label="Arjun Krishna hero banner"
          className="w-full flex flex-col justify-end flex-1 pt-14 sm:pt-20 lg:pt-24 pb-4 sm:pb-6"
        >
          <div className="w-full flex flex-col md:flex-row md:items-start md:justify-between gap-10 md:gap-8 mb-10 sm:mb-12 lg:mb-14">
            {/* Left role block */}
            <div className="flex flex-col items-start">
              <div className="inline-flex items-center gap-2 mb-4">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#F46B2A] shrink-0"
                  aria-hidden="true"
                />
                <span className="text-[12px] font-medium tracking-[0.01em] text-white whitespace-nowrap">
                  Open to Creative Collaborations
                </span>
              </div>

              <p className="text-[12px] font-medium tracking-[0.08em] uppercase text-white/80 mb-3 ">
                Computer Science Student · Creative Mind
              </p>

              <h2 className="text-[clamp(1.75rem,3vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.025em] text-white max-w-[20ch] text-balance ">
                Building digital experiences through technology, creativity and visual storytelling.
              </h2>
            </div>

            {/* Right bio & primary CTA block */}
            <div className="flex flex-col items-start md:max-w-[340px] lg:max-w-[380px] md:mt-7 ">
              <p className="text-[14px] sm:text-[15px] font-normal leading-[1.6] text-white mb-6">
                I&apos;m Arjun, a Computer Science Engineering student passionate about exploring technology, designing meaningful digital experiences and bringing creative ideas to life.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <ActionPillButton label="Explore My Work" href="#work" />
                <button
                  type="button"
                  onClick={() => handleOpenContact()}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-white/25 hover:bg-white hover:text-slate-900 text-white text-[14px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Let&apos;s Connect
                </button>
              </div>
            </div>
          </div>

          {/* Dominant oversized wordmark spanning banner width */}
          <div className="w-full">
            <h1 className="text-[clamp(2.5rem,12.2vw,12.5rem)] font-medium leading-[0.88] tracking-[-0.045em]  pl-[3px] text-white whitespace-nowrap select-none">
              Arjun Krishna.
            </h1>
          </div>
        </section>

        <DisciplineStrip />
          </div>
        </div>
      </div>

      {/* 02–06: Scrollable portfolio sections */}
      <main>
        <PortfolioSections
          onSelectProject={handleSelectProject}
          onOpenContact={handleOpenContact}
        />
      </main>

      <OverlayPanels
        activePanel={activePanel}
        selectedProject={selectedProject}
        contactTopic={contactTopic}
        onClose={() => setActivePanel(null)}
        onOpenContact={handleOpenContact}
      />
    </div>
  );
}


