import { SITE, HOME_FAQS, SERVICES, PROJECTS, BLOG_POSTS } from './siteData.js';

export function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  let clean = pathname.split('?')[0].split('#')[0];
  if (!clean.startsWith('/')) clean = '/' + clean;
  if (clean.length > 1 && !clean.endsWith('/')) clean += '/';
  return clean;
}

export function matchRoute(pathname) {
  const path = normalizePath(pathname);
  if (path === '/') return { type: 'home', path: '/' };
  if (path === '/blog/') return { type: 'blog-index', path: '/blog/' };

  if (path.startsWith('/services/')) {
    const slug = path.replace('/services/', '').replace(/\/$/, '');
    const service = SERVICES.find((s) => s.slug === slug);
    if (service) return { type: 'service', path: service.path, data: service };
  }

  if (path.startsWith('/projects/')) {
    const slug = path.replace('/projects/', '').replace(/\/$/, '');
    const project = PROJECTS.find((p) => p.slug === slug);
    if (project) return { type: 'project', path: project.path, data: project };
  }

  if (path.startsWith('/blog/')) {
    const slug = path.replace('/blog/', '').replace(/\/$/, '');
    const post = BLOG_POSTS.find((b) => b.slug === slug);
    if (post) return { type: 'blog-post', path: post.path, data: post };
  }

  return { type: 'not-found', path };
}

function personEntity() {
  return {
    '@type': 'Person',
    '@id': `${SITE.url}/#person`,
    name: SITE.name,
    url: `${SITE.url}/`,
    image: {
      '@type': 'ImageObject',
      url: SITE.image,
      width: 640,
      height: 640,
    },
    jobTitle: 'Founder & CEO, Full Stack Developer',
    description:
      'Founder & CEO at Devzuno Technologies Pvt. Ltd. in Robertsganj, Sonbhadra, Uttar Pradesh, providing website development, mobile app development, SEO, digital marketing, and AI-powered School ERP software.',
    email: `mailto:${SITE.email}`,
    telephone: SITE.phoneSchema,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.locality,
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    worksFor: {
      '@type': 'Organization',
      '@id': `${SITE.companyUrl}/#organization`,
      name: SITE.brand,
      url: SITE.companyUrl,
    },
    founder: { '@id': `${SITE.companyUrl}/#organization` },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Institute of Engineering & Technology, Dr. R. M. L. Avadh University, Ayodhya',
    },
    knowsLanguage: ['Hindi', 'English'],
    knowsAbout: [
      'Website Development',
      'Mobile App Development',
      'Search Engine Optimization (SEO)',
      'Local SEO',
      'Digital Marketing',
      'Python',
      'Django',
      'Django REST Framework',
      'React',
      'React Native',
      'JavaScript',
      'TypeScript',
      'Node.js',
      'PostgreSQL',
      'MySQL',
      'Docker',
      'AWS',
      'School ERP',
      'Full Stack Development',
    ],
    sameAs: [SITE.socials.github, SITE.socials.linkedin, SITE.socials.company],
  };
}

