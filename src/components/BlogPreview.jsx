import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AppLink } from './Router';
import { BLOG_POSTS } from '../data/siteData';
import './BlogPreview.css';

export default function BlogPreview() {
  const latest = BLOG_POSTS.slice(0, 3);

  return (
    <section
      id="journal"
      className="blog-preview-section section-padding section-divider reveal"
      aria-labelledby="journal-heading"
    >
      <div className="container">
        <div className="journal-top">
          <div className="section-header journal-header">
            <span className="section-eyebrow">07 / Journal</span>
            <h2 id="journal-heading">Guides on engineering, SEO &amp; ERP.</h2>
            <p>
              Deep practical write-ups from building scalable Django &amp; React software, mobile
              apps, and search-friendly websites.
            </p>
          </div>

          <AppLink to="/blog/" className="btn btn-secondary">
            <span>View All {BLOG_POSTS.length} Articles</span>
            <ArrowRight size={15} aria-hidden="true" />
          </AppLink>
        </div>

        <div className="journal-grid">
          {latest.map((post) => (
            <AppLink
              key={post.slug}
              to={post.path}
              className="journal-card studio-card spotlight-card"
            >
              <div className="journal-meta">
                <span className="chip chip-accent">{post.category}</span>
                <span>{post.readTime}</span>
              </div>
              <h3 className="journal-title">{post.title}</h3>
              <p className="journal-excerpt">{post.excerpt}</p>
              <span className="journal-read">
                Read Guide <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </AppLink>
          ))}
        </div>
      </div>
    </section>
  );
}
