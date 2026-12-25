import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, MapPin } from 'lucide-react';
import { AppLink } from '../components/Router';
import { SITE, getProjectBySlug, getBlogBySlug } from '../data/siteData';
import './Pages.css';

export default function ServicePage({ service }) {
  const relatedProjects = service.relatedProjects.map(getProjectBySlug).filter(Boolean);
  const relatedBlogs = service.relatedBlogs.map(getBlogBySlug).filter(Boolean);

  return (
    <div className="page-shell">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <AppLink to="/">Home</AppLink>
          <ChevronRight size={13} aria-hidden="true" />
          <AppLink to="/#services">Services</AppLink>
          <ChevronRight size={13} aria-hidden="true" />
          <span className="crumb-current">{service.shortTitle}</span>
        </nav>

        <header className="page-hero">
          <span className="section-eyebrow">{service.eyebrow}</span>
          <h1 className="page-title">{service.headline}</h1>
          <p className="page-lead">{service.intro}</p>
          <div className="page-hero-actions">
            <AppLink to="/#contact" className="btn btn-primary">
              <span>Start a Conversation</span>
              <ArrowRight size={16} aria-hidden="true" />
            </AppLink>
            <a href={`tel:${SITE.phoneHref}`} className="btn btn-secondary">
              Call {SITE.phone}
            </a>
          </div>
        </header>

        <section className="page-block" aria-labelledby="deliverables-title">
          <h2 id="deliverables-title" className="page-block-title">
            What&apos;s Included
          </h2>
          <div className="deliverables-grid">
            {service.deliverables.map((item) => (
              <div key={item} className="deliverable-card studio-card">
                <CheckCircle2 size={18} aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="page-block" aria-labelledby="process-title">
          <h2 id="process-title" className="page-block-title">
            How We Work
          </h2>
          <div className="process-grid">
            {service.process.map((step) => (
              <article key={step.step} className="process-card studio-card">
                <span className="process-step">Step {step.step}</span>
                <h3>{step.title}</h3>
                <p>{step.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="page-block" aria-labelledby="tech-title">
          <h2 id="tech-title" className="page-block-title">
            Tools &amp; Technologies
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {service.tech.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </section>

        <section className="page-block" aria-labelledby="areas-title">
          <h2 id="areas-title" className="page-block-title">
            Service Areas
          </h2>
          <div className="areas-strip studio-card">
            <div className="areas-head">
              <MapPin size={15} aria-hidden="true" />
              <span>Serving</span>
            </div>
            <ul className="areas-list">
              {SITE.serviceAreas.map((area) => (
                <li key={area} className="area-chip">
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="page-block" aria-labelledby="svc-faq-title">
          <h2 id="svc-faq-title" className="page-block-title">
            Frequently Asked Questions
          </h2>
          <div className="page-faq-list">
            {service.faqs.map((faq) => (
              <article key={faq.question} className="page-faq-item studio-card">
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>

        {(relatedProjects.length > 0 || relatedBlogs.length > 0) && (
          <section className="page-block" aria-labelledby="related-title">
            <h2 id="related-title" className="page-block-title">
              Related Case Studies &amp; Guides
            </h2>
            <div className="related-grid">
              {relatedProjects.map((project) => (
                <AppLink key={project.slug} to={project.path} className="related-card studio-card">
                  <span className="case-kicker">Case Study</span>
                  <h3>{project.title}</h3>
                  <p>{project.subtitle}</p>
                  <span className="related-cta">
                    Read Case Study <ArrowUpRight size={13} aria-hidden="true" />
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
        )}

        <div className="page-cta-box studio-card">
          <div>
            <h2>Ready to discuss {service.shortTitle}?</h2>
            <p>
              Connect with Anish Kushwaha &amp; Devzuno Technologies for a clear roadmap tailored
              to your business or school.
            </p>
          </div>
          <AppLink to="/#contact" className="btn btn-primary">
            <span>Get in Touch</span>
            <ArrowRight size={16} aria-hidden="true" />
          </AppLink>
        </div>
      </div>
    </div>
  );
}
