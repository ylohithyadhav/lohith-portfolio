import {
  Briefcase,
  CalendarDays,
  ExternalLink,
  FolderGit2,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../../data/portfolioData';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import { GitHubIcon } from '../ui/SocialIcons';
import './ProjectsSection.css';

const PROJECT_ICONS = {
  'energisense-ai': Zap,
  'ransomshield-ai': ShieldCheck,
  eventease: CalendarDays,
  'hireme-job-portal': Briefcase,
};

export default function ProjectsSection() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Projects"
            title="Selected"
            highlight="engineering work"
            subtitle="Core software projects across energy intelligence, cybersecurity, event management, and recruitment platforms."
          />
        </Reveal>

        <div className="projects-grid">
          {PROJECTS.map((project, index) => {
            const Icon = PROJECT_ICONS[project.id] || FolderGit2;
            const hasTech = project.technologies.length > 0;
            const hasLinks = Boolean(project.githubUrl || project.liveUrl);

            return (
              <Reveal key={project.id} delay={index * 75}>
                <article className="glass-card project-card">
                  <div>
                    <div className="project-card-top">
                      <div className="project-icon-wrap">
                        <span className="project-icon" aria-hidden="true">
                          <Icon size={20} />
                        </span>
                        <span className="project-number">PROJECT {project.number}</span>
                      </div>
                      <span className="project-category">{project.category}</span>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc">{project.description}</p>
                  </div>

                  {(hasTech || hasLinks) && (
                    <div className="project-meta-bottom">
                      {hasTech && (
                        <div className="project-tech-list">
                          {project.technologies.map((tech) => (
                            <span key={tech} className="project-tech-badge">
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      {hasLinks && (
                        <div className="project-footer">
                          <div className="project-actions">
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="project-link-btn"
                              >
                                <GitHubIcon size={15} />
                                <span>GitHub</span>
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="project-link-btn project-link-btn-primary"
                              >
                                <ExternalLink size={15} aria-hidden="true" />
                                <span>Live Demo</span>
                              </a>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={160}>
          <div className="projects-cta">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <GitHubIcon size={17} />
              <span>Visit GitHub Profile (@ylohithyadhav)</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
