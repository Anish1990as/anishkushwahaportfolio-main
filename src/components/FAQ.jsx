import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AppLink } from './Router';
import { HOME_FAQS } from '../data/siteData';
import './FAQ.css';

export default function FAQ() {
  const [openId, setOpenId] = useState(HOME_FAQS[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="faq-section section-padding section-divider reveal"
      aria-labelledby="faq-heading"
    >
      <div className="container">
        <div className="faq-layout">
          <div className="section-header faq-header">
            <span className="section-eyebrow">08 / FAQ</span>
            <h2 id="faq-heading">Common questions.</h2>
            <p>
              Quick answers about website development, mobile apps, SEO, digital marketing, and
              School ERP services across India.
            </p>
            <AppLink to="/blog/" className="related-cta" style={{ marginTop: 14 }}>
              Browse all technical guides →
            </AppLink>
          </div>

          <div className="faq-list">
            {HOME_FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <article
                  key={item.id}
                  className={`faq-item studio-card ${isOpen ? 'is-open' : ''}`}
                >
                  <h3>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      onClick={() => toggleItem(item.id)}
                    >
                      <span>{item.question}</span>
                      <ChevronDown className="faq-chevron" size={18} aria-hidden="true" />
                    </button>
                  </h3>

                  <div
                    id={`${item.id}-panel`}
                    role="region"
                    className={`faq-panel ${isOpen ? 'is-open' : ''}`}
                  >
                    <p>{item.answer}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
