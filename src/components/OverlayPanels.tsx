import React, { useEffect, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { type ProjectCard } from '../data/portfolioData';
import { ActionPillButton } from './ActionPillButton';
import { ArjunMark } from './BrandLogos';
import { sendContactMessage } from '../lib/emailjs';

export type PanelMode = null | 'menu' | 'contact' | 'project';

interface OverlayPanelsProps {
  activePanel: PanelMode;
  selectedProject: ProjectCard | null;
  contactTopic: string;
  onClose: () => void;
  onOpenContact: (topic?: string) => void;
}

const MENU_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'About Me', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#work' },
  { label: 'Contact Me', href: '#contact' },
];

export function OverlayPanels({
  activePanel,
  selectedProject,
  contactTopic,
  onClose,
  onOpenContact,
}: OverlayPanelsProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');

  useEffect(() => {
    if (!activePanel) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activePanel, onClose]);

  useEffect(() => {
    if (activePanel === 'contact' && contactTopic) {
      setMessage(`Reaching out regarding ${contactTopic}.`);
    }
  }, [activePanel, contactTopic]);

  if (!activePanel) return null;

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending || !name.trim() || !email.trim() || !message.trim()) return;
    setSending(true);
    setSendError('');
    try {
      await sendContactMessage({
        name: name.trim(),
        email: email.trim(),
        message: message.trim(),
        title: contactTopic || 'Portfolio inquiry'
      });
      setSubmitted(true);
    } catch {
      setSendError('Your message could not be sent. Please try again or email arjunkrishnaps06@gmail.com directly.');
    } finally {
      setSending(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    setSendError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 glass-overlay flex flex-col justify-between p-6 sm:p-10 lg:px-14 lg:py-10 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={
        activePanel === 'menu'
          ? 'Navigation menu'
          : activePanel === 'project'
            ? selectedProject?.title ?? 'Project preview'
            : 'Contact Arjun Krishna'
      }
    >
      {/* Overlay Header */}
      <div className="max-w-[1440px] w-full mx-auto flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={resetAndClose}
          className="inline-flex items-center gap-2.5 text-white hover:opacity-80 transition-opacity cursor-pointer whitespace-nowrap shrink-0"
        >
          <ArjunMark className="w-5 h-5" />
          <span className="text-[15px] font-medium tracking-[-0.015em]">
            Arjun Krishna
          </span>
        </button>

        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close panel"
          className="w-10 h-10 rounded-full border border-white/25 text-white flex items-center justify-center hover:bg-white hover:text-slate-900 transition-colors cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Overlay Body */}
      <div className="max-w-[1440px] w-full mx-auto my-auto py-10">
        {activePanel === 'menu' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <nav className="lg:col-span-7 flex flex-col gap-3">
              {MENU_LINKS.map((item, idx) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={resetAndClose}
                  className="group flex items-baseline gap-5 text-left text-white hover:text-[#F46B2A] transition-colors w-fit"
                >
                  <span className="text-sm font-medium tabular-nums text-white/60 group-hover:text-[#F46B2A]">
                    0{idx + 1}
                  </span>
                  <span className="text-[clamp(2rem,4.5vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.03em]">
                    {item.label}
                  </span>
                </a>
              ))}
            </nav>

            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-10 space-y-6">
              <p className="text-[15px] leading-[1.6] text-white max-w-sm">
                Computer Science Engineering student building digital experiences through technology, creativity and visual storytelling.
              </p>
              <ActionPillButton
                label="Let's Talk"
                onClick={() => onOpenContact()}
              />
            </div>
          </div>
        )}

        {activePanel === 'project' && selectedProject && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden glass-surface border border-white/15">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm tabular-nums text-[#F46B2A]">
                {selectedProject.index} · {selectedProject.year}
              </p>
              <h2 className="text-[clamp(2rem,3.5vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.028em] text-white">
                {selectedProject.title}
              </h2>
              <p className="text-[15px] font-medium text-white/90">
                {selectedProject.tagline}
              </p>
              <p className="text-[15px] leading-[1.65] text-white">
                {selectedProject.description}
              </p>
              <p className="text-[13px] text-white/80 pt-3 border-t border-white/15">
                {selectedProject.technologies.join(' · ')}
              </p>
              <div className="pt-2">
                <ActionPillButton
                  label="Discuss this project"
                  onClick={() => onOpenContact(selectedProject.title)}
                />
              </div>
            </div>
          </div>
        )}

        {activePanel === 'contact' && (
          <div className="max-w-xl space-y-8">
            <div className="space-y-3">
              <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white">
                Let&apos;s Create Something Exceptional.
              </h2>
              <p className="text-[15px] leading-[1.6] text-white">
                Have a project, an interesting idea or just want to connect? Send a message below and let&apos;s start a conversation.
              </p>
            </div>

            {submitted ? (
              <div className="p-7 rounded-2xl border border-white/20 space-y-4">
                <p className="text-xl font-medium text-white">
                  Message received
                </p>
                <p className="text-[15px] text-white/85">
                  Thank you, {name}. Your message was sent to Arjun Krishna.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-slate-900 text-sm font-medium hover:bg-white/90 transition-colors cursor-pointer"
                >
                  Back to portfolio
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-5">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="block text-sm text-white">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl glass-surface border border-white/25 text-white placeholder:text-white/45 focus:outline-none focus:border-white"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="block text-sm text-white">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl glass-surface border border-white/25 text-white placeholder:text-white/45 focus:outline-none focus:border-white"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-message" className="block text-sm text-white">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your idea, collaboration, or project details"
                    className="w-full px-4 py-3 rounded-xl glass-surface border border-white/25 text-white placeholder:text-white/45 focus:outline-none focus:border-white resize-none"
                  />
                </div>
                {sendError && <p role="alert" className="text-sm text-orange-200">{sendError}</p>}
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-3 pl-1.5 pr-6 py-1.5 rounded-full bg-[#F46B2A] hover:bg-[#ff7a3d] text-white text-[14px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span className="w-8 h-8 rounded-full bg-white text-[#F46B2A] flex items-center justify-center shrink-0">
                    <ArrowRight className="w-4 h-4" strokeWidth={2.25} />
                  </span>
                  <span>{sending ? 'Sending…' : 'Send message'}</span>
                </button>
              </form>
            )}
          </div>
        )}
      </div>

      {/* Overlay Footer */}
      <div className="max-w-[1440px] w-full mx-auto flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/15 text-xs text-white/75">
        <span>Arjun Krishna · Engineering · Design · Storytelling</span>
        <div className="flex flex-wrap items-center gap-6">
          {MENU_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={resetAndClose}
              className="hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

