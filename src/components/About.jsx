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
              Founder & CEO at Devzuno Technologies and Full Stack Developer focused on building scalable web applications using Python, Django, React, and Node.js. 
              Experienced in designing AI-powered School ERP systems, restaurant booking platforms, and custom software architectures. Dedicated to clean coding practices, team leadership, and delivering reliable tech solutions.
            </p>
            <div className="about-meta-grid">
              <div className="meta-item">
                <MapPin className="meta-icon" size={18} />
                <span>Robertsganj, Sonbhadra, Uttar Pradesh, India</span>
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
                <li>Full-Stack Architecture</li>
                <li>Python, Django & React SPAs</li>
                <li>School ERP & SaaS Development</li>
                <li>REST API & Database Design</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
