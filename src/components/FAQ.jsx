import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './FAQ.css';

const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'Do you provide website development in Robertsganj and Sonbhadra?',
    answer:
      'Yes. Through Devzuno Technologies, I build custom business websites, e-commerce stores, and scalable web applications for businesses, institutes, and startups in Robertsganj, Sonbhadra, Obra, Renukoot, Mirzapur, Varanasi, Singrauli, and across India.',
  },
  {
    id: 'faq-2',
    question: 'Can you build Android and iOS mobile apps for businesses or schools?',
    answer:
      'Yes. I architect cross-platform Android and iOS mobile applications using React Native paired with secure Django, Django REST Framework, or Node.js backends and admin dashboards.',
  },
  {
    id: 'faq-3',
    question: 'Do you offer SEO services to rank on Google locally?',
    answer:
      'Yes. Services include technical SEO, on-page optimization, Schema.org structured data, Core Web Vitals speed improvements, sitemap and Search Console setup, and local SEO targeting Sonbhadra and Uttar Pradesh search queries.',
  },
  {
    id: 'faq-4',
    question: 'Do you handle digital marketing along with websites and apps?',
    answer:
      'Yes. Beyond development, Devzuno Technologies helps businesses grow online with digital marketing strategy, social media visibility, search positioning, and conversion-focused landing pages.',
  },
  {
    id: 'faq-5',
    question: 'How can I start a website, app, SEO, or School ERP project?',
    answer:
      'Use the contact form below, email anishkushwaha890@gmail.com, or call +91 9653045949 with your requirements. I typically respond within 24 hours with next steps.',
  },
];

export default function FAQ() {
  const [openId, setOpenId] = useState(FAQ_ITEMS[0].id);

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
            <span className="section-eyebrow">07 / FAQ</span>
            <h2 id="faq-heading">Common questions.</h2>
            <p>
              Quick answers about website development, mobile apps, local SEO, digital marketing,
              and School ERP services in Sonbhadra &amp; Uttar Pradesh.
            </p>
          </div>

          <div className="faq-list">
            {FAQ_ITEMS.map((item) => {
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
