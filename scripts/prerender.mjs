import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, HOME_FAQS, SERVICES, PROJECTS, BLOG_POSTS } from '../src/data/siteData.js';
import { getAllStaticRoutes, getRouteMeta } from '../src/data/seo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const escapeXml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

function renderSemanticBody(route) {
  const navLinks = `
    <header>
      <nav aria-label="Primary navigation">
        <a href="/">Anish Kushwaha</a>
        <a href="/#about">About</a>
        <a href="/#services">Services</a>
        <a href="/#projects">Projects</a>
        <a href="/#experience">Experience</a>
        <a href="/blog/">Blog</a>
        <a href="/#contact">Contact</a>
      </nav>
    </header>`;

  const footer = `
    <footer>
      <p>&copy; 2026 ${escapeHtml(SITE.name)}. Designed by <a href="${SITE.companyUrl}">${escapeHtml(SITE.brand)}</a>.</p>
      <p>${SERVICES.map((s) => `<a href="${s.path}">${escapeHtml(s.shortTitle)}</a>`).join(' · ')} · <a href="/blog/">Blog</a></p>
    </footer>`;

  if (route.type === 'home') {
    return `${navLinks}
    <main>
      <h1>${escapeHtml(SITE.name)}</h1>
      <p>Founder &amp; CEO at ${escapeHtml(SITE.brand)} | Full Stack Developer</p>
      <p>Website development, mobile app development, technical &amp; local SEO, digital marketing, and AI School ERP solutions from ${escapeHtml(SITE.locality)}, ${escapeHtml(SITE.region)}, ${escapeHtml(SITE.countryName)}.</p>
      <section id="services">
        <h2>Services</h2>
        <ul>
          ${SERVICES.map((s) => `<li><a href="${s.path}">${escapeHtml(s.title)}</a> - ${escapeHtml(s.metaDescription)}</li>`).join('\n          ')}
        </ul>
        <p>Service Areas: ${SITE.serviceAreas.map(escapeHtml).join(', ')}</p>
      </section>
      <section id="projects">
        <h2>Selected Projects &amp; Case Studies</h2>
        <ul>
          ${PROJECTS.map((p) => `<li><a href="${p.path}">${escapeHtml(p.title)} (${escapeHtml(p.subtitle)})</a> - ${escapeHtml(p.description)}</li>`).join('\n          ')}
        </ul>
      </section>
      <section id="journal">
        <h2>Engineering &amp; SEO Guides</h2>
        <ul>
          ${BLOG_POSTS.map((b) => `<li><a href="${b.path}">${escapeHtml(b.title)}</a> - ${escapeHtml(b.excerpt)}</li>`).join('\n          ')}
        </ul>
      </section>
      <section id="faq">
        <h2>Frequently Asked Questions</h2>
        ${HOME_FAQS.map((f) => `<article><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p></article>`).join('\n        ')}
      </section>
      <section id="contact">
        <h2>Contact</h2>
        <p>Email: <a href="mailto:${SITE.email}">${SITE.email}</a> | Phone: <a href="tel:${SITE.phoneHref}">${SITE.phone}</a></p>
        <p><a href="${SITE.socials.github}">GitHub</a> | <a href="${SITE.socials.linkedin}">LinkedIn</a> | <a href="${SITE.companyUrl}">Devzuno Technologies</a></p>
      </section>
    </main>${footer}`;
  }

  if (route.type === 'service') {
    const s = route.data;
    return `${navLinks}
    <main>
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/#services">Services</a> &gt; ${escapeHtml(s.shortTitle)}</nav>
      <h1>${escapeHtml(s.headline)}</h1>
      <p>${escapeHtml(s.intro)}</p>
      <section>
        <h2>What's Included</h2>
        <ul>${s.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>
      </section>
      <section>
        <h2>Process</h2>
        <ol>${s.process.map((st) => `<li><strong>${escapeHtml(st.title)}</strong>: ${escapeHtml(st.detail)}</li>`).join('')}</ol>
      </section>
      <section>
        <h2>Service Areas</h2>
        <p>${SITE.serviceAreas.map(escapeHtml).join(', ')}</p>
      </section>
      <section>
        <h2>Frequently Asked Questions</h2>
        ${s.faqs.map((f) => `<article><h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p></article>`).join('')}
      </section>
      <section>
        <h2>Contact</h2>
        <p>Email: <a href="mailto:${SITE.email}">${SITE.email}</a> | Phone: <a href="tel:${SITE.phoneHref}">${SITE.phone}</a></p>
      </section>
    </main>${footer}`;
  }

  if (route.type === 'project') {
    const p = route.data;
    return `${navLinks}
    <main>
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/#projects">Projects</a> &gt; ${escapeHtml(p.title)}</nav>
      <h1>${escapeHtml(p.title)} - ${escapeHtml(p.subtitle)}</h1>
      <p>${escapeHtml(p.summary)}</p>
      <p>Role: ${escapeHtml(p.role)} | Timeline: ${escapeHtml(p.period)}</p>
      <section><h2>The Problem</h2><p>${escapeHtml(p.challenge)}</p></section>
      <section><h2>The Solution</h2><p>${escapeHtml(p.solution)}</p></section>
      <section><h2>Key Modules</h2><ul>${p.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul></section>
      <section><h2>Architecture</h2><ul>${p.architecture.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}</ul></section>
      <section><h2>Tech Stack</h2><p>${p.tech.map(escapeHtml).join(', ')}</p></section>
    </main>${footer}`;
  }

  if (route.type === 'blog-index') {
    return `${navLinks}
    <main>
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; Blog</nav>
      <h1>Engineering &amp; Growth Journal</h1>
      <p>Practical guides on AI School ERP architecture, React &amp; Vite technical SEO, local SEO, and mobile app development.</p>
      <ul>
        ${BLOG_POSTS.map((b) => `<li><article><h2><a href="${b.path}">${escapeHtml(b.title)}</a></h2><p>${escapeHtml(b.category)} · ${escapeHtml(b.datePublished)} · ${escapeHtml(b.readTime)}</p><p>${escapeHtml(b.excerpt)}</p></article></li>`).join('\n        ')}
      </ul>
    </main>${footer}`;
  }

  if (route.type === 'blog-post') {
    const post = route.data;
    return `${navLinks}
    <main>
      <nav aria-label="Breadcrumb"><a href="/">Home</a> &gt; <a href="/blog/">Blog</a> &gt; ${escapeHtml(post.category)}</nav>
      <article>
        <h1>${escapeHtml(post.title)}</h1>
        <p>By <a href="/">${escapeHtml(SITE.name)}</a> · ${escapeHtml(post.datePublished)} · ${escapeHtml(post.readTime)}</p>
        <p>${escapeHtml(post.excerpt)}</p>
        ${post.sections
          .map(
            (sec) => `<section id="${sec.id}">
          <h2>${escapeHtml(sec.heading)}</h2>
          ${sec.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
          ${sec.bullets ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>` : ''}
        </section>`
          )
          .join('\n        ')}
      </article>
    </main>${footer}`;
  }

  return `${navLinks}<main><h1>Page Not Found</h1><p><a href="/">Back to Home</a></p></main>${footer}`;
}

function injectHeadAndBody(template, route) {
  const meta = getRouteMeta(route);
  let html = template;

  // Replace <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`);

  // Replace key meta tags & canonical
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(meta.description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(meta.canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${escapeHtml(meta.ogType)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(meta.canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}" />`
  );

  // Replace JSON-LD block
  const ldReplacement = meta.jsonLd
    ? `<script type="application/ld+json">\n${JSON.stringify(meta.jsonLd, null, 2)}\n  </script>`
    : '';
  html = html.replace(
    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    ldReplacement
  );

  // Inject pre-rendered semantic HTML inside <div id="root">
  const bodyHtml = renderSemanticBody(route);
  html = html.replace(/<div id="root"><\/div>/i, `<div id="root">${bodyHtml}</div>`);

  // Drop redundant <noscript> block on pre-rendered pages to avoid duplicate content
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>/i, '');

  return html;
}

const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const routes = getAllStaticRoutes();

for (const route of routes) {
  const rendered = injectHeadAndBody(template, route);
  const outPath =
    route.path === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.path.replace(/^\//, ''), 'index.html');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, rendered, 'utf8');
}

// Generate branded 404.html
const notFoundHtml = `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Page Not Found | ${escapeHtml(SITE.name)}</title>
  <meta name="robots" content="noindex, follow" />
  <meta name="theme-color" content="#FAF6EE" />
  <link rel="icon" href="/favicon.ico" sizes="any" />
  <style>
    body { margin:0; min-height:100vh; display:flex; align-items:center; justify-content:center; padding:24px; background:#FAF6EE; color:#1C1710; font-family:Inter,system-ui,sans-serif; }
    main { max-width:520px; background:#FFFFFF; border:1px solid rgba(120,88,28,.18); border-radius:22px; padding:42px 36px; box-shadow:0 18px 42px -26px rgba(92,62,14,.22); text-align:left; }
    .code { font-family:monospace; font-size:.8rem; letter-spacing:.12em; color:#A67213; text-transform:uppercase; }
    h1 { font-size:2rem; margin:12px 0; letter-spacing:-.03em; }
    p { color:#574D3E; line-height:1.65; margin:0 0 24px; }
    .links { display:flex; flex-wrap:wrap; gap:10px; }
    a { display:inline-block; padding:11px 20px; border-radius:999px; text-decoration:none; font-weight:600; font-size:.92rem; }
    .primary { background:#1C1710; color:#FAF6EE; }
    .secondary { background:#F4EDE0; color:#1C1710; border:1px solid rgba(120,88,28,.18); }
  </style>
</head>
<body>
  <main>
    <span class="code">404 · Page Not Found</span>
    <h1>This page doesn&apos;t exist.</h1>
    <p>The URL may have moved or been mistyped. Jump back to the homepage, services, or engineering blog below.</p>
    <div class="links">
      <a href="/" class="primary">Back to Home</a>
      <a href="/services/website-development/" class="secondary">Services</a>
      <a href="/blog/" class="secondary">Blog</a>
    </div>
  </main>
</body>
</html>
`;
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

// Generate sitemap.xml (write to both dist/ and public/)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map((route) => {
    const lastmod = route.type === 'blog-post' ? route.data.datePublished : SITE.lastMod;
    return `  <url>
    <loc>${SITE.url}${route.path}</loc>
    <lastmod>${lastmod}</lastmod>
  </url>`;
  })
  .join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8');
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemap, 'utf8');

