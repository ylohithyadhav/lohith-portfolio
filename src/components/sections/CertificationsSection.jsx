import { Award, BadgeCheck, Calendar, ExternalLink, Hash } from 'lucide-react';
import { CERTIFICATIONS } from '../../data/portfolioData';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import './CertificationsSection.css';

export default function CertificationsSection() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Certifications"
            title="Verified"
            highlight="credentials & courses"
            subtitle="Completed certification programs, technical coursework, and industry job simulations."
          />
        </Reveal>

        <div className="certs-grid">
          {CERTIFICATIONS.map((cert, index) => {
            const spanClass = index < 3 ? 'cert-reveal-std' : 'cert-reveal-wide';

            return (
              <Reveal key={cert.id} delay={index * 70} className={spanClass}>
                <article className="glass-card cert-card">
                  <div>
                    <div className="cert-head">
                      <span className="cert-icon" aria-hidden="true">
                        <Award size={20} />
                      </span>
                      <span className="cert-category">{cert.category}</span>
                    </div>

                    <h3 className="cert-title">{cert.title}</h3>

                    <div className="cert-issuer-inline">
                      <BadgeCheck size={16} aria-hidden="true" />
                      <span>{cert.issuer}</span>
                    </div>

                    {cert.details?.length > 0 && (
                      <dl className="cert-details-list">
                        {cert.details.map((detail) => (
                          <div key={detail.label} className="cert-detail-row">
                            <dt className="cert-detail-label">
                              {detail.label === 'Certificate No.' ? (
                                <Hash size={13} aria-hidden="true" />
                              ) : (
                                <Calendar size={13} aria-hidden="true" />
                              )}
                              <span>{detail.label}:</span>
                            </dt>
                            <dd className="cert-detail-value">{detail.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>

                  {cert.verificationUrl && (
                    <div className="cert-footer">
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cert-verify-btn"
                      >
                        <ExternalLink size={15} aria-hidden="true" />
                        <span>Verify Credential</span>
                      </a>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
