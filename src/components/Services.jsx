import { Globe, Smartphone, TrendingUp, Megaphone, ArrowUpRight, MapPin } from 'lucide-react';
import './Services.css';

const SERVICES_DATA = [
  {
    id: 'website-development',
    num: '01',
    icon: Globe,
    title: 'Website Development',
    description:
      'Fast, mobile-first business websites, custom React web apps, e-commerce stores, and SaaS platforms engineered for performance and lead conversion.',
    deliverables: ['Business Websites', 'React & Django', 'E-commerce', 'Speed & Core Web Vitals'],
  },
  {
    id: 'mobile-app-development',
    num: '02',
    icon: Smartphone,
    title: 'Mobile App Development',
    description:
      'Cross-platform Android and iOS mobile apps built with React Native and scalable Django/Node APIs—from UI design to store-ready deployment.',
    deliverables: ['Android & iOS', 'React Native', 'REST API Integration', 'Admin Panels'],
  },
  {
    id: 'seo-services',
    num: '03',
    icon: TrendingUp,
    title: 'Search Engine Optimization (SEO)',
    description:
      'Technical SEO, on-page optimization, Schema.org structured data, and local SEO strategies to help businesses rank higher on Google in their city and beyond.',
    deliverables: ['Local SEO', 'Technical SEO', 'On-Page Optimization', 'Google Search Console'],
  },
  {
    id: 'digital-marketing',
    num: '04',
    icon: Megaphone,
    title: 'Digital Marketing & Growth',
    description:
      'Result-focused online visibility and lead generation across social media, search ads, content positioning, and conversion-ready landing pages.',
    deliverables: ['Lead Generation', 'Social Media Marketing', 'Search Visibility', 'Conversion Strategy'],
  },
];

const SERVICE_AREAS = [
  'Robertsganj',
  'Sonbhadra',
  'Obra',
  'Renukoot',
  'Anpara',
  'Shaktinagar',
  'Mirzapur',
  'Varanasi',
  'Singrauli',
  'Uttar Pradesh',
  'Pan-India (Remote)',
];

export default function Services() {
  return (
    <section
      id="services"
      className="services-section section-padding section-divider reveal"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">02 / Services</span>
          <h2 id="services-heading">
            Website, app, SEO &amp; digital marketing solutions.
          </h2>
          <p>
            End-to-end digital growth and software engineering led through Devzuno Technologies for
            schools, startups, and local businesses across Sonbhadra, Uttar Pradesh, and India.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES_DATA.map((service) => {
            const IconComponent = service.icon;
            return (
              <article key={service.id} className="service-card studio-card spotlight-card">
                <div className="service-card-top">
                  <div className="service-icon-box" aria-hidden="true">
                    <IconComponent size={22} strokeWidth={1.75} />
                  </div>
                  <span className="service-num">{service.num}</span>
                </div>

                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>

                <div className="service-tags">
                  {service.deliverables.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>

                <a href="#contact" className="service-cta">
                  <span>Inquire about {service.title.split(' (')[0]}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </article>
            );
          })}
        </div>

        {/* Clean Local SEO Service Areas Bar */}
        <div className="areas-strip studio-card">
          <div className="areas-head">
            <MapPin size={16} aria-hidden="true" />
            <span>Service Areas</span>
          </div>
          <ul className="areas-list" aria-label="Cities and regions served">
            {SERVICE_AREAS.map((area) => (
              <li key={area} className="area-chip">
                {area}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
