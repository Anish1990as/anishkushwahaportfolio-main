import { ArrowRight, Mail, MapPin, Layers } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-container container">
        {/* Left - Editorial Founder Pitch */}
        <div className="hero-content">
          <div className="hero-status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>Founder &amp; CEO · Building @ Devzuno Technologies</span>
          </div>

          <h1 className="hero-title">
            <span className="hero-title-main">Anish Kushwaha</span>
            <span className="hero-title-accent">
              Websites, mobile apps, SEO &amp; AI School ERP.
            </span>
          </h1>

          <p className="hero-subtitle">
            Founder &amp; CEO at{' '}
            <a
              href="https://devzuno.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-inline-link"
            >
              Devzuno Technologies
            </a>{' '}
            <span className="hero-dot" aria-hidden="true">&middot;</span>{' '}
            <span className="hero-role-nowrap">Full Stack Developer</span>
          </p>

          <p className="hero-description">
            Leading website development, mobile app development, technical SEO, digital marketing,
            and AI School ERP solutions for schools, startups, and businesses across India - built
            with Python, Django, React, React Native, and Docker.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Let&apos;s Talk
            </a>

            <div className="hero-socials" aria-label="Social links">
              <a
                href="https://github.com/Anish1990as"
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="GitHub profile"
                title="GitHub"
              >
                <GithubIcon size={17} />
              </a>
              <a
                href="https://in.linkedin.com/in/anish-kushawaha"
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="LinkedIn profile"
                title="LinkedIn"
              >
                <LinkedinIcon size={17} />
              </a>
              <a
                href="mailto:anishkushwaha890@gmail.com"
                className="social-pill"
                aria-label="Send email"
                title="Email"
              >
                <Mail size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Grounded Proof Strip */}
          <dl className="hero-highlights">
            <div className="highlight-item">
              <dt>Flagship</dt>
              <dd>School Thinker ERP</dd>
            </div>
            <div className="highlight-item">
              <dt>Core Stack</dt>
              <dd>Python &middot; Django &middot; React</dd>
            </div>
            <div className="highlight-item">
              <dt>Education</dt>
              <dd>B.Tech IT &middot; 2025</dd>
            </div>
          </dl>
        </div>

        {/* Right - Editorial Studio Portrait Frame */}
        <div className="hero-visual">
          <div className="portrait-stage">
            <div className="portrait-ambient" aria-hidden="true" />

            <div className="portrait-frame">
              <img
                src="/anish-kushwaha.jpg"
                alt="Anish Kushwaha, Founder at Devzuno Technologies and Full Stack Developer"
                width="360"
                height="432"
                fetchPriority="high"
                decoding="async"
                className="portrait-image"
              />
              <div className="portrait-vignette" aria-hidden="true" />
            </div>

            {/* Top Floating Location Chip */}
            <div className="float-badge badge-location">
              <MapPin size={13} aria-hidden="true" />
              <span>Sonbhadra, UP &middot; India</span>
            </div>

            {/* Bottom Floating Product Card */}
            <div className="float-badge badge-focus">
              <span className="focus-icon" aria-hidden="true">
                <Layers size={16} />
              </span>
              <span className="focus-copy">
                <span className="focus-label">Currently Building</span>
                <span className="focus-value">School Thinker AI ERP</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Line */}
      <a href="#about" className="scroll-cue" aria-label="Scroll to About section">
        <span className="scroll-cue-line" aria-hidden="true" />
        <span className="scroll-cue-label">Scroll</span>
      </a>
    </section>
  );
}
