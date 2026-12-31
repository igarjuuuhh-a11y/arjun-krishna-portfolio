import React from 'react';
import { ARCH_COLLAGE_ITEMS, PORTFOLIO_PROJECTS, type ProjectCard } from '../data/portfolioData';

export function ProjectArc({ onSelect }: { onSelect: (project: ProjectCard) => void }) {
  return (
    <div className="arc-wrap">
      <div className="project-arc" aria-label="Project gallery">
        {ARCH_COLLAGE_ITEMS.map((item) => (
          <button key={item.id} type="button" className="arc-card"
            aria-label={'Preview ' + item.alt}
            onClick={() => {
              const project = PORTFOLIO_PROJECTS.find(p => p.id === item.projectId);
              if (project) onSelect(project);
            }}>
            <img src={item.image} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
