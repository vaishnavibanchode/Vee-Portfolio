import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Copy, Check, MessageSquare, Linkedin, ArrowUpRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Contact = () => {
  const email = 'vaishnavibanchode@gmail.com';
  const phone = '+91 9529640557';
  const rawPhone = '9529640557';
  const location = 'Nashik, Maharashtra, India (Available Worldwide)';
  const linkedin = 'https://www.linkedin.com/in/vaishnavibanchode';

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [projectType, setProjectType] = useState('Shopify Custom Section');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: '$500 - $1,500',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate rapid response & trigger festive confetti
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#0f4c52', '#ff6b35', '#efefec', '#2098a5']
        });
      } catch (err) {
        // Fallback gracefully if canvas-confetti is not loaded
      }
    }, 600);
  };

  const projectTypes = [
    'Shopify Custom Section',
    'Full Store Build / Redesign',
    'React Websites & Landing Pages',
    'Figma to Shopify',
    'Store Speed & CRO Audit'
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">Let's Connect</span>
          <h2 className="section-title">
            Have A Project In Mind? <br />
            <span className="text-gradient-teal">Let's Build Something Exceptional.</span>
          </h2>
          <p className="section-subtitle">
            Whether you need high-converting custom Shopify sections, a store overhaul, or a high-velocity React page,
            I'm ready to help you ship fast. Reach out directly or submit your inquiry below.
          </p>
        </div>

        <div className="contact-layout-grid">
          {/* Left Column: Direct Contact Info & Quick Actions */}
          <div className="contact-info-column">
            <div className="contact-direct-card glass-card">
              <span className="badge-pill badge-teal mb-4">Direct Communication</span>

              <h3 className="contact-direct-title">Quick Direct Channels</h3>
              <p className="contact-direct-sub">
                I respond within 2-4 hours on all channels. Feel free to shoot me an email, call, or chat directly on WhatsApp.
              </p>

              {/* Email Item */}
              <div className="contact-channel-item">
                <div className="channel-icon-box">
                  <Mail size={20} className="text-teal" />
                </div>
                <div className="channel-details">
                  <span className="channel-label">Email Address</span>
                  <a href={`mailto:${email}`} className="channel-value">
                    {email}
                  </a>
                </div>
                <button
                  className="channel-action-btn"
                  onClick={() => copyToClipboard(email, 'email')}
                  title="Copy email address"
                >
                  {copiedEmail ? <Check size={16} className="text-teal" /> : <Copy size={16} />}
                </button>
              </div>

              {/* Phone Item */}
              <div className="contact-channel-item">
                <div className="channel-icon-box">
                  <Phone size={20} className="text-teal" />
                </div>
                <div className="channel-details">
                  <span className="channel-label">Direct Phone</span>
                  <a href={`tel:${rawPhone}`} className="channel-value">
                    {phone}
                  </a>
                </div>
                <button
                  className="channel-action-btn"
                  onClick={() => copyToClipboard(phone, 'phone')}
                  title="Copy phone number"
                >
                  {copiedPhone ? <Check size={16} className="text-teal" /> : <Copy size={16} />}
                </button>
              </div>

              {/* WhatsApp Quick Connect */}
              <div className="contact-channel-item whatsapp-item">
                <div className="channel-icon-box bg-green">
                  <MessageSquare size={20} className="text-white" />
                </div>
                <div className="channel-details">
                  <span className="channel-label">Instant WhatsApp</span>
                  <span className="channel-value">Quick Chat Available</span>
                </div>
                <a
                  href={`https://wa.me/91${rawPhone}?text=Hi%20Vaishnavi,%20I'd%20like%20to%20discuss%20a%20Shopify%20project!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <span>Chat</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>

              {/* Location & Remote Availability */}
              <div className="contact-channel-item">
                <div className="channel-icon-box">
                  <MapPin size={20} className="text-cream" />
                </div>
                <div className="channel-details">
                  <span className="channel-label">Location</span>
                  <span className="channel-value">{location}</span>
                </div>
              </div>

              {/* LinkedIn Profile */}
              <div className="social-links-row">
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill-link"
                >
                  <Linkedin size={16} />
                  <span>Connect on LinkedIn</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Inquiry Form */}
          <div className="contact-form-column">
            <div className="contact-form-card glass-card">
              {isSubmitted ? (
                <div className="form-success-state">
                  <div className="success-icon-box">
                    <Sparkles size={36} className="text-teal" />
                  </div>
                  <h3 className="success-title">Thank You, {formData.name || 'Friend'}!</h3>
                  <p className="success-desc">
                    Your inquiry regarding <strong>{projectType}</strong> has been received.
                    I will review your requirements and reach out to <strong>{formData.email}</strong> within 2-4 hours.
                  </p>
                  <button
                    className="btn-secondary mt-4"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({ name: '', email: '', budget: '$500 - $1,500', message: '' });
                    }}
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="inquiry-form">
                  <div className="form-header-row">
                    <h3 className="form-title">Start A Project</h3>
                    <span className="badge-pill badge-cream">Prompt Response</span>
                  </div>

                  {/* Project Type Pills */}
                  <div className="form-group">
                    <label className="form-label">What can I help you build?</label>
                    <div className="type-pills-grid">
                      {projectTypes.map((type) => (
                        <button
                          type="button"
                          key={type}
                          className={`type-pill ${projectType === type ? 'active' : ''}`}
                          onClick={() => setProjectType(type)}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name and Email */}
                  <div className="form-row-2">
                    <div className="form-group">
                      <label className="form-label">Your Name</label>
                      <input
                        type="text"
                        required
                        className="form-input"
                        placeholder="Alex Morgan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Your Email</label>
                      <input
                        type="email"
                        required
                        className="form-input"
                        placeholder="alex@brand.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  {/* Budget Selector */}
                  <div className="form-group">
                    <label className="form-label">Estimated Budget / Scope</label>
                    <select
                      className="form-input form-select"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    >
                      <option value="$300 - $800">$300 - $800 (Single Custom Section / Fixes)</option>
                      <option value="$800 - $2,000">$800 - $2,000 (Multiple Custom Sections / Landing Page)</option>
                      <option value="$2,000 - $5,000+">$2,000 - $5,000+ (Full Store Build & Theme Architecture)</option>
                      <option value="Flexible / Retainer">Flexible / Monthly Development Retainer</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="form-group">
                    <label className="form-label">Project Details &amp; Goals</label>
                    <textarea
                      rows={4}
                      required
                      className="form-input form-textarea"
                      placeholder="Share a brief overview of your Shopify store, design links (Figma), or custom section requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full submit-btn"
                  >
                    <span>{isSubmitting ? 'Sending Request...' : 'Send Inquiry Now'}</span>
                    <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
