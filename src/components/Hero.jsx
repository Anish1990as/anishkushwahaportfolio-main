import React from 'react';
import { ArrowDown, Mail, MapPin } from 'lucide-react';
import './Hero.css';
import avatarImg from '../assets/Avatar.webp';

const Github = (props) => (
  <svg
    viewBox="0 0 24 24"
    width={props.size || 24}
    height={props.size || 24}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props) => (
  <svg
    viewBox="0 0 24 24"
    width={props.size || 24}
    height={props.size || 24}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      {/* Animated Glowing Orbs in Background */}
      <div className="bg-glow bg-glow-blue"></div>
      <div className="bg-glow bg-glow-teal"></div>

      <div className="hero-container container">
        {/* Left column - Intro and CTA */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-glow"></span>
            <span className="badge-text">Available for Freelance & Full-time</span>
          </div>
          
          <h1 className="hero-title">
            Hi, I'm <span className="highlight-text">Anish Kushwaha</span>
          </h1>
          
          <h2 className="hero-subtitle">
            Founder @ Devzuno Technologies <span className="subtitle-divider">|</span> Full Stack Developer
          </h2>

          <div className="hero-location">
            <MapPin size={16} />
            <span>Robertsganj, Sonbhadra, Uttar Pradesh, India</span>
          </div>
          
          <p className="hero-description">
            I build scalable full-stack web applications and AI-powered School ERP solutions. 
            Specializing in Python, Django, React, React Native, and modern cloud deployment architectures.
          </p>

          <div className="hero-ctas">
            <a href="#projects" className="btn btn-primary">
              View Projects
            </a>
            <a href="#contact" className="btn btn-secondary">
              Let's Talk
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/Anish1990as" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="GitHub">
              <Github size={20} />
            </a>
            <a href="https://in.linkedin.com/in/anish-kushawaha" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href="mailto:anishkushwaha890@gmail.com" className="social-icon-btn" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Right column - 3D Elements & Avatar */}
        <div className="hero-graphics">
          {/* Floating 3D Geometric CSS Elements */}
          <div className="geom-shape shape-sphere"></div>
          <div className="geom-shape shape-cube"></div>
          <div className="geom-shape shape-torus"></div>
          
          <div className="avatar-wrapper">
            <div className="avatar-glow-ring"></div>
            <div className="avatar-frame">
              <img 
                src={avatarImg} 
                alt="Anish Kushwaha Portrait" 
                className="avatar-image"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Downward bouncing scroll cue */}
      <a href="#about" className="scroll-indicator" aria-label="Scroll to About section">
        <span className="scroll-text">Scroll Down</span>
        <ArrowDown className="scroll-arrow" size={18} />
      </a>
    </section>
  );
}
