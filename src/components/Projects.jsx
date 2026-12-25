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
import './Projects.css';

const PROJECTS_DATA = [
  {
    id: 'school-thinker',
    index: '01',
    featured: true,
    category: 'Flagship SaaS · AI School ERP',
    title: 'School Thinker',
    subtitle: 'AI-powered School ERP Platform',
    role: 'Founder & Lead Architect · Devzuno Technologies',
    description:
      'Designed and built an AI-powered School ERP platform to automate admissions, attendance, fees, examinations, transport, and hostel operations across web and mobile.',
    summary:
      'Led end-to-end product development, modular system architecture, relational database schema design, REST APIs, and containerized cloud deployment for Devzuno Technologies.',
    highlights: [
      'Automated workflows for admissions, attendance, fee management, and exams',
      'Transport and hostel management modules built inside a unified platform',
      'Cross-platform web and mobile experience powered by React and React Native',
      'Dockerized Django backend with PostgreSQL and AWS cloud infrastructure',
    ],
    tech: ['Python', 'Django', 'React.js', 'React Native', 'PostgreSQL', 'Docker', 'AWS'],
  },
  {
    id: 'restaurant-booking',
    index: '02',
    featured: false,
    category: 'Full-Stack Web Platform',
    title: 'Restaurant Booking System',
    subtitle: 'Reservations, Payments & Admin Panel',
    role: 'Python Developer Intern',
    description:
      'Engineered a full-featured booking platform with user registration, secure table reservations, active payment gateway integration, and a comprehensive admin management panel.',
    summary:
      'Built during a remote Python Developer internship to streamline table reservations with RESTful Django APIs, React client workflows, and reliable payment confirmation.',
    highlights: [
      'User registration, authentication, and real-time table reservation flow',
      'Secure payment gateway integration with booking confirmation',
      'Admin dashboard for managing reservations, availability, and operations',
      'RESTful backend APIs with SQL database design and unit testing',
    ],
    tech: ['Python', 'React.js', 'Django/Flask', 'REST APIs', 'SQL', 'Unit Testing'],
  },
  {
    id: 'lms',
    index: '03',
    featured: false,
    category: 'EdTech Web Application',
    title: 'Learning Management System (LMS)',
    subtitle: 'Courses, Quizzes & Progress Tracking',
    role: 'Summer Trainee · Techpile Technology',
    description:
      'Collaborated on developing a robust Learning Management System for student course management, featuring custom quizzes, video lectures, and student progress tracking.',
    summary:
      'Designed and shipped collaboratively using Django and modern web fundamentals to give students a structured learning flow with interactive assessments.',
    highlights: [
      'Structured course catalog and video lecture delivery experience',
      'Custom quiz workflows for evaluating student understanding',
      'Progress tracking dashboard helping students follow course completion',
      'Responsive frontend built with HTML5, CSS3, JavaScript, and Bootstrap',
    ],
    tech: ['Django', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Git'],
  },
];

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

            <button
              type="button"
              className="project-open-btn"
              onClick={() => setActiveProject(featured)}
            >
              <span>Inspect Case Study</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="featured-preview">
            <SchoolThinkerPreview />
          </div>
        </article>

        {/* Secondary Side-by-Side Showcase */}
        <div className="projects-secondary-grid">
          {secondary.map((project) => (
            <article key={project.id} className="project-card studio-card spotlight-card">
              <div className="card-preview-area">
                {project.id === 'restaurant-booking' ? <RestaurantPreview /> : <LmsPreview />}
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

                <button
                  type="button"
                  className="project-open-btn"
                  onClick={() => setActiveProject(project)}
                >
                  <span>Inspect Details</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </button>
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
                <a
                  href="#contact"
                  className="btn btn-primary"
                  onClick={() => setActiveProject(null)}
                >
                  <span>Discuss a Similar Project</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
