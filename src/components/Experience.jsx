import React, { useState } from 'react';
import { Calendar, Briefcase, MapPin } from 'lucide-react';
import './Experience.css';

export default function Experience() {
  const [activeItem, setActiveItem] = useState(null);

  const experienceData = [
    {
      id: 1,
      role: 'WordPress Developer',
      company: 'Webvoom Pvt. Ltd.',
      location: 'Lucknow',
      period: 'April 2026 - PRESENT',
      type: 'Full-time',
      details: 'Converted Figma/PSD designs into fully responsive WordPress sites and integrated third-party APIs and payment gateways. Optimized site speed, security, and SEO performance while resolving critical bugs and handling live client updates.'
    },
    {
      id: 2,
      role: 'Jr. Developer',
      company: 'Vollywide Media',
      location: 'Hyderabad (Remote)',
      period: 'December 2025 - March 2026',
      type: 'Remote',
      details: 'Built and maintained responsive WordPress sites using Elementor and custom CSS, while optimizing performance and resolving critical UI/UX issues.'
    },
    {
      id: 3,
      role: 'Software Developer Trainee',
      company: 'White Soft Info',
      location: 'Lucknow (Remote)',
      period: 'June 2025 - November 2025',
      type: 'Trainee / Remote',
      details: 'Developed and updated fully responsive WordPress sites using Elementor, HTML, CSS, and basic PHP.'
    }
  ];

  return (
    <section id="experience" className="experience-section section-padding reveal">
      <div className="container">
        <div className="section-header">
          <h2>Professional Journey</h2>
          <p>A timeline of my professional roles and hands-on software development experience</p>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>
          
          {experienceData.map((exp, index) => (
            <div 
              key={exp.id} 
              className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'} ${activeItem === exp.id ? 'active' : ''}`}
              onMouseEnter={() => setActiveItem(exp.id)}
              onMouseLeave={() => setActiveItem(null)}
            >
              {/* Timeline Center Dot */}
              <div className="timeline-dot-wrapper">
                <div className="timeline-dot">
                  <Briefcase size={16} />
                </div>
              </div>

              {/* Timeline Card Content */}
              <div className="timeline-card-wrapper">
                <div className="timeline-card metallic-card">
                  <div className="timeline-card-header">
                    <span className="job-period">
                      <Calendar size={14} />
                      {exp.period}
                    </span>
                    <span className="job-type">{exp.type}</span>
                  </div>

                  <h3 className="job-title">{exp.role}</h3>
                  <h4 className="job-company">{exp.company}</h4>

                  <div className="job-location">
                    <MapPin size={14} />
                    <span>{exp.location}</span>
                  </div>

                  <p className="job-details">{exp.details}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
