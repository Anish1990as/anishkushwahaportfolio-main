import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, Layers } from 'lucide-react';
import { AppLink } from '../components/Router';
import { getServiceBySlug, getBlogBySlug } from '../data/siteData';
import './Pages.css';

export default function ProjectPage({ project }) {
  const relatedServices = project.relatedServices.map(getServiceBySlug).filter(Boolean);
  const relatedBlogs = project.relatedBlogs.map(getBlogBySlug).filter(Boolean);

  return (
    <div className="page-shell">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <AppLink to="/">Home</AppLink>
          <ChevronRight size={13} aria-hidden="true" />
          <AppLink to="/#projects">Projects</AppLink>
          <ChevronRight size={13} aria-hidden="true" />
          <span className="crumb-current">{project.title}</span>
        </nav>

        <header className="page-hero">
          <span className="section-eyebrow">{project.category}</span>
          <h1 className="page-title">{project.title}</h1>
          <p className="page-lead">{project.summary}</p>
        </header>

        <div className="case-meta-strip studio-card">
          <span>
            Role: <strong>{project.role}</strong>
          </span>
          <span>
            Timeline: <strong>{project.period}</strong>
          </span>
          <span>
            Stack: <strong>{project.tech.slice(0, 4).join(', ')}</strong>
          </span>
        </div>

        <section className="case-split" aria-label="Problem and Solution">
          <article className="case-card studio-card">
            <span className="case-kicker">The Problem</span>
            <h2>Operational Challenge</h2>
            <p>{project.challenge}</p>
          </article>

          <article className="case-card studio-card">
            <span className="case-kicker">The Solution</span>
            <h2>Engineered Approach</h2>
            <p>{project.solution}</p>
          </article>
        </section>

        <section className="page-block case-split" aria-label="Modules and Architecture">
          <article className="case-card studio-card">
            <span className="case-kicker">Key Modules</span>
            <h2>Core Capabilities</h2>
            <ul className="case-list">
              {project.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="case-card studio-card">
            <span className="case-kicker">System Design</span>
            <h2>Architecture Notes</h2>
            <ul className="case-list">
              {project.architecture.map((item) => (
                <li key={item}>
                  <Layers size={16} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section className="page-block" aria-labelledby="stack-heading">
          <h2 id="stack-heading" className="page-block-title">
            Technology Stack
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {project.tech.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </section>

        <section className="page-block" aria-labelledby="related-heading">
          <h2 id="related-heading" className="page-block-title">
            Related Services &amp; Guides
          </h2>
          <div className="related-grid">
            {relatedServices.map((s) => (
              <AppLink key={s.slug} to={s.path} className="related-card studio-card">
                <span className="case-kicker">Service</span>
                <h3>{s.shortTitle}</h3>
                <p>{s.headline}</p>
                <span className="related-cta">
                  Explore Service <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </AppLink>
            ))}
            {relatedBlogs.map((post) => (
              <AppLink key={post.slug} to={post.path} className="related-card studio-card">
                <span className="case-kicker">{post.category}</span>
                <h3>{post.title}</h3>
                <p>{post.readTime}</p>
                <span className="related-cta">
                  Read Guide <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </AppLink>
            ))}
          </div>
        </section>

        <div className="page-cta-box studio-card">
          <div>
            <h2>Need a similar system built?</h2>
            <p>
              Let&apos;s plan a scalable web, mobile, or ERP architecture around your workflow.
            </p>
          </div>
          <AppLink to="/#contact" className="btn btn-primary">
            <span>Discuss Your Project</span>
            <ArrowRight size={16} aria-hidden="true" />
          </AppLink>
        </div>
      </div>
    </div>
  );
}
