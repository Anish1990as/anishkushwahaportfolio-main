import React from 'react';
import { GraduationCap, Shield, Calendar, Award, School } from 'lucide-react';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="education-section section-padding reveal">
      <div className="container">
        <div className="section-header">
          <h2>Education & Credentials</h2>
          <p>My academic foundation and specialized training programs</p>
        </div>

        <div className="education-grid">
          {/* Degree Card */}
          <div className="edu-card metallic-card">
            <div className="edu-icon-wrapper">
              <GraduationCap className="edu-icon" size={28} />
            </div>
            
            <div className="edu-header">
              <span className="edu-year">
                <Calendar size={14} />
                2021 - 2025
              </span>
              <span className="edu-tag">B.Tech</span>
            </div>

            <h3 className="edu-degree">Bachelor of Technology (B.Tech)</h3>
            <h4 className="edu-subject">Information Technology</h4>
            
            <div className="edu-institute">
              <School size={16} />
              <span>Institute of Engineering & Technology, Dr. R. M. L. Avadh University, Ayodhya</span>
            </div>

            <div className="edu-performance">
              <Award className="score-icon" size={16} />
              <span>Percentage: <strong>66.67%</strong></span>
            </div>
          </div>

          {/* Internship Card */}
          <div className="edu-card metallic-card">
            <div className="edu-icon-wrapper">
              <Shield className="edu-icon" size={28} />
            </div>

            <div className="edu-header">
              <span className="edu-year">
                <Calendar size={14} />
                May 2024 - June 2024
              </span>
              <span className="edu-tag">Internship</span>
            </div>

            <h3 className="edu-degree">Ethical Hacking & Penetration Testing</h3>
            <h4 className="edu-subject">Virtual Internship</h4>
            
            <div className="edu-institute">
              <School size={16} />
              <span>C-DAC Noida (Centre for Development of Advanced Computing)</span>
            </div>

            <p className="edu-details">
              Gained practical insights into cyber security standards, vulnerability assessments, network scanning, 
              penetration testing methodologies, and defensive security measures.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
