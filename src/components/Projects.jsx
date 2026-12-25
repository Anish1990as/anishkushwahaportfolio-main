import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  X,
  CheckCircle2,
  Users,
  CalendarCheck,
  CreditCard,
  BookOpen,
  Bus,
  Utensils,
  ShieldCheck,
  PlayCircle,
  ClipboardCheck,
  LayoutDashboard,
} from 'lucide-react';
import { AppLink } from './Router';
import { PROJECTS as PROJECTS_DATA } from '../data/siteData';
import './Projects.css';

function SchoolThinkerPreview() {
  const modules = [
    { icon: Users, label: 'Admissions', state: 'Automated' },
    { icon: CalendarCheck, label: 'Attendance', state: 'Live Sync' },
    { icon: CreditCard, label: 'Fees & Billing', state: 'Managed' },
    { icon: BookOpen, label: 'Examinations', state: 'Scheduled' },
    { icon: Bus, label: 'Transport', state: 'Tracked' },
  ];

  return (
    <div className="mockup-shell mockup-erp" aria-hidden="true">
      <div className="mockup-topbar">
        <div className="mockup-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="mockup-url">app.schoolthinker / dashboard</span>
        <span className="mockup-live">
          <span className="mockup-live-dot" />
          Live
        </span>
      </div>

      <div className="erp-body">
        <div className="erp-sidebar">
          <div className="erp-brand">
            <LayoutDashboard size={13} />
            <span>ERP Core</span>
          </div>
          <div className="erp-nav-item is-on" />
          <div className="erp-nav-item" />
          <div className="erp-nav-item" />
          <div className="erp-nav-item" />
          <div className="erp-nav-item" />
        </div>

        <div className="erp-main">
          <div className="erp-heading-row">
            <span className="erp-title">Operations Overview</span>
            <span className="erp-pill">AI Enabled</span>
          </div>
          <div className="erp-module-list">
            {modules.map(({ icon: Icon, label, state }) => (
              <div key={label} className="erp-module-row">
                <span className="erp-module-left">
                  <Icon size={13} />
                  <span>{label}</span>
                </span>
                <span className="erp-module-state">{state}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RestaurantPreview() {
  const slots = ['6:30 PM', '7:30 PM', '8:15 PM', '9:00 PM'];
  return (
    <div className="mockup-shell mockup-compact" aria-hidden="true">
      <div className="mockup-topbar">
        <div className="mockup-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="mockup-url">Reserve Table</span>
        <Utensils size={12} className="mockup-icon-muted" />
      </div>
      <div className="booking-body">
        <div className="booking-slots">
          {slots.map((slot, i) => (
            <span key={slot} className={`booking-slot ${i === 1 ? 'is-selected' : ''}`}>
              {slot}
            </span>
          ))}
        </div>
        <div className="booking-summary-row">
          <span className="booking-secure">
            <ShieldCheck size={13} />
            <span>Payment Gateway Verified</span>
          </span>
          <span className="booking-tag">Admin Sync</span>
        </div>
      </div>
    </div>
  );
}

function LmsPreview() {
  const items = [
    { icon: PlayCircle, label: 'Video Lectures', width: '82%' },
    { icon: ClipboardCheck, label: 'Custom Quizzes', width: '64%' },
    { icon: BookOpen, label: 'Course Progress', width: '90%' },
  ];
  return (
    <div className="mockup-shell mockup-compact" aria-hidden="true">
      <div className="mockup-topbar">
        <div className="mockup-dots">
          <span />
          <span />
          <span />
        </div>
        <span className="mockup-url">Student Portal</span>
        <BookOpen size={12} className="mockup-icon-muted" />
      </div>
      <div className="lms-body">
        {items.map(({ icon: Icon, label, width }) => (
          <div key={label} className="lms-row">
            <div className="lms-row-head">
              <span className="lms-row-left">
                <Icon size={13} />
                <span>{label}</span>
              </span>
              <span className="lms-row-meta">{width}</span>
            </div>
            <div className="lms-track">
              <div className="lms-fill" style={{ width }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    if (!activeProject) {
      document.body.classList.remove('body-no-scroll');
      return;
    }
    document.body.classList.add('body-no-scroll');

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.classList.remove('body-no-scroll');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject]);

  const featured = PROJECTS_DATA[0];
  const secondary = PROJECTS_DATA.slice(1);

  return (
    <section
      id="projects"
      className="projects-section section-padding section-divider reveal"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">04 / Selected Work</span>
          <h2 id="projects-heading">Systems &amp; products I&apos;ve shipped.</h2>
          <p>
            Flagship SaaS architecture and full-stack platforms built for real-world operations.
          </p>
        </div>

        {/* Flagship Full-Width Case Study */}
        <article className="project-featured studio-card spotlight-card">
          <div className="featured-copy">
            <div className="project-meta-row">
              <span className="project-index">{featured.index}</span>
              <span className="chip chip-accent">{featured.category}</span>
            </div>

            <h3 className="featured-title">{featured.title}</h3>
            <p className="featured-subtitle">{featured.subtitle}</p>
            <p className="featured-desc">{featured.description}</p>

            <div className="project-tech">
              {featured.tech.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', alignItems: 'center', marginTop: 10 }}>
              <button
                type="button"
                className="project-open-btn"
                style={{ marginTop: 0 }}
                onClick={() => setActiveProject(featured)}
              >
                <span>Quick Preview</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <AppLink to={featured.path} className="project-open-btn" style={{ marginTop: 0 }}>
                <span>Full Case Study</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </AppLink>
            </div>
          </div>

          <div className="featured-preview">
            <SchoolThinkerPreview />
          </div>
        </article>

        {/* Secondary Side-by-Side Showcase */}
        <div className="projects-secondary-grid">
          {secondary.map((project) => (
            <article key={project.slug} className="project-card studio-card spotlight-card">
              <div className="card-preview-area">
                {project.slug === 'restaurant-booking' ? <RestaurantPreview /> : <LmsPreview />}
              </div>

              <div className="card-body">
                <div className="project-meta-row">
                  <span className="project-index">{project.index}</span>
                  <span className="project-category">{project.category}</span>
                </div>

                <h3 className="card-title">{project.title}</h3>
                <p className="card-desc">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', marginTop: 10 }}>
                  <button
                    type="button"
                    className="project-open-btn"
                    style={{ marginTop: 0 }}
                    onClick={() => setActiveProject(project)}
                  >
                    <span>Quick Preview</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </button>
                  <AppLink to={project.path} className="project-open-btn" style={{ marginTop: 0 }}>
                    <span>Full Case Study</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </AppLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Case Study Modal (portaled to body to escape section transform/z-index) */}
      {activeProject &&
        createPortal(
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            onClick={() => setActiveProject(null)}
          >
            <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
              <div className="modal-head">
                <div>
                  <span className="chip chip-accent">{activeProject.category}</span>
                  <h3 id="modal-project-title" className="modal-title">
                    {activeProject.title}
                  </h3>
                  <p className="modal-role">{activeProject.role}</p>
                </div>

                <button
                  type="button"
                  className="modal-close"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="modal-body">
                <p className="modal-summary">{activeProject.summary}</p>

                <div className="modal-section">
                  <span className="modal-kicker">Key Modules &amp; Contributions</span>
                  <ul className="modal-list">
                    {activeProject.highlights.map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={16} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="modal-section">
                  <span className="modal-kicker">Technology Stack</span>
                  <div className="project-tech">
                    {activeProject.tech.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setActiveProject(null)}
                >
                  Close
                </button>
                <AppLink
                  to={activeProject.path}
                  className="btn btn-secondary"
                  onClick={() => setActiveProject(null)}
                >
                  <span>Full Case Study</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </AppLink>
                <AppLink
                  to="/#contact"
                  className="btn btn-primary"
                  onClick={() => setActiveProject(null)}
                >
                  <span>Discuss Similar</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </AppLink>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
