import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  PROFILE,
  PROJECTS,
  RESUME_EDUCATION,
  SKILL_GROUPS,
} from '../../data/portfolioData';
import { downloadResumeFile } from '../../utils/resumeDownload';
import './ResumeModal.css';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="resume-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-heading"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="resume-modal-panel">
        <div className="resume-modal-toolbar no-print">
          <h2 id="resume-modal-heading" className="resume-modal-title">
            Resume Preview — {PROFILE.name}
          </h2>
          <div className="resume-modal-actions">
            <button
              type="button"
              className="btn btn-secondary resume-modal-btn"
              onClick={() => window.print()}
            >
              <Printer size={15} aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              className="btn btn-primary resume-modal-btn"
              onClick={downloadResumeFile}
            >
              <Download size={15} aria-hidden="true" />
              <span>Download</span>
            </button>
            <button
              type="button"
              className="resume-close-btn"
              onClick={onClose}
              aria-label="Close resume preview"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="resume-modal-scroll">
          <article className="resume-sheet resume-printable">
            <header className="resume-sheet-header">
              <h1 className="resume-sheet-name">{PROFILE.name}</h1>
              <p className="resume-sheet-role">{PROFILE.role}</p>
              <div className="resume-sheet-meta">
                <span>{PROFILE.location}</span>
                <span>&bull;</span>
                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                <span>&bull;</span>
                <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <span>&bull;</span>
                <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
              </div>
            </header>

            <section className="resume-sheet-section">
              <h2 className="resume-sheet-h2">Profile Summary</h2>
              <p className="resume-sheet-text">{PROFILE.resumeSummary}</p>
            </section>

            <section className="resume-sheet-section">
              <h2 className="resume-sheet-h2">Education</h2>
              {RESUME_EDUCATION.map((edu) => (
                <div key={edu.id} className="resume-sheet-item">
                  <div className="resume-sheet-item-head">
                    <span className="resume-sheet-item-title">{edu.title}</span>
                    <span className="resume-sheet-item-tag">
                      {edu.yearLabel ? `${edu.scoreLabel} • ${edu.yearLabel}` : edu.scoreLabel}
                    </span>
                  </div>
                  {edu.subtitle && (
                    <div className="resume-sheet-item-sub">{edu.subtitle}</div>
                  )}
                </div>
              ))}
            </section>

            <section className="resume-sheet-section">
              <h2 className="resume-sheet-h2">Projects</h2>
              <ul className="resume-sheet-list">
                {PROJECTS.map((proj) => (
                  <li key={proj.id}>
                    <strong>{proj.title}</strong> — {proj.category}
                  </li>
                ))}
              </ul>
            </section>

            <section className="resume-sheet-section">
              <h2 className="resume-sheet-h2">Technical Skills</h2>
              <ul className="resume-sheet-list">
                {SKILL_GROUPS.map((group) => (
                  <li key={group.id}>
                    <strong>{group.title}:</strong> {group.items.join(', ')}
                  </li>
                ))}
              </ul>
            </section>

            <section className="resume-sheet-section">
              <h2 className="resume-sheet-h2">Certifications</h2>
              <ul className="resume-sheet-list">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.id}>
                    <strong>{cert.title}</strong> — {cert.issuer}
                    {cert.details?.length > 0 && (
                      <span>
                        {' '}
                        ({cert.details.map((d) => `${d.label}: ${d.value}`).join(', ')})
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
