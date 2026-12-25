import { Mail, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { AppLink } from './Router';
import { SITE, SERVICES } from '../data/siteData';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-section">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-name">{SITE.name}</span>
            <span className="footer-sub">Founder @ Devzuno Technologies · Full Stack Developer</span>
          </div>

          <ul className="footer-nav" aria-label="Services">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <AppLink to={s.path}>{s.shortTitle}</AppLink>
              </li>
            ))}
            <li>
              <AppLink to="/blog/">Blog</AppLink>
            </li>
            <li>
              <AppLink to="/#contact">Contact</AppLink>
            </li>
          </ul>

          <div className="footer-socials" aria-label="Social links">
            <a
              href={SITE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="GitHub"
            >
              <GithubIcon size={17} />
            </a>
            <a
              href={SITE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={17} />
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="footer-social-btn"
              aria-label="Email"
            >
              <Mail size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {currentYear} {SITE.name}. All rights reserved.{' '}
            <span className="footer-credit">
              Designed by{' '}
              <a href={SITE.companyUrl} target="_blank" rel="noopener noreferrer">
                {SITE.brand}
              </a>
            </span>
          </p>

          <a href="#top" onClick={scrollToTop} className="back-to-top" aria-label="Back to top">
            <span>Back to top</span>
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