function breadcrumbEntity(items, id) {
  return {
    '@type': 'BreadcrumbList',
    '@id': id,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getRouteMeta(route) {
  const canonical = `${SITE.url}${route.path}`;

  if (route.type === 'home') {
    const title = 'Anish Kushwaha | Web, App, SEO & Digital Marketing - India';
    const description =
      'Founder @ Devzuno Technologies. Custom website development, Android/iOS mobile apps, SEO services, digital marketing & AI School ERP software across India.';
    return {
      title,
      description,
      canonical: `${SITE.url}/`,
      ogType: 'profile',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          personEntity(),
          {
            '@type': 'ProfessionalService',
            '@id': `${SITE.url}/#service`,
            name: 'Anish Kushwaha - Devzuno Technologies',
            url: `${SITE.url}/`,
            image: SITE.ogImage,
            telephone: SITE.phoneSchema,
            email: `mailto:${SITE.email}`,
            description:
              'Website development, Android and iOS mobile app development, technical and local SEO services, digital marketing, and AI School ERP solutions serving businesses and schools across India.',
            founder: { '@id': `${SITE.url}/#person` },
            address: {
              '@type': 'PostalAddress',
              addressLocality: SITE.locality,
              addressRegion: SITE.region,
              addressCountry: SITE.country,
            },
            areaServed: [
              { '@type': 'Country', name: 'India' },
              { '@type': 'AdministrativeArea', name: 'Uttar Pradesh' },
              { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
              { '@type': 'City', name: 'Mumbai' },
              { '@type': 'City', name: 'Bengaluru' },
              { '@type': 'City', name: 'Hyderabad' },
              { '@type': 'City', name: 'Pune' },
              { '@type': 'City', name: 'Kolkata' },
              { '@type': 'City', name: 'Lucknow' },
              { '@type': 'City', name: 'Varanasi' },
            ],
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Digital & Software Services',
              itemListElement: SERVICES.map((s) => ({
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: s.title,
                  url: `${SITE.url}${s.path}`,
                  description: s.metaDescription,
                },
              })),
            },
            sameAs: [SITE.socials.github, SITE.socials.linkedin, SITE.socials.company],
          },
          {
            '@type': 'WebSite',
            '@id': `${SITE.url}/#website`,
            url: `${SITE.url}/`,
            name: 'Anish Kushwaha - Website, App, SEO & Digital Marketing',
            inLanguage: 'en-IN',
            publisher: { '@id': `${SITE.url}/#person` },
          },
          {
            '@type': 'ProfilePage',
            '@id': `${SITE.url}/#profilepage`,
            url: `${SITE.url}/`,
            name: title,
            description,
            inLanguage: 'en-IN',
            isPartOf: { '@id': `${SITE.url}/#website` },
            mainEntity: { '@id': `${SITE.url}/#person` },
          },
          {
            '@type': 'FAQPage',
            '@id': `${SITE.url}/#faq`,
            mainEntity: HOME_FAQS.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
        ],
      },
    };
  }

  if (route.type === 'service') {
    const s = route.data;
    return {
      title: s.metaTitle,
      description: s.metaDescription,
      canonical,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Service',
            '@id': `${canonical}#service`,
            name: s.title,
            description: s.metaDescription,
            url: canonical,
            serviceType: s.shortTitle,
            provider: {
              '@type': 'Organization',
              name: SITE.brand,
              url: SITE.companyUrl,
              founder: { '@id': `${SITE.url}/#person` },
            },
            areaServed: [
              { '@type': 'Country', name: 'India' },
              { '@type': 'AdministrativeArea', name: 'Uttar Pradesh' },
            ],
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: s.title,
              itemListElement: s.deliverables.map((d) => ({
                '@type': 'Offer',
                itemOffered: { '@type': 'Service', name: d },
              })),
            },
          },
          {
            '@type': 'FAQPage',
            '@id': `${canonical}#faq`,
            mainEntity: s.faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
          breadcrumbEntity(
            [
              { name: 'Home', url: `${SITE.url}/` },
              { name: 'Services', url: `${SITE.url}/#services` },
              { name: s.shortTitle, url: canonical },
            ],
            `${canonical}#breadcrumb`
          ),
        ],
      },
    };
  }

  if (route.type === 'project') {
    const p = route.data;
    return {
      title: p.metaTitle,
      description: p.metaDescription,
      canonical,
      ogType: 'article',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'CreativeWork',
            '@id': `${canonical}#project`,
            name: p.title,
            headline: `${p.title} - ${p.subtitle}`,
            description: p.metaDescription,
            url: canonical,
            author: { '@id': `${SITE.url}/#person` },
            keywords: p.tech.join(', '),
          },
          breadcrumbEntity(
            [
              { name: 'Home', url: `${SITE.url}/` },
              { name: 'Projects', url: `${SITE.url}/#projects` },
              { name: p.title, url: canonical },
            ],
            `${canonical}#breadcrumb`
          ),
        ],
      },
    };
  }

  if (route.type === 'blog-index') {
    const title = 'Blog & Engineering Guides | Anish Kushwaha';
    const description =
      'Practical guides on AI School ERP architecture, React & Vite technical SEO, local SEO for Indian businesses, and React Native mobile app development.';
    return {
      title,
      description,
      canonical,
      ogType: 'website',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Blog',
            '@id': `${canonical}#blog`,
            name: 'Anish Kushwaha - Engineering & Growth Journal',
            url: canonical,
            description,
            author: { '@id': `${SITE.url}/#person` },
            blogPost: BLOG_POSTS.map((post) => ({
              '@type': 'BlogPosting',
              headline: post.title,
              url: `${SITE.url}${post.path}`,
              datePublished: post.datePublished,
            })),
          },
          breadcrumbEntity(
            [
              { name: 'Home', url: `${SITE.url}/` },
              { name: 'Blog', url: canonical },
            ],
            `${canonical}#breadcrumb`
          ),
        ],
      },
    };
  }

  if (route.type === 'blog-post') {
    const post = route.data;
    return {
      title: post.metaTitle,
      description: post.metaDescription,
      canonical,
      ogType: 'article',
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'TechArticle',
            '@id': `${canonical}#article`,
            headline: post.title,
            description: post.metaDescription,
            url: canonical,
            datePublished: post.datePublished,
            dateModified: SITE.lastMod,
            inLanguage: 'en-IN',
            image: SITE.ogImage,
            author: personEntity(),
            publisher: {
              '@type': 'Person',
              name: SITE.name,
              url: `${SITE.url}/`,
            },
            articleSection: post.category,
          },
          breadcrumbEntity(
            [
              { name: 'Home', url: `${SITE.url}/` },
              { name: 'Blog', url: `${SITE.url}/blog/` },
              { name: post.title, url: canonical },
            ],
            `${canonical}#breadcrumb`
          ),
        ],
      },
    };
  }

  return {
    title: 'Page Not Found | Anish Kushwaha',
    description: 'The requested page could not be found on anishkushwaha.in.',
    canonical,
    ogType: 'website',
    jsonLd: null,
  };
}

export function getAllStaticRoutes() {
  return [
    { type: 'home', path: '/' },
    ...SERVICES.map((data) => ({ type: 'service', path: data.path, data })),
    ...PROJECTS.map((data) => ({ type: 'project', path: data.path, data })),
    { type: 'blog-index', path: '/blog/' },
    ...BLOG_POSTS.map((data) => ({ type: 'blog-post', path: data.path, data })),
  ];
}
