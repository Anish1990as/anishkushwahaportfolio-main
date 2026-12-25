import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Clock,
  Loader2,
} from 'lucide-react';
import './Contact.css';

const WEB3FORMS_ACCESS_KEY = 'aff7e240-0bac-4237-8634-f1209c8e3434';
const CONTACT_EMAIL = 'anishkushwaha890@gmail.com';
const CONTACT_PHONE = '+91 9653045949';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField((prev) => (prev === field ? null : prev)), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
      subject: 'New Portfolio Message from ' + formData.name,
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.status === 200 && result.success) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setSubmitError(result.message || 'Something went wrong. Please try again.');
      }
    } catch {
      setSubmitError('Failed to connect to the server. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      className="contact-section section-padding section-divider reveal"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-layout">
          {/* Left Info Panel */}
          <div className="contact-info">
            <div className="section-header contact-header">
              <span className="section-eyebrow">08 / Contact</span>
              <h2 id="contact-heading">Have a product in mind? Let&apos;s build it.</h2>
              <p>
                Reach out for website development, mobile apps, SEO, digital marketing, or AI School
                ERP solutions in Sonbhadra, Uttar Pradesh, and across India.
              </p>
            </div>

            <div className="response-badge">
              <Clock size={14} aria-hidden="true" />
              <span>Typical response time: under 24 hours</span>
            </div>

            <div className="contact-cards">
              <div className="contact-tile studio-card spotlight-card">
                <div className="contact-icon" aria-hidden="true">
                  <Mail size={18} />
                </div>
                <div className="contact-tile-copy">
                  <span className="contact-label">Email</span>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="contact-value">
                    {CONTACT_EMAIL}
                  </a>
                </div>
                <button
                  type="button"
                  className={`copy-btn ${copiedField === 'email' ? 'is-copied' : ''}`}
                  onClick={() => handleCopy(CONTACT_EMAIL, 'email')}
                  aria-label="Copy email address"
                  title="Copy email"
                >
                  {copiedField === 'email' ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="contact-tile studio-card spotlight-card">
                <div className="contact-icon" aria-hidden="true">
                  <Phone size={18} />
                </div>
                <div className="contact-tile-copy">
                  <span className="contact-label">Phone</span>
                  <a href="tel:+919653045949" className="contact-value">
                    {CONTACT_PHONE}
                  </a>
                </div>
                <button
                  type="button"
                  className={`copy-btn ${copiedField === 'phone' ? 'is-copied' : ''}`}
                  onClick={() => handleCopy(CONTACT_PHONE, 'phone')}
                  aria-label="Copy phone number"
                  title="Copy phone"
                >
                  {copiedField === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="contact-tile studio-card spotlight-card">
                <div className="contact-icon" aria-hidden="true">
                  <MapPin size={18} />
                </div>
                <div className="contact-tile-copy">
                  <span className="contact-label">Location</span>
                  <p className="contact-value">Robertsganj, Sonbhadra, Uttar Pradesh, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="contact-form-panel studio-card">
            {submitted ? (
              <div className="success-state" role="status">
                <span className="success-ring" aria-hidden="true">
                  <CheckCircle2 size={34} />
                </span>
                <h3>Message received!</h3>
                <p>
                  Thank you for reaching out. I&apos;ll review your note and get back to you within
                  24 hours.
                </p>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSubmitted(false)}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-intro">
                  <h3>Send a message</h3>
                  <p>Share a short brief about your product, partnership, or business inquiry.</p>
                </div>

                {submitError && (
                  <div className="form-error" role="alert">
                    {submitError}
                  </div>
                )}

                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="form-input"
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="form-input"
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="phone" className="form-label">
                    Phone Number <span className="label-opt">(Optional)</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 00000 00000"
                    className="form-input"
                    autoComplete="tel"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your product requirements, partnership, or inquiry..."
                    className="form-textarea"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn btn-primary form-submit"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="spin-icon" aria-hidden="true" />
                      <span>Sending message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={15} aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
