import { Globe, Smartphone, TrendingUp, Megaphone, ArrowUpRight, MapPin } from 'lucide-react';
import { AppLink } from './Router';
import { SITE, SERVICES } from '../data/siteData';
import './Services.css';

const ICON_MAP = {
  'website-development': Globe,
  'mobile-app-development': Smartphone,
  'seo-services': TrendingUp,
  'digital-marketing': Megaphone,
};

export default function Services() {
  const coreServices = SERVICES.slice(0, 4);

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
            schools, startups, and businesses across all of India.
          </p>
        </div>

        <div className="services-grid">
          {coreServices.map((service) => {
            const IconComponent = ICON_MAP[service.slug] || Globe;
            return (
              <article key={service.slug} className="service-card studio-card spotlight-card">
                <div className="service-card-top">
                  <div className="service-icon-box" aria-hidden="true">
                    <IconComponent size={22} strokeWidth={1.75} />
                  </div>
                  <span className="service-num">{service.num}</span>
                </div>

                <h3 className="service-title">{service.shortTitle}</h3>
                <p className="service-desc">{service.intro}</p>

                <div className="service-tags">
                  {service.deliverables.slice(0, 4).map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>

                <AppLink to={service.path} className="service-cta">
                  <span>Explore {service.shortTitle}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </AppLink>
              </article>
            );
          })}
        </div>

        {/* Service Areas & Flagship ERP link */}
        <div className="areas-strip studio-card">
          <div className="areas-head">
            <MapPin size={16} aria-hidden="true" />
            <span>Service Areas</span>
          </div>
          <ul className="areas-list" aria-label="Cities and regions served">
            {SITE.serviceAreas.map((area) => (
              <li key={area} className="area-chip">
                {area}
              </li>
            ))}
          </ul>
          <AppLink to="/services/ai-school-erp/" className="service-cta" style={{ marginTop: 0, marginLeft: 'auto' }}>
            <span>AI School ERP</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </AppLink>
        </div>
      </div>
    </section>
  );
}
