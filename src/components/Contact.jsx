import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import './Contact.css';

const WEB3FORMS_ACCESS_KEY = "2b56d4bd-9623-494e-bb90-b8373a3ac03d";

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setSubmitError(null);

    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      name: formData.name,
      email: formData.email,
      message: formData.message,
      subject: "New Portfolio Message from " + formData.name
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (response.status === 200 && result.success) {
        setSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setSubmitted(false), 6000);
      } else {
        setSubmitError(result.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      setSubmitError("Failed to connect to the server. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="contact-section section-padding reveal">
      <div className="container">
        <div className="section-header">
          <h2>Get In Touch</h2>
          <p>Let's discuss your next project, custom WordPress design, or web performance requirements</p>
        </div>

        <div className="contact-grid">
          {/* Contact Details Column */}
          <div className="contact-info-column">
            <h3 className="contact-title">Contact Information</h3>
            <p className="contact-desc">
              Feel free to reach out directly through the form, drop an email, or give me a call. I usually respond within 24 hours.
            </p>

            <div className="contact-details-list">
              <div className="contact-detail-card metallic-card">
                <div className="contact-icon-box">
                  <Mail size={20} />
                </div>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:akhiltiwari575@gmail.com" className="detail-link">akhiltiwari575@gmail.com</a>
                </div>
              </div>

              <div className="contact-detail-card metallic-card">
                <div className="contact-icon-box">
                  <Phone size={20} />
                </div>
                <div>
                  <h4>Phone</h4>
                  <a href="tel:+919532924543" className="detail-link">+91 9532924543</a>
                </div>
              </div>

              <div className="contact-detail-card metallic-card">
                <div className="contact-icon-box">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4>Location</h4>
                  <p className="detail-text">Pratapgarh, Uttar Pradesh, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="contact-form-column">
            <div className="form-card metallic-card">
              {submitted ? (
                <div className="success-message">
                  <CheckCircle className="success-icon" size={48} />
                  <h3>Message Sent Successfully!</h3>
                  <p>Thank you for reaching out. I'll get back to you as soon as possible.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  {submitError && (
                    <div className="error-message" style={{ color: '#FF3B30', marginBottom: '15px', fontSize: '0.9rem', textAlign: 'left' }}>
                      {submitError}
                    </div>
                  )}
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe" 
                      className="form-input" 
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com" 
                      className="form-input" 
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message" className="form-label">Your Message</label>
                    <textarea 
                      id="message" 
                      name="message" 
                      rows="5" 
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message details here..." 
                      className="form-textarea" 
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary form-submit-btn" disabled={isSubmitting}>
                    <Send size={16} />
                    <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
