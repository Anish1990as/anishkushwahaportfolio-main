import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, CheckCircle2, ChevronRight, Share2 } from 'lucide-react';
import { AppLink } from '../components/Router';
import { SITE, getServiceBySlug, getProjectBySlug } from '../data/siteData';
import './Pages.css';

export default function BlogPostPage({ post }) {
  const [copied, setCopied] = useState(false);

  const relatedServices = post.relatedServices.map(getServiceBySlug).filter(Boolean);
  const relatedProjects = post.relatedProjects.map(getProjectBySlug).filter(Boolean);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(`${SITE.url}${post.path}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="page-shell">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <AppLink to="/">Home</AppLink>
          <ChevronRight size={13} aria-hidden="true" />
          <AppLink to="/blog/">Blog</AppLink>
          <ChevronRight size={13} aria-hidden="true" />
          <span className="crumb-current">{post.category}</span>
        </nav>

        <header className="page-hero">
          <span className="section-eyebrow">
            {post.category} &middot; {post.readTime}
          </span>
          <h1 className="page-title">{post.title}</h1>
          <p className="page-lead">{post.excerpt}</p>

          <div className="page-hero-actions" style={{ alignItems: 'center' }}>
            <span className="chip">Published {post.datePublished}</span>
            <button type="button" className="btn btn-secondary" onClick={handleShare}>
              {copied ? <Check size={15} aria-hidden="true" /> : <Share2 size={15} aria-hidden="true" />}
              <span>{copied ? 'Link Copied' : 'Share Article'}</span>
            </button>
          </div>
        </header>

        <div className="article-layout">
          <aside className="article-toc studio-card" aria-label="Table of contents">
            <span className="case-kicker">On This Page</span>
            <ul>
              {post.sections.map((sec) => (
                <li key={sec.id}>
                  <a href={`#${sec.id}`}>{sec.heading}</a>
                </li>
              ))}
            </ul>
          </aside>

          <div>
            <article className="article-body studio-card">
              {post.sections.map((sec) => (
                <section key={sec.id} id={sec.id} className="article-section">
                  <h2>{sec.heading}</h2>
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {sec.bullets && (
                    <ul className="article-bullets">
                      {sec.bullets.map((b) => (
                        <li key={b}>
                          <CheckCircle2 size={15} aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </article>

            <div className="author-box studio-card">
              <img
                src="/anish-kushwaha.jpg"
                alt="Anish Kushwaha"
                width="56"
                height="56"
                className="author-avatar"
              />
              <div className="author-copy">
                <h3>Written by {SITE.name}</h3>
                <p>
                  Founder &amp; CEO at {SITE.shortBrand}. Building AI School ERP, websites, mobile
                  apps, and technical SEO systems from {SITE.locality}, {SITE.region}.
                </p>
              </div>
              <AppLink to="/#contact" className="btn btn-primary">
                <span>Work Together</span>
                <ArrowRight size={15} aria-hidden="true" />
              </AppLink>
            </div>
          </div>
        </div>

        <section className="page-block" aria-labelledby="next-title">
          <h2 id="next-title" className="page-block-title">
            Explore Related Services &amp; Case Studies
          </h2>
          <div className="related-grid">
            {relatedServices.map((s) => (
              <AppLink key={s.slug} to={s.path} className="related-card studio-card">
                <span className="case-kicker">Service</span>
                <h3>{s.shortTitle}</h3>
                <p>{s.headline}</p>
                <span className="related-cta">
                  View Service <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </AppLink>
            ))}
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
          </div>
        </section>
      </div>
    </div>
  );
}
