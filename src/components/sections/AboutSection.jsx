import { Award, Briefcase, Compass, GraduationCap, Mail, MapPin, User } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import './AboutSection.css';

const CORE_STACK = [
  'Python',
  'C',
  'JavaScript',
  'TypeScript',
  'React.js',
  'HTML',
  'CSS',
  'REST APIs',
  'MySQL',
  'Firebase',
  'LightGBM',
  'Scikit-learn',
  'Pandas',
  'NumPy',
];

const PROFILE_FACTS = [
  { icon: User, label: 'Name', value: PROFILE.name },
  { icon: Briefcase, label: 'Role', value: PROFILE.role },
  {
    icon: GraduationCap,
    label: 'Education',
    value: 'Final-Year B.Tech CSE, KSRM College of Engineering',
  },
  { icon: Award, label: 'Academic Standing', value: 'CGPA 8.69 / 10 (Graduation 2027)' },
  { icon: Compass, label: 'Opportunities', value: 'Software Development & Internships' },
  { icon: MapPin, label: 'Location', value: PROFILE.location },
  { icon: Mail, label: 'Email', value: PROFILE.email },
];

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="Engineering reliable"
            highlight="full stack applications"
            subtitle="Final-year B.Tech CSE student passionate about building practical web and data-driven software with Python, JavaScript, TypeScript, React.js, MySQL, and Firebase."
          />
        </Reveal>

        <div className="about-grid">
          <Reveal delay={80}>
            <div className="glass-card about-story">
              <div className="about-story-header">
                <span className="about-status-dot" aria-hidden="true" />
                <span>Open to Software Development Roles &amp; Internships</span>
              </div>

              <div className="about-paragraphs">
                {PROFILE.aboutParagraphs.map((paragraph, index) => (
                  <p key={index} className={index === 0 ? 'about-lead' : 'about-body'}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="about-stack-block">
                <span className="about-stack-label">Core Stack</span>
                <div className="about-focus-tags">
                  {CORE_STACK.map((tech) => (
                    <span key={tech} className="about-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <aside className="glass-card about-facts" aria-label="Profile overview">
              <h3 className="about-facts-title">Profile Snapshot</h3>
              <div className="facts-list">
                {PROFILE_FACTS.map((fact) => {
                  const Icon = fact.icon;
                  return (
                    <div key={fact.label} className="fact-row">
                      <span className="fact-icon" aria-hidden="true">
                        <Icon size={16} />
                      </span>
                      <div className="fact-content">
                        <span className="fact-label">{fact.label}</span>
                        <span className="fact-value">{fact.value}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
