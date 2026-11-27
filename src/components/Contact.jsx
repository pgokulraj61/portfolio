import React, { useState } from 'react';
import { 
  Mail, 
  MapPin, 
  Send, 
  Sparkles, 
  MessageSquare,
  CheckCircle2,
  Loader2,
  RotateCcw
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import './Contact.css';

// Brand SVGs
const BrandIcons = {
  Github: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  ),
  Gmail: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
  WhatsApp: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  ),
  Instagram: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  ),
  Linkedin: () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
};

export default function Contact() {
  const { contact } = portfolioData;
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Clean WhatsApp URL
  const cleanPhone = (contact.whatsappNumber || '').replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=Hi%20Gokul,%20I%20saw%20your%20portfolio!`;

  // Clean Instagram URL
  const instagramHandle = contact.instagramUrl
    .replace('https://www.instagram.com/', '')
    .replace('https://instagram.com/', '')
    .replace('/', '')
    .replace('@', '');
  const instagramUrl = `https://instagram.com/${instagramHandle}`;

  // Clean Social Platform Logos list
  const socialLogos = [
    {
      name: 'GitHub',
      link: contact.githubUrl,
      color: '#38bdf8',
      glowClass: 'glow-github',
      icon: BrandIcons.Github,
    },
    {
      name: 'Gmail',
      link: `mailto:${contact.email}?subject=Hello%20Gokul%20Raj`,
      color: '#ea4335',
      glowClass: 'glow-gmail',
      icon: BrandIcons.Gmail,
    },
    {
      name: 'WhatsApp',
      link: whatsappUrl,
      color: '#25d366',
      glowClass: 'glow-whatsapp',
      icon: BrandIcons.WhatsApp,
    },
    {
      name: 'Instagram',
      link: instagramUrl,
      color: '#e1306c',
      glowClass: 'glow-instagram',
      icon: BrandIcons.Instagram,
    },
    {
      name: 'LinkedIn',
      link: contact.linkedinUrl,
      color: '#0077b5',
      glowClass: 'glow-linkedin',
      icon: BrandIcons.Linkedin,
    },
  ];

  // Send message directly to pgokulraj493@gmail.com
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);

    try {
      // FormSubmit delivers the email directly to Gokul's Gmail inbox
      const response = await fetch(`https://formsubmit.co/ajax/${contact.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          'Sender Name': formData.name,
          'Sender Email': formData.email,
          'Message': formData.message,
          '_subject': `Portfolio Inquiry from ${formData.name}`,
          '_template': 'table',
          '_captcha': 'false',
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error('Form submission failed');
      }
    } catch (err) {
      console.warn('Network issue, opening email client fallback:', err);
      // Fallback: Opens user's default email client pre-filled
      const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(`Portfolio Inquiry from ${formData.name}`)}&body=${encodeURIComponent(`${formData.message}\n\nFrom: ${formData.name} (${formData.email})`)}`;
      window.open(mailtoUrl, '_blank');
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-section" aria-label="Contact Me">
      <div className="contact-ambient-lights" aria-hidden="true">
        <div className="contact-orb orb-left" />
        <div className="contact-orb orb-right" />
      </div>

      <div className="contact-container">
        {/* Section Header */}
        <div className="contact-header">
          <div className="contact-badge">
            <Sparkles className="badge-icon" size={14} />
            <span>CONNECT WITH ME</span>
          </div>
          <h2 className="contact-title">
            Get In <span className="title-gradient">Touch</span>
          </h2>
          <div className="contact-title-bar" aria-hidden="true" />
          <p className="contact-subtitle">
            Send me a direct message below, it will be delivered immediately to my Gmail inbox.
          </p>
        </div>

        {/* Contact Info & Message Form (Top Section) */}
        <div className="contact-content-grid">
          {/* Quick Info Box */}
          <div className="contact-info-panel">
            <h3 className="panel-title">Contact Information</h3>
            <p className="panel-desc">
              I am available for full-time developer roles, internships, and freelance projects.
            </p>

            <div className="contact-details-list">
              <div className="contact-detail-item">
                <div className="detail-icon-circle">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="detail-meta">Email Address</span>
                  <a href={`mailto:${contact.email}`} className="detail-link">
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="detail-icon-circle">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="detail-meta">Location</span>
                  <span className="detail-text">{contact.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Message Form (Sends Directly to Gmail) */}
          <div className="contact-form-panel">
            <div className="form-header">
              <MessageSquare size={20} className="form-header-icon" />
              <h3 className="panel-title">Send a Quick Message</h3>
            </div>

            {isSubmitted ? (
              <div className="submission-success">
                <CheckCircle2 size={44} className="success-icon" />
                <h4>Message Sent to My Gmail!</h4>
                <p>
                  Thank you for reaching out. Your message has been routed to <strong>{contact.email}</strong>, and Gokul Raj will respond to you shortly!
                </p>
                <button 
                  type="button" 
                  className="send-another-btn"
                  onClick={() => setIsSubmitted(false)}
                >
                  <RotateCcw size={16} />
                  <span>Send Another Message</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="e.g. Alex Johnson"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="form-input"
                    disabled={isSubmitting}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    required
                    placeholder="alex@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="form-input"
                    disabled={isSubmitting}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Your Message</label>
                  <textarea
                    id="message"
                    rows="4"
                    required
                    placeholder="Hello Gokul, I would like to discuss a project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="form-textarea"
                    disabled={isSubmitting}
                  />
                </div>

                <button 
                  type="submit" 
                  className="submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="btn-spinner-icon" />
                      <span>Sending to Gmail...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Clean, Glowing Social App Logos Dock (Positioned at Bottom) */}
        <div className="social-dock-wrapper">
          <span className="social-dock-title">Direct Profiles & Instant Chat</span>
          <div className="social-logos-dock" role="navigation" aria-label="Social Profiles">
            {socialLogos.map((platform) => {
              const Icon = platform.icon;
              return (
                <a
                  key={platform.name}
                  href={platform.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`social-logo-tile ${platform.glowClass}`}
                  aria-label={`Open ${platform.name}`}
                  title={platform.name}
                >
                  <div className="logo-icon-svg" style={{ color: platform.color }}>
                    <Icon />
                  </div>
                  <span className="logo-tooltip">{platform.name}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <footer className="portfolio-footer">
          <p>© {new Date().getFullYear()} {portfolioData.hero.name} All rights reserved.</p>
          <p className="footer-sub">Built with React.js & Modern CSS</p>
        </footer>
      </div>
    </section>
  );
}
