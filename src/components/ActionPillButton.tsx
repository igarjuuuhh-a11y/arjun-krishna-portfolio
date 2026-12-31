import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ActionPillButtonProps {
  label: string;
  onClick?: () => void;
  href?: string;
  variant?: 'orange' | 'dark';
  fullWidth?: boolean;
}

export function ActionPillButton({
  label,
  onClick,
  href,
  variant = 'orange',
  fullWidth = false,
}: ActionPillButtonProps) {
  const baseClass = `action-pill inline-flex items-center gap-3.5 pl-1.5 pr-6 py-1.5 rounded-full text-[14px] font-medium transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
    variant === 'dark'
      ? 'glass-surface hover:bg-white/25 text-white'
      : 'bg-[#F46B2A] hover:bg-[#ff7a3d] text-white'
  } ${fullWidth ? 'w-full justify-between' : ''}`;

  const inner = (
    <>
      <span className="action-pill-icon w-8 h-8 rounded-full bg-white text-[#F46B2A] flex items-center justify-center shrink-0">
        <ArrowRight className="w-4 h-4" strokeWidth={2.25} />
      </span>
      <span className={fullWidth ? 'mx-auto pr-3' : ''}>{label}</span>
    </>
  );

  if (href) {
    return (
      <a href={href} className={baseClass}>
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      {inner}
    </button>
  );
}

