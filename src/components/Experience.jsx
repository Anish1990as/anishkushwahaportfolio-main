import { MapPin, ArrowUpRight } from 'lucide-react';
import './Experience.css';

const EXPERIENCE_DATA = [
  {
    id: 1,
    current: true,
    role: 'Founder & CEO',
    company: 'Devzuno Technologies Pvt. Ltd.',
    companyUrl: 'https://devzuno.com',
    location: 'India (On-site)',
    period: 'Jan 2026 — Present',
    type: 'Full-time',
    details:
      'Building School Thinker, an AI-powered School ERP platform to automate admissions, attendance, fees, examinations, transport, and hostel operations. Leading product development, technical architecture, and cloud deployment using Python, Django, React, React Native, Node.js, and Docker.',
    tags: ['Python', 'Django', 'React', 'React Native', 'Node.js', 'Docker'],
  },
  {
    id: 2,
    current: false,
    role: 'Python Developer',
    company: '',
    location: 'Kerala, India (Remote)',
    period: 'Aug 2025 — Nov 2025',
    type: 'Internship',
    details:
      'Developed scalable web applications using Python and React. Designed and implemented a comprehensive Restaurant Booking System with secure payment gateway integration, user registration, and an admin dashboard. Built RESTful APIs using Django.',
    tags: ['Python', 'Django', 'React', 'REST APIs', 'Payments'],
  },
  {
    id: 3,
    current: false,
    role: 'Summer Trainee',
    company: 'Techpile Technology Pvt. Ltd.',
    location: 'Lucknow, Uttar Pradesh, India',
    period: 'Jul 2024 — Aug 2025',
    type: 'Apprenticeship',
    details:
      'Gained hands-on experience in web development using HTML, CSS, and Django. Collaborated with team members to design and build a Learning Management System (LMS) project.',
    tags: ['Django', 'HTML5', 'CSS3', 'LMS'],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="experience-section section-padding section-divider reveal"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">05 / Experience</span>
          <h2 id="experience-heading">Career &amp; leadership timeline.</h2>
          <p>A chronological record of founder leadership and hands-on engineering roles.</p>
        </div>

        <div className="exp-ledger">
          {EXPERIENCE_DATA.map((exp) => (
            <article key={exp.id} className={`exp-row ${exp.current ? 'is-current' : ''}`}>
              {/* Left Date / Meta Column */}
              <div className="exp-meta">
                <div className="exp-period-wrap">
                  {exp.current && <span className="status-dot" aria-hidden="true" />}
                  <span className="exp-period">{exp.period}</span>
                </div>
                <span className="exp-type">{exp.type}</span>
              </div>

              {/* Hairline Spine */}
              <div className="exp-spine" aria-hidden="true">
                <span className="exp-node" />
              </div>

              {/* Right Content Card */}
              <div className="exp-card studio-card spotlight-card">
                <div className="exp-card-head">
                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
                    {exp.company && (
                      <p className="exp-company">
                        {exp.companyUrl ? (
                          <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer">
                            <span>{exp.company}</span>
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </a>
                        ) : (
                          exp.company
                        )}
                      </p>
                    )}
                  </div>

                  <span className="exp-location">
                    <MapPin size={13} aria-hidden="true" />
                    <span>{exp.location}</span>
                  </span>
                </div>

                <p className="exp-details">{exp.details}</p>

                <div className="exp-tags">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
