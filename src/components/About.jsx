import React from 'react';
import { Languages, MapPin, Globe, Cpu } from 'lucide-react';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about-section section-padding reveal">
      <div className="container">
        <div className="section-header">
          <h2>About Me</h2>
          <p>The developer behind the code and design</p>
        </div>

        <div className="about-grid">
          {/* Summary Box */}
          <div className="about-summary-box metallic-card">
            <h3 className="about-heading">Professional Summary</h3>
            <p className="about-text">
              WordPress Developer focused on building responsive, high-performance websites using Elementor and custom CSS. 
              Proven ability to troubleshoot UI/UX issues, optimize site speed, and integrate dynamic features to deliver seamless user experiences.
            </p>
            <div className="about-meta-grid">
              <div className="meta-item">
                <MapPin className="meta-icon" size={18} />
                <span>Pratapgarh, Uttar Pradesh, India</span>
              </div>
              <div className="meta-item">
                <Globe className="meta-icon" size={18} />
                <span>Open to Remote Opportunities</span>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="about-details">
            {/* Languages card */}
            <div className="details-card metallic-card">
              <div className="card-header-icon">
                <Languages className="accent-icon" size={24} />
              </div>
              <h3>Languages</h3>
              <ul className="details-list">
                <li>
                  <span className="lang-name">Hindi</span>
                  <span className="lang-level">Native</span>
                </li>
                <li>
                  <span className="lang-name">English</span>
                  <span className="lang-level">Professional Working Proficiency</span>
                </li>
              </ul>
            </div>

            {/* Core Values / Work Ethics Card */}
            <div className="details-card metallic-card">
              <div className="card-header-icon">
                <Cpu className="accent-icon" size={24} />
              </div>
              <h3>Core Focus</h3>
              <ul className="details-list">
                <li>Clean, Structured Code</li>
                <li>Speed & SEO Optimization</li>
                <li>Figma/PSD-to-WordPress</li>
                <li>Cross-Browser Compatibility</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
