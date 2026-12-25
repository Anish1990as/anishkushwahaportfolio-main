import { GraduationCap, Shield, Award, Building2 } from 'lucide-react';
import './Education.css';

export default function Education() {
  return (
    <section
      id="education"
      className="education-section section-padding section-divider reveal"
      aria-labelledby="education-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">06 / Education</span>
          <h2 id="education-heading">Academic foundation &amp; security training.</h2>
          <p>Formal computer engineering coursework complemented by practical cybersecurity training.</p>
        </div>

        <div className="edu-grid">
          <article className="edu-card studio-card spotlight-card">
            <div className="edu-top">
              <div className="edu-icon-box" aria-hidden="true">
                <GraduationCap size={22} strokeWidth={1.75} />
              </div>
              <div className="edu-badges">
                <span className="edu-year">2021 — 2025</span>
                <span className="chip chip-accent">B.Tech</span>
              </div>
            </div>

            <h3 className="edu-degree">Bachelor of Technology (B.Tech)</h3>
            <p className="edu-subject">Information Technology</p>

            <div className="edu-institute">
              <Building2 size={15} aria-hidden="true" />
              <span>Institute of Engineering &amp; Technology, Dr. R. M. L. Avadh University, Ayodhya</span>
            </div>

            <div className="edu-bottom">
              <div className="edu-score">
                <Award size={15} aria-hidden="true" />
                <span>Aggregate Percentage</span>
                <strong>66.67%</strong>
              </div>
            </div>
          </article>

          <article className="edu-card studio-card spotlight-card">
            <div className="edu-top">
              <div className="edu-icon-box" aria-hidden="true">
                <Shield size={22} strokeWidth={1.75} />
              </div>
              <div className="edu-badges">
                <span className="edu-year">May — Jun 2024</span>
                <span className="chip">Virtual Internship</span>
              </div>
            </div>

            <h3 className="edu-degree">Ethical Hacking &amp; Penetration Testing</h3>
            <p className="edu-subject">Cybersecurity Training Program</p>

            <div className="edu-institute">
              <Building2 size={15} aria-hidden="true" />
              <span>C-DAC Noida (Centre for Development of Advanced Computing)</span>
            </div>

            <p className="edu-details">
              Practical insights into cybersecurity standards, vulnerability assessments, network
              scanning, penetration testing methodologies, and defensive security measures.
            </p>

            <div className="edu-tags">
              <span className="chip">Vulnerability Assessment</span>
              <span className="chip">Network Scanning</span>
              <span className="chip">Defensive Security</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
