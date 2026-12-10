import { BrainCircuit, Code2, Database, Layers, Server, Wrench } from 'lucide-react';
import { SKILL_GROUPS } from '../../data/portfolioData';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import './SkillsSection.css';

const GROUP_ICONS = {
  programming: Code2,
  frontend: Layers,
  backend: Server,
  databases: Database,
  ml: BrainCircuit,
  tools: Wrench,
};

export default function SkillsSection() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Technical Skills"
            title="Technologies &"
            highlight="engineering stack"
            subtitle="Organized across programming languages, frontend interfaces, backend fundamentals, databases, machine learning, and developer platforms."
          />
        </Reveal>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group, index) => {
            const Icon = GROUP_ICONS[group.id] || Code2;

            return (
              <Reveal key={group.id} delay={index * 65} className="skill-reveal-item">
                <article className="glass-card skill-card">
                  <div className="skill-card-head">
                    <span className="skill-icon-box" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h3 className="skill-card-title">{group.title}</h3>
                      <p className="skill-card-desc">{group.description}</p>
                    </div>
                  </div>

                  <div className="skill-badges">
                    {group.items.map((item) => (
                      <span key={item} className="skill-badge">
                        <span className="skill-badge-dot" aria-hidden="true" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
