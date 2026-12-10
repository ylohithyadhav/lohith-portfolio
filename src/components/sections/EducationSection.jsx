import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../../data/portfolioData';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import './TimelineSection.css';

export default function EducationSection() {
  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Education"
            title="Academic"
            highlight="background"
            subtitle="Academic qualifications across undergraduate Computer Science & Engineering, Intermediate, and Class X."
          />
        </Reveal>

        <div className="timeline-list">
          {EDUCATION.map((item, index) => (
            <Reveal key={item.id} delay={index * 80}>
              <article className="glass-card timeline-card">
                <div className="timeline-top">
                  <div className="timeline-title-wrap">
                    <span className="timeline-icon" aria-hidden="true">
                      <GraduationCap size={21} />
                    </span>
                    <div>
                      <h3 className="timeline-title">{item.degree}</h3>
                      <p className="timeline-org">{item.institution}</p>
                    </div>
                  </div>

                  <div className="timeline-badges">
                    <span className="timeline-pill timeline-pill-accent">
                      <Award size={14} aria-hidden="true" />
                      <span>{item.scoreLabel}</span>
                    </span>
                    {item.period && (
                      <span className="timeline-pill">
                        <Calendar size={14} aria-hidden="true" />
                        <span>{item.period}</span>
                      </span>
                    )}
                  </div>
                </div>

                {item.summary && <p className="timeline-summary">{item.summary}</p>}

                <div className="timeline-meta-row">
                  <span className="timeline-meta-item">
                    <MapPin size={15} aria-hidden="true" />
                    <span>{item.location}</span>
                  </span>
                  {item.status && (
                    <span className="timeline-meta-item">
                      <span>Latest Semester Result: {item.status}</span>
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
