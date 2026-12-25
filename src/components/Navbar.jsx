import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import './Navbar.css';

const NAV_LINKS = [
  { name: 'About', href: '#about', index: '01' },
  { name: 'Services', href: '#services', index: '02' },
  { name: 'Projects', href: '#projects', index: '03' },
  { name: 'Experience', href: '#experience', index: '04' },
  { name: 'FAQ', href: '#faq', index: '05' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('body-no-scroll');
    } else {
      document.body.classList.remove('body-no-scroll');
    }
    return () => document.body.classList.remove('body-no-scroll');
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const sections = ['home', 'about', 'services', 'skills', 'projects', 'experience', 'education', 'faq', 'contact'];

    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const scrollPosition = window.scrollY + 180;
      let current = 'home';

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && scrollPosition >= el.offsetTop) {
          current = section;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => setIsOpen(false);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="navbar container" aria-label="Primary navigation">
        <a href="#home" className="brand-link" onClick={handleLinkClick}>
          <img
            src="/anish-kushwaha.jpg"
            alt="Anish Kushwaha"
            width="34"
            height="34"
            decoding="async"
            className="brand-avatar"
          />
          <span className="brand-text">
            <span className="brand-name">Anish Kushwaha</span>
            <span className="brand-role">Devzuno</span>
          </span>
        </a>

        {/* Centered Floating Glass Nav Capsule */}
        <ul className="nav-capsule">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`nav-pill ${isActive ? 'is-active' : ''}`}
                >
                  {link.name}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA */}
        <div className="nav-actions">
          <a
            href="#contact"
            className={`nav-cta ${activeSection === 'contact' ? 'is-active' : ''}`}
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>

          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-drawer"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Overlay & Drawer */}
      <div
        className={`mobile-overlay ${isOpen ? 'is-open' : ''}`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      <aside
        id="mobile-drawer"
        className={`mobile-drawer ${isOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
      >
        <div className="drawer-head">
          <span className="drawer-eyebrow">Navigation</span>
        </div>

        <ul className="drawer-links">
          {NAV_LINKS.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className={`drawer-link ${activeSection === link.href.slice(1) ? 'is-active' : ''}`}
                onClick={handleLinkClick}
              >
                <span className="drawer-index">{link.index}</span>
                <span>{link.name}</span>
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className={`drawer-link ${activeSection === 'contact' ? 'is-active' : ''}`}
              onClick={handleLinkClick}
            >
              <span className="drawer-index">06</span>
              <span>Contact</span>
            </a>
          </li>
        </ul>

        <div className="drawer-footer">
          <a href="mailto:anishkushwaha890@gmail.com" className="drawer-email">
            <Mail size={15} aria-hidden="true" />
            <span>anishkushwaha890@gmail.com</span>
          </a>
          <div className="drawer-socials">
            <a href="https://github.com/Anish1990as" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubIcon size={18} />
            </a>
            <a href="https://in.linkedin.com/in/anish-kushawaha" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedinIcon size={18} />
            </a>
          </div>
        </div>
      </aside>
    </header>
  );
}
