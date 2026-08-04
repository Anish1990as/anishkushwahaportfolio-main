import React, { useState } from 'react';
import { Calendar, Briefcase, MapPin } from 'lucide-react';
import './Experience.css';

export default function Experience() {
  const [activeItem, setActiveItem] = useState(null);

  const experienceData = [
    {
      id: 1,
      role: 'Founder & CEO',
      company: 'Devzuno Technologies Pvt. Ltd.',
      location: 'India (On-site)',
      period: 'Jan 2026 - PRESENT',
      type: 'Full-time',
      details: 'Building School Thinker, an AI-powered School ERP platform to automate admissions, attendance, fees, examinations, transport, and hostel operations. Led product development, technical architecture, and cloud deployment using Python, Django, React, React Native, Node.js, and Docker.'
    },
    {
      id: 2,
      role: 'Python Developer',
      company: '',
      location: 'Kerala, India (Remote)',
      period: 'August 2025 - November 2025',
      type: 'Internship',
      details: 'Developed scalable web applications using Python and React. Designed and implemented a comprehensive Restaurant Booking System with secure payment gateway integration, user registration, and an admin dashboard. Built RESTful APIs using Django.'
    },
    {
      id: 3,
      role: 'Summer Trainee',
      company: 'Techpile Technology Pvt. Ltd.',
      location: 'Lucknow, Uttar Pradesh, India',
      period: 'July 2024 - August 2025',
      type: 'Apprenticeship / On-site',
      details: 'Gained hands-on experience in web development using HTML, CSS, and Django. Collaborated with team members to design and build a Learning Management System (LMS) project.'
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
                  {exp.company && <h4 className="job-company">{exp.company}</h4>}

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
