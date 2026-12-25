import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { AppLink } from './Router';
import { useRoute } from './routeContext';
import { SITE } from '../data/siteData';
import './Navbar.css';

const NAV_LINKS = [
  { name: 'About', href: '/#about', index: '01', match: 'about' },
  { name: 'Services', href: '/#services', index: '02', match: 'services' },
  { name: 'Projects', href: '/#projects', index: '03', match: 'projects' },
  { name: 'Experience', href: '/#experience', index: '04', match: 'experience' },
  { name: 'Blog', href: '/blog/', index: '05', match: 'blog' },
];

export default function Navbar() {
  const { route } = useRoute();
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
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      if (route.type !== 'home') return;

      const sections = ['home', 'about', 'services', 'skills', 'projects', 'experience', 'education', 'journal', 'faq', 'contact'];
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
  }, [route.type]);

  const handleLinkClick = () => setIsOpen(false);

  const isNavActive = (match) => {
    if (match === 'blog') return route.type === 'blog-index' || route.type === 'blog-post';
    if (match === 'services') return route.type === 'service' || (route.type === 'home' && activeSection === 'services');
    if (match === 'projects') return route.type === 'project' || (route.type === 'home' && activeSection === 'projects');
    return route.type === 'home' && activeSection === match;
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="navbar container" aria-label="Primary navigation">
        <AppLink to="/" className="brand-link" onClick={handleLinkClick}>
          <img
            src="/anish-kushwaha.jpg"
            alt={SITE.name}
            width="34"
            height="34"
            decoding="async"
            className="brand-avatar"
          />
          <span className="brand-text">
            <span className="brand-name">{SITE.name}</span>
            <span className="brand-role">Devzuno</span>
          </span>
        </AppLink>

        {/* Centered Floating Glass Nav Capsule */}
        <ul className="nav-capsule">
          {NAV_LINKS.map((link) => (
            <li key={link.name}>
              <AppLink
                to={link.href}
                className={`nav-pill ${isNavActive(link.match) ? 'is-active' : ''}`}
              >
                {link.name}
              </AppLink>
            </li>
          ))}
        </ul>

        {/* Right CTA */}
        <div className="nav-actions">
          <AppLink
            to="/#contact"
            className={`nav-cta ${route.type === 'home' && activeSection === 'contact' ? 'is-active' : ''}`}
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </AppLink>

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
              <AppLink
                to={link.href}
                className={`drawer-link ${isNavActive(link.match) ? 'is-active' : ''}`}
                onClick={handleLinkClick}
              >
                <span className="drawer-index">{link.index}</span>
                <span>{link.name}</span>
              </AppLink>
            </li>
          ))}
          <li>
            <AppLink
              to="/#contact"
              className={`drawer-link ${route.type === 'home' && activeSection === 'contact' ? 'is-active' : ''}`}
              onClick={handleLinkClick}
            >
              <span className="drawer-index">06</span>
              <span>Contact</span>
            </AppLink>
          </li>
        </ul>

        <div className="drawer-footer">
          <a href={`mailto:${SITE.email}`} className="drawer-email">
            <Mail size={15} aria-hidden="true" />
            <span>{SITE.email}</span>
          </a>
          <div className="drawer-socials">
            <a href={SITE.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubIcon size={18} />
            </a>
            <a href={SITE.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedinIcon size={18} />
            </a>
          </div>
        </div>
      </aside>
    </header>
  );
}
