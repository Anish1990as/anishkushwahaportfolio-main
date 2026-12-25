import { useState } from 'react';
import { ArrowUpRight, ChevronRight, Rss } from 'lucide-react';
import { AppLink } from '../components/Router';
import { BLOG_POSTS } from '../data/siteData';
import './Pages.css';

const ALL_CATEGORIES = ['All', ...new Set(BLOG_POSTS.map((p) => p.category))];

export default function BlogIndexPage() {
  const [category, setCategory] = useState('All');

  const posts =
    category === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === category);

  return (
    <div className="page-shell">
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <AppLink to="/">Home</AppLink>
          <ChevronRight size={13} aria-hidden="true" />
          <span className="crumb-current">Blog</span>
        </nav>

        <header className="page-hero">
          <span className="section-eyebrow">Engineering &amp; Growth Journal</span>
          <h1 className="page-title">Practical guides on software, SEO &amp; School ERP.</h1>
          <p className="page-lead">
            In-depth notes on building scalable Django &amp; React applications, React Native mobile
            apps, technical &amp; local SEO, and modern school automation.
          </p>
        </header>

        <div className="blog-filter-row">
          <div className="filter-bar" role="tablist" aria-label="Filter articles by topic">
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`filter-tab ${category === cat ? 'is-active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <a href="/feed.xml" className="blog-rss-link">
            <Rss size={14} aria-hidden="true" />
            <span>RSS Feed</span>
          </a>
        </div>

        <div className="blog-grid">
          {posts.map((post) => (
            <AppLink key={post.slug} to={post.path} className="blog-card studio-card spotlight-card">
              <div className="blog-card-meta">
                <span className="chip chip-accent">{post.category}</span>
                <span>{post.datePublished}</span>
                <span>&middot;</span>
                <span>{post.readTime}</span>
              </div>
              <h2 className="blog-card-title">{post.title}</h2>
              <p className="blog-card-excerpt">{post.excerpt}</p>
              <span className="related-cta">
                Read Article <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </AppLink>
          ))}
        </div>
      </div>
    </div>
  );
}