// Generate RSS 2.0 feed.xml
const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE.name)} - Engineering &amp; Growth Journal</title>
    <link>${SITE.url}/blog/</link>
    <description>Practical guides on AI School ERP architecture, React &amp; Vite technical SEO, local SEO, and mobile app development.</description>
    <language>en-in</language>
    <atom:link href="${SITE.url}/feed.xml" rel="self" type="application/rss+xml" />
${BLOG_POSTS.map((post) => `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${SITE.url}${post.path}</link>
      <guid isPermaLink="true">${SITE.url}${post.path}</guid>
      <pubDate>${new Date(post.datePublished + 'T00:00:00+05:30').toUTCString()}</pubDate>
      <category>${escapeXml(post.category)}</category>
      <description>${escapeXml(post.excerpt)}</description>
    </item>`).join('\n')}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(distDir, 'feed.xml'), feed, 'utf8');
fs.writeFileSync(path.join(publicDir, 'feed.xml'), feed, 'utf8');

// Generate llms.txt for AI search engines
const llmsTxt = `# ${SITE.name} - Founder @ ${SITE.shortBrand}

> ${SITE.name} is the Founder & CEO at ${SITE.brand} (${SITE.companyUrl}), based in ${SITE.locality}, ${SITE.region}, ${SITE.countryName}. He builds AI School ERP software (School Thinker), custom websites, React Native mobile apps, technical & local SEO systems, and digital growth solutions.

## Contact
- Website: ${SITE.url}/
- Company: ${SITE.companyUrl}
- Email: ${SITE.email}
- Phone: ${SITE.phone}
- GitHub: ${SITE.socials.github}
- LinkedIn: ${SITE.socials.linkedin}
- Location: ${SITE.locality}, ${SITE.region}, ${SITE.countryName}
- Service Areas: ${SITE.serviceAreas.join(', ')}

## Services
${SERVICES.map((s) => `- [${s.title}](${SITE.url}${s.path}): ${s.metaDescription}`).join('\n')}

## Case Studies
${PROJECTS.map((p) => `- [${p.title}](${SITE.url}${p.path}): ${p.metaDescription}`).join('\n')}

## Guides & Blog
${BLOG_POSTS.map((b) => `- [${b.title}](${SITE.url}${b.path}): ${b.excerpt}`).join('\n')}
`;
fs.writeFileSync(path.join(distDir, 'llms.txt'), llmsTxt, 'utf8');
fs.writeFileSync(path.join(publicDir, 'llms.txt'), llmsTxt, 'utf8');

console.log(`Prerendered ${routes.length} static routes + 404.html + sitemap.xml + feed.xml + llms.txt`);
