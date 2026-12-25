import { Mail, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import './Footer.css';

const FOOTER_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
];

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
            <span className="footer-name">Anish Kushwaha</span>
            <span className="footer-sub">Founder @ Devzuno Technologies · Full Stack Developer</span>
          </div>

          <ul className="footer-nav">
            {FOOTER_LINKS.map((link) => (
              <li key={link.name}>
                <a href={link.href}>{link.name}</a>
              </li>
            ))}
          </ul>

          <div className="footer-socials" aria-label="Social links">
            <a
              href="https://github.com/Anish1990as"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="GitHub"
            >
              <GithubIcon size={17} />
            </a>
            <a
              href="https://in.linkedin.com/in/anish-kushawaha"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-btn"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={17} />
            </a>
            <a
              href="mailto:anishkushwaha890@gmail.com"
              className="footer-social-btn"
              aria-label="Email"
            >
              <Mail size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {currentYear} Anish Kushwaha. All rights reserved.{' '}
            <span className="footer-credit">
              Designed by{' '}
              <a href="https://devzuno.com" target="_blank" rel="noopener noreferrer">
                Devzuno Technologies Pvt. Ltd.
              </a>
            </span>
          </p>

          <a href="#home" onClick={scrollToTop} className="back-to-top" aria-label="Back to top">
            <span>Back to top</span>
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
