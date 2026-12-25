import { useEffect, useState } from 'react';
import { MapPin, Globe, Clock, Languages, ArrowUpRight } from 'lucide-react';
import './About.css';

const CORE_FOCUS = [
  { num: '01', label: 'Full-Stack Architecture' },
  { num: '02', label: 'Python, Django & React SPAs' },
  { num: '03', label: 'School ERP & SaaS Platforms' },
  { num: '04', label: 'REST API & Database Design' },
];

const LANGUAGES = [
  { name: 'Hindi', level: 'Native', pct: 100 },
  { name: 'English', level: 'Professional Working', pct: 85 },
];

function getISTTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'IST (UTC+5:30)';
  }
}

export default function About() {
  const [istTime, setIstTime] = useState(getISTTime);

  useEffect(() => {
    const timer = setInterval(() => setIstTime(getISTTime()), 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="about-section section-padding section-divider reveal" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">01 / About</span>
          <h2 id="about-heading">Engineering software built to scale.</h2>
          <p>The founder and developer behind the architecture, APIs, and interfaces.</p>
        </div>

        <div className="about-bento">
          {/* Primary Founder Summary Tile */}
          <article className="bento-tile bento-summary studio-card spotlight-card">
            <span className="tile-kicker">Profile</span>
            <p className="summary-lead">
              Founder &amp; CEO at{' '}
              <a
                href="https://devzuno.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                Devzuno Technologies
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>{' '}
              and Full Stack Developer focused on building scalable web applications using{' '}
              <strong>Python, Django, React, and Node.js</strong>.
            </p>
            <p className="summary-body">
              Experienced in designing AI-powered School ERP systems, restaurant booking platforms,
              and custom software architectures. Dedicated to clean coding practices, team
              leadership, and delivering reliable technology solutions that solve real operational
              problems.
            </p>

            <div className="summary-meta">
              <div className="meta-pill">
                <MapPin size={15} aria-hidden="true" />
                <span>Robertsganj, Sonbhadra, Uttar Pradesh, India</span>
              </div>
              <div className="meta-pill meta-pill-green">
                <Globe size={15} aria-hidden="true" />
                <span>Serving Clients &amp; Schools Worldwide</span>
              </div>
            </div>
          </article>

          {/* Right Stacked Column */}
          <div className="bento-side">
            {/* Core Focus List Tile */}
            <article className="bento-tile bento-focus studio-card spotlight-card">
              <span className="tile-kicker">Core Focus</span>
              <ul className="focus-list">
                {CORE_FOCUS.map((item) => (
                  <li key={item.num} className="focus-row">
                    <span className="focus-num">{item.num}</span>
                    <span className="focus-text">{item.label}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Languages & Timezone Tile */}
            <article className="bento-tile bento-meta studio-card spotlight-card">
              <div className="meta-block">
                <div className="meta-block-head">
                  <Languages size={15} aria-hidden="true" />
                  <span className="tile-kicker">Languages</span>
                </div>
                <ul className="lang-list">
                  {LANGUAGES.map((lang) => (
                    <li key={lang.name} className="lang-item">
                      <div className="lang-row">
                        <span className="lang-name">{lang.name}</span>
                        <span className="lang-level">{lang.level}</span>
                      </div>
                      <div className="lang-track" aria-hidden="true">
                        <div className="lang-fill" style={{ width: `${lang.pct}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="timezone-strip">
                <Clock size={14} aria-hidden="true" />
                <span className="tz-label">Local Time (IST)</span>
                <span className="tz-value">{istTime}</span>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
