import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CONTACT_DETAILS,
  PORTFOLIO_PROJECTS,
  SKILL_CATEGORIES,
  type ProjectCard,
} from '../data/portfolioData';
import { ActionPillButton } from './ActionPillButton';
import { ProjectArc } from './ProjectArc';
import { PortfolioFooter } from './PortfolioFooter';
import { TextMarquee } from './TextMarquee';

interface PortfolioSectionsProps {
  onSelectProject: (project: ProjectCard) => void;
  onOpenContact: (topic?: string) => void;
}

export function PortfolioSections({
  onSelectProject,
  onOpenContact,
}: PortfolioSectionsProps) {
  return (
    <>
      {/* 02. ABOUT ME */}
      <section
        id="about"
        aria-label="About Arjun Krishna"
        className="about-section"
      >
        <div className="about-inner">
          <h2 className="about-title">About Me</h2>
          <div className="about-layout">
            <div className="about-card glass-surface about-hello">
              <p className="about-label">Hello</p>
              <p>Hi, I&apos;m <strong>Arjun Krishna</strong>, a Computer Science Engineering student with a passion for technology and creativity.</p>
              <div className="about-stats">
                <div><strong>{String(PORTFOLIO_PROJECTS.length).padStart(2, '0')}</strong><span>Selected projects</span></div>
                <div><strong>03</strong><span>Core disciplines</span></div>
              </div>
            </div>
            <figure className="about-portrait">
              <div className="portrait-frame">
                <img src={import.meta.env.BASE_URL + 'assets/arjun-about.png'} alt="Portrait of Arjun Krishna" />
              </div>
              <figcaption>Arjun Krishna</figcaption>
            </figure>
            <div className="about-card glass-surface about-focus">
              <p className="about-label">Focus</p>
              <p>My interests go beyond writing code. I enjoy exploring the intersection of design, development and visual storytelling. I love turning ideas into something meaningful.</p>
              <div className="about-tags">
                {['Web Development', 'Visual Storytelling', 'UI/UX Design', 'Video Editing'].map(tag => <span key={tag}>{tag}</span>)}
              </div>
            </div>
          </div>
          <div className="about-summary">
            <p>I&apos;m constantly learning, experimenting and challenging myself to discover new possibilities.</p>
            <blockquote>I want to use technology to <em>build things that make a difference.</em></blockquote>
          </div>
        </div>
      </section>

      {/* 03. SKILLS */}
      <section
        id="skills"
        aria-label="Skills and Expertise"
        className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-20 sm:py-28 border-t border-white/15"
      >
        <div className="max-w-2xl mb-14 sm:mb-16">
          <p className="text-[12px] font-medium tracking-[0.08em] uppercase text-white/80 mb-4">
            What I Bring to the Table
          </p>
          <h2 className="text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.1] tracking-[-0.025em] text-white text-balance mb-5">
            Skills &amp; Expertise.
          </h2>
          <p className="text-[15px] sm:text-[16px] leading-[1.6] text-white">
            A combination of technical knowledge and creative thinking, constantly evolving through hands-on experience and experimentation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.index}
              className="p-5 sm:p-6 rounded-2xl glass-surface border border-white/15 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <span className="text-[clamp(2.25rem,3vw,3rem)] font-medium leading-none tracking-[-0.03em] tabular-nums text-[#F46B2A] block">
                  {category.index}
                </span>
                <h3 className="text-[20px] sm:text-[22px] font-medium tracking-[-0.02em] text-white">
                  {category.title}
                </h3>
              </div>

              <ul className="space-y-2.5 pt-6 border-t border-white/15">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-3 text-[15px] text-white"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#F46B2A] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-[12px] sm:text-[13px] font-medium tracking-[0.06em] uppercase text-white/80 mt-12">
          Not limited to what I know. Always exploring what&apos;s next.
        </p>
      </section>

      {/* 04. PROJECTS */}
      <section
        id="work"
        aria-label="Selected Projects"
        className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-20 sm:py-28 border-t border-white/15 scroll-mt-6"
      >
        <div className="max-w-2xl mb-14 sm:mb-16">
          <p className="text-[12px] font-medium tracking-[0.08em] uppercase text-white/80 mb-4">
            A Selection of My Work
          </p>
          <h2 className="text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.1] tracking-[-0.025em] text-white text-balance mb-5">
            Ideas Into Reality.
          </h2>
          <p className="text-[15px] sm:text-[16px] leading-[1.6] text-white">
            Every project is an opportunity to learn, experiment and create something different. Here&apos;s a collection of things I&apos;ve built, explored and brought to life.
          </p>
        </div>

        <div className="project-grid">
          {PORTFOLIO_PROJECTS.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="project-card group flex flex-col text-left rounded-2xl overflow-hidden glass-surface border border-white/15 hover:border-white/35 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden glass-surface">
                <img
                  src={project.image}
                  alt={project.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="p-4 sm:p-5 flex flex-col justify-between gap-4 flex-1">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-medium tabular-nums text-[#F46B2A]">
                      {project.index}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-white/75 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <h3 className="text-[22px] sm:text-[24px] font-medium tracking-[-0.02em] text-white">
                    {project.title}
                  </h3>
                  <p className="text-[14px] font-medium text-white/90">
                    {project.tagline}
                  </p>
                  <p className="text-[14px] sm:text-[15px] leading-[1.6] text-white/85 pt-1">
                    {project.description}
                  </p>
                </div>

                <p className="text-[13px] text-white/80 pt-4 border-t border-white/15">
                  {project.technologies.join(' · ')}
                </p>
              </div>
            </button>
          ))}
        </div>

        <TextMarquee />
      </section>

      {/* 05. CONTACT ME with Arched Visual Collage */}
      <section
        id="contact"
        aria-label="Contact Arjun Krishna"
        className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-20 sm:py-28 border-t border-white/15 overflow-x-clip"
      >
        <ProjectArc onSelect={onSelectProject} />
        <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto pt-4 lg:pt-8">
          <p className="text-[12px] font-medium tracking-[0.08em] uppercase text-white/80 mb-4">
            Have Something in Mind?
          </p>
          <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.025em] text-white text-balance mb-5">
            Let&apos;s Create Something Exceptional.
          </h2>
          <p className="text-[15px] sm:text-[16px] leading-[1.6] text-white mb-8 max-w-lg">
            Have a project, an interesting idea or just want to connect? I&apos;m always open to exploring creative opportunities, collaborating with people and turning good ideas into something real.
          </p>
          <ActionPillButton label="Let's Talk" onClick={() => onOpenContact()} />

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-14 pt-8 border-t border-white/15 text-left">
            {CONTACT_DETAILS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('https:') ? '_blank' : undefined}
                rel={item.href.startsWith('https:') ? 'noopener noreferrer' : undefined}
                className="group p-4 rounded-xl border border-white/15 hover:border-white/40 transition-colors text-left cursor-pointer"
              >
                <p className="text-[12px] font-medium uppercase tracking-[0.06em] text-white/75 mb-1">
                  {item.label}
                </p>
                <p className="text-[14px] font-medium text-white group-hover:text-[#F46B2A] transition-colors truncate">
                  {item.value}
                </p>
              </a>
            ))}
          </div>

          <p className="text-[12px] font-medium tracking-[0.08em] uppercase text-white/80 mt-12">
            Good ideas start with a conversation.
          </p>
        </div>
      </section>

      <PortfolioFooter onContact={() => onOpenContact()} />
    </>
  );
}


