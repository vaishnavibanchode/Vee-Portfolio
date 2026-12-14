import React, { useState, useEffect } from 'react';
import { ArrowUp, Heart, ShoppingBag, Sparkles, Linkedin, Mail, Phone, MessageSquare } from 'lucide-react';

export const Footer = () => {
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const timeStr = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        }).format(new Date());
        setCurrentTime(timeStr);
      } catch (e) {
        setCurrentTime(new Date().toLocaleTimeString());
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer-wrapper">
      <div className="container">
        {/* Top Footer Banner */}
        <div className="footer-cta-card glass-card">
          <div className="footer-cta-left">
            <span className="badge-pill badge-teal">Ready To Ship?</span>
            <h2 className="footer-cta-heading">
              Let's turn your Shopify store into a <br />
              <span className="text-gradient-warm">high-converting sales engine.</span>
            </h2>
          </div>
          <div className="footer-cta-right">
            <a href="#contact" className="btn-primary">
              <span>Start Your Project Today</span>
              <Sparkles size={16} />
            </a>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="footer-columns-grid">
          {/* Brand Col */}
          <div className="footer-col brand-col">
            <div className="footer-logo">
              <span className="brand-badge">VB</span>
              <span className="footer-brand-name">Vaishnavi.dev</span>
            </div>
            <p className="footer-tagline">
              Shopify Theme Developer, React Frontend Specialist &amp; AI-Powered Vibe Coder with 3+ years of experience.
            </p>
            {/* Live Clock */}
            <div className="footer-time-badge">
              <span className="dot pulse"></span>
              <span>Nashik, IN: {currentTime} IST</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-nav-list">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About &amp; Bento</a></li>
              <li><a href="#services">Services &amp; Offerings</a></li>
              <li><a href="#section-customizer">Interactive Builder</a></li>
              <li><a href="#projects">Selected Projects</a></li>
              <li><a href="#vibe-lab">Vibe Coding Lab</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* Core Skills */}
          <div className="footer-col">
            <h4 className="footer-col-title">Core Focus</h4>
            <ul className="footer-nav-list">
              <li>Shopify OS 2.0 Theme Dev</li>
              <li>Custom Liquid Sections &amp; Blocks</li>
              <li>React Websites &amp; Landing Pages</li>
              <li>Figma &amp; Canva to Shopify</li>
              <li>AI-Assisted Vibe Coding</li>
              <li>CRO &amp; Store Speed Optimization</li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="footer-col">
            <h4 className="footer-col-title">Connect</h4>
            <div className="footer-contact-links">
              <a href="mailto:vaishnavibanchode@gmail.com" className="footer-contact-link">
                <Mail size={15} className="text-teal" />
                <span>vaishnavibanchode@gmail.com</span>
              </a>
              <a href="tel:9529640557" className="footer-contact-link">
                <Phone size={15} className="text-teal" />
                <span>+91 9529640557</span>
              </a>
              <a
                href="https://walink.me/sv7d06"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-link"
              >
                <MessageSquare size={15} className="text-teal" />
                <span>WhatsApp Direct Chat</span>
              </a>
              <a
                href="https://www.linkedin.com/in/vaishnavibanchode"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-contact-link"
              >
                <Linkedin size={15} className="text-teal" />
                <span>LinkedIn Profile</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom-bar">
          <p className="copyright-text">
            &copy; {new Date().getFullYear()} Vaishnavi Banchode. Engineered with React, Liquid &amp; AI Vibe Coding.
          </p>

          <button
            onClick={scrollToTop}
            className="back-to-top-btn"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
};
