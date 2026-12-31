import React from 'react';
import { CONTACT_DETAILS } from '../data/portfolioData';

const links = [
  ['Projects', '#work'], ['About', '#about'], ['Skills', '#skills'],
  ['Home', '#top'], ['Contact', '#contact']
];
const email = CONTACT_DETAILS.find(item => item.label === 'Email')!;

export function PortfolioFooter({ onContact }: { onContact: () => void }) {
  return (
    <footer className="portfolio-footer">
      <div className="footer-inner">
        <div className="footer-running-head">
          <span>Arjun Krishna / Portfolio</span><span>End of page</span>
        </div>
        <div className="footer-main">
          <div className="footer-invitation">
            <p className="footer-label"><span className="footer-dot" /> Creative collaborations</p>
            <h2>Let&apos;s work together.</h2>
            <a className="footer-email-action" href={email.href}>Email Arjun <span>↗</span></a>
            <div className="footer-details">
              <div><span className="footer-label">Role</span><p>CSE Student</p></div>
              <div><span className="footer-label">Practice</span><p>Development &amp; Design</p></div>
              <div><span className="footer-label">Availability</span><p>Open to collaborate</p></div>
            </div>
          </div>
          <div className="footer-index">
            <h2 className="footer-label">Site index</h2>
            <nav aria-label="Footer navigation">
              {links.map(([label, href], i) => (
                <a key={href} href={href}>
                  <span className="footer-number">0{i + 1}</span><span>{label}</span><span className="footer-arrow">↗</span>
                </a>
              ))}
            </nav>
            <div className="footer-socials">
              <div>
                <h3 className="footer-label">Follow</h3>
                {CONTACT_DETAILS.filter(item => item.label !== 'Email').map(item => (
                  <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer">{item.label} ↗</a>
                ))}
              </div>
              <div>
                <h3 className="footer-label">Contact</h3>
                <button type="button" onClick={onContact}>Contact form ↗</button>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Arjun Krishna</span>
          <a href="#top">Back to top ↑</a>
        </div>
        <div className="footer-wordmark" aria-label="Arjun Krishna">
          <svg viewBox="0 0 1000 150" preserveAspectRatio="none" aria-hidden="true">
            <text x="0" y="149" textLength="1000" lengthAdjust="spacingAndGlyphs"
              fontSize="170" fontWeight="400" fill="currentColor">ARJUNKRISHNA</text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
