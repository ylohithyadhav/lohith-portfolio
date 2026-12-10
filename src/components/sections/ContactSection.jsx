import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Eye,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { downloadResumeFile } from '../../utils/resumeDownload';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import { GitHubIcon, LinkedInIcon } from '../ui/SocialIcons';
import './ContactSection.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactSection({ onOpenResume }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (feedback) setFeedback(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFeedback({
        type: 'error',
        text: 'Please fill in your name, email address, and message.',
      });
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setFeedback({
        type: 'error',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    const subjectText = trimmedSubject || `Portfolio Inquiry from ${trimmedName}`;
    const bodyText = `Hi Yerrani,\n\n${trimmedMessage}\n\n---\nFrom: ${trimmedName} (${trimmedEmail})`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;

    window.location.href = mailtoHref;

    setFeedback({
      type: 'success',
      text: `Email draft prepared for ${PROFILE.email}. If your mail client did not open automatically, use the direct email button on the left.`,
    });
    setForm(INITIAL_FORM);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <SectionHeading
            eyebrow="Resume & Contact"
            title="Let&apos;s connect &"
            highlight="build together"
            subtitle="Download my resume or reach out directly via email, LinkedIn, or GitHub for full stack development opportunities."
          />
        </Reveal>

        <Reveal delay={60}>
          <div id="resume" className="glass-card resume-banner">
            <div>
              <h3 className="resume-banner-title">Resume &amp; Academic Profile</h3>
              <p className="resume-banner-text">
                Preview a print-ready summary of my education, technical skills,
                certifications, and projects, or download a copy directly.
              </p>
            </div>
            <div className="resume-banner-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={downloadResumeFile}
              >
                <Download size={17} aria-hidden="true" />
                <span>Download Resume</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={onOpenResume}
              >
                <Eye size={17} aria-hidden="true" />
                <span>Preview / Print PDF</span>
              </button>
            </div>
          </div>
        </Reveal>

        <div className="contact-grid">
          <Reveal delay={110}>
            <div className="glass-card contact-info-card">
              <div>
                <h3 className="contact-card-heading">Direct Channels</h3>
                <p className="contact-card-copy" style={{ marginTop: '0.35rem' }}>
                  Available for internships, entry-level full stack roles, and collaborative
                  software projects.
                </p>
              </div>

              <div className="contact-methods">
                <div className="contact-method-item">
                  <div className="contact-method-main">
                    <span className="contact-method-icon" aria-hidden="true">
                      <Mail size={18} />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <span className="contact-method-label">Email</span>
                      <a href={`mailto:${PROFILE.email}`} className="contact-method-value">
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className={`contact-copy-btn ${copied ? 'copied' : ''}`}
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="contact-method-item">
                  <div className="contact-method-main">
                    <span className="contact-method-icon" aria-hidden="true">
                      <MapPin size={18} />
                    </span>
                    <div>
                      <span className="contact-method-label">Location</span>
                      <span className="contact-method-value">{PROFILE.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="contact-social-row">
                <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
                  <Mail size={16} aria-hidden="true" />
                  <span>Send Email</span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <GitHubIcon size={16} />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <LinkedInIcon size={16} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={170}>
            <div className="glass-card contact-form-card">
              <h3 className="contact-card-heading" style={{ marginBottom: '0.35rem' }}>
                Compose an Email
              </h3>
              <p className="contact-card-copy" style={{ marginBottom: '1.35rem' }}>
                Fill out the form below to open a pre-addressed email draft to {PROFILE.email}.
              </p>

              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row-2">
                  <div className="form-field">
                    <label htmlFor="contact-name" className="form-label">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      className="form-input"
                      placeholder="Recruiter or collaborator name"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email" className="form-label">
                      Your Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      className="form-input"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject" className="form-label">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    className="form-input"
                    placeholder="Full Stack Developer Opportunity"
                    value={form.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="form-textarea"
                    placeholder="Share details about your team, role, or project..."
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {feedback && (
                  <div className={`form-feedback ${feedback.type}`} role="status">
                    {feedback.text}
                  </div>
                )}

                <div>
                  <button type="submit" className="btn btn-primary">
                    <Send size={16} aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </button>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
