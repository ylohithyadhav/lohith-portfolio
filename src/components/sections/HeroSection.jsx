import { Download, GraduationCap, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import PortraitPlaceholder from '../ui/PortraitPlaceholder';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';
import './HeroSection.css';

export default function HeroSection({ onOpenResume }) {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            <span>B.Tech CSE &bull; Class of 2027</span>
          </div>

          <h1 className="hero-title">{PROFILE.name}</h1>

          <p className="hero-role gradient-text">{PROFILE.role}</p>

          <p className="hero-description">{PROFILE.headline}</p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={onOpenResume}
            >
              <Download size={17} aria-hidden="true" />
              <span>Resume</span>
            </button>

            <a href={`mailto:${PROFILE.email}`} className="btn btn-secondary">
              <Mail size={17} aria-hidden="true" />
              <span>Email</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <GitHubIcon size={17} />
              <span>GitHub</span>
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <LinkedInIcon size={17} />
              <span>LinkedIn</span>
            </a>
          </div>

          <div className="hero-meta-strip">
            <span className="hero-meta-item">
              <GraduationCap size={17} aria-hidden="true" />
              <span>KSRM College of Engineering &bull; CGPA 8.69 / 10</span>
            </span>
            <span className="hero-meta-item">
              <MapPin size={17} aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </span>
          </div>
        </div>

        <div className="hero-visual">
          <PortraitPlaceholder
            src={PROFILE.portraitSrc}
            name={PROFILE.name}
            role={PROFILE.role}
          />
          <div className="hero-profile-card-footer">
            <span className="hero-cgpa-badge">
              <span className="hero-eyebrow-dot" aria-hidden="true" />
              <span>CGPA 8.69 / 10</span>
            </span>
            <span className="hero-cgpa-year">B.Tech CSE | 2027</span>
          </div>
        </div>
      </div>
    </section>
  );
}
