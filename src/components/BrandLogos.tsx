import React from 'react';

export function ArjunMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="11" fill="#F46B2A" />
      <path
        d="M12 6.8L7.4 17h2.15l.98-2.3h2.94l.98 2.3h2.15L12 6.8Zm0 3.05l1.02 3.1h-2.04L12 9.85Z"
        fill="#ffffff"
      />
    </svg>
  );
}

const HERO_DISCIPLINES = [
  {
    label: 'Design',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="2.1" />
        <path d="M12 3.5a8.5 8.5 0 0 0 0 17V3.5Z" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: 'Development',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
        <path
          d="M8.5 7.5 4 12l4.5 4.5M15.5 7.5 20 12l-4.5 4.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: 'Visual Storytelling',
    renderIcon: () => (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 shrink-0" aria-hidden="true">
        <path
          d="M5 4.5h14l-5 7.5 5 7.5H5l5-7.5L5 4.5Z"
          fill="currentColor"
        />
      </svg>
    ),
  },
];

export function DisciplineStrip() {
  return (
    <div
      aria-label="Core disciplines"
      className="w-full flex flex-wrap items-center justify-between gap-x-8 gap-y-4 pt-5 pb-7 border-t border-white/15"
    >
      {HERO_DISCIPLINES.map((item) => (
        <div
          key={item.label}
          className="flex items-center gap-2.5 text-white select-none"
        >
          {item.renderIcon()}
          <span className="text-[15px] sm:text-[17px] font-medium tracking-[0.04em] uppercase whitespace-nowrap">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
