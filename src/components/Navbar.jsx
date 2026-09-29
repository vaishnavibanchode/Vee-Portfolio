import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X, Sparkles, Send } from 'lucide-react';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 120);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Interactive Demo', href: '#section-customizer' },
    { name: 'Projects', href: '#projects' },
    { name: 'Vibe Lab', href: '#vibe-lab' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`navbar-wrapper ${isScrolled ? 'navbar-scrolled' : ''}`}>
      <div className="navbar-container">
        {/* Brand / Logo */}
        <a href="#home" className="brand-logo" aria-label="Vaishnavi Banchode">
          <div className="brand-badge">VB</div>
          <div className="brand-text">
            <span className="brand-name">Vaishnavi.dev</span>
            <span className="brand-status">
              <span className="status-dot"></span> Available for work
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-item">
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div className="nav-actions">
          <a href="#contact" className="nav-cta-btn">
            <span>Get in touch</span>
            <div className="cta-icon-circle">
              <ArrowUpRight size={15} />
            </div>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <div className="mobile-drawer-content">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="mobile-nav-link"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="btn-primary mobile-cta"
              onClick={() => setMobileMenuOpen(false)}
            >
              <span>Get in touch</span>
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
