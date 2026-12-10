import { ArrowUp, Mail } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer no-print">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a href="#home" className="footer-brand">
              <span className="brand-mark" aria-hidden="true">
                {PROFILE.initials}
              </span>
              <span>{PROFILE.name}</span>
            </a>
            <p className="footer-tagline">
              {PROFILE.role} &bull; B.Tech CSE (2027) at KSRM College of Engineering,{' '}
              {PROFILE.location}.
            </p>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.id} href={`#${link.id}`} className="footer-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="footer-socials">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-btn"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-icon-btn"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <LinkedInIcon size={18} />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="footer-icon-btn"
              aria-label="Send Email"
              title={PROFILE.email}
            >
              <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {CURRENT_YEAR} {PROFILE.name}. All rights reserved.</span>
          <a href="#home" className="back-to-top">
            <span>Back to top</span>
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
