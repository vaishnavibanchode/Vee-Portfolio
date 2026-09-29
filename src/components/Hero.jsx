import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  CheckCircle2,
  Zap,
  Layers,
  Cpu,
  ShieldCheck,
  ExternalLink,
  Copy,
  Check,
  ShoppingBag,
  Flame
} from 'lucide-react';
import gsap from 'gsap';

export const Hero = () => {
  const [copiedPass, setCopiedPass] = useState(false);

  const elanorUrl = 'https://elanor-i98vwytj.myshopify.com';
  const elanorPass = 'Vee';

  const handleCopyPass = () => {
    navigator.clipboard.writeText(elanorPass);
    setCopiedPass(true);
    setTimeout(() => setCopiedPass(false), 2200);
  };

  useEffect(() => {
    // GSAP Reveal Animation
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.folioblox-hero-card',
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.hero-left-col',
        { opacity: 0, x: -25 },
        { opacity: 1, x: 0, duration: 1, delay: 0.15, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.hero-right-card-wrap',
        { opacity: 0, x: 25, scale: 0.97 },
        { opacity: 1, x: 0, scale: 1, duration: 1, delay: 0.25, ease: 'power3.out' }
      );
      gsap.fromTo(
        '.numbered-item',
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, delay: 0.4, ease: 'power2.out' }
      );
    });

    return () => ctx.revert();
  }, []);

  const numberedCards = [
    {
      number: '#01',
      title: 'Custom Sections',
      desc: 'OS 2.0 Drag & Drop',
    },
    {
      number: '#02',
      title: 'Live Storefronts',
      desc: 'Elanor Perfumes & Brands',
    },
    {
      number: '#03',
      title: 'Zero-App Bloat',
      desc: 'Sub-Second Page Speeds',
    },
    {
      number: '#04',
      title: 'AI Vibe Coding',
      desc: '3 - 5 Day Turnaround',
    },
  ];

  return (
    <section id="home" className="hero-fullwidth-section" aria-label="Introduction Banner">
      {/* Full-width curved luxury container */}
      <div className="folioblox-hero-card">
        {/* Soft Ambient Pastel Mesh Overlays */}
        <div className="hero-glow-mesh"></div>
        <div className="hero-glow-teal"></div>
        <div className="hero-noise-overlay"></div>

        {/* Top In-Banner Navigation */}
        <div className="hero-inner-nav">
          <a href="#home" className="hero-nav-brand">
            <span className="brand-dot"></span>
            <span className="brand-text">Vaishnavi.dev</span>
          </a>

          <nav className="hero-nav-links">
            <a href="#home" className="hero-nav-link">Home</a>
            <a href="#about" className="hero-nav-link">About</a>
            <a href="#section-customizer" className="hero-nav-link">Theme Customizer</a>
            <a href="#projects" className="hero-nav-link">Projects</a>
            <a href="#services" className="hero-nav-link">Services</a>
          </nav>

          <a href="#contact" className="hero-nav-cta">
            <span>Get in touch</span>
            <div className="cta-arrow-circle">
              <ArrowUpRight size={14} />
            </div>
          </a>
        </div>

        {/* Hero 2-Column Foreground Grid */}
        <div className="hero-card-grid">
          {/* Left Column: Pinterest Modern Editorial Narrative */}
          <div className="hero-left-col">
            {/* Live Status & Store Spotlight Badge */}
            <div className="hero-badge-row">
              <div className="hero-vibe-badge">
                <span className="badge-live-pulse"></span>
                <span>Available for Shopify Theme Builds</span>
              </div>
              <a
                href={elanorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-store-pill-link"
                title="Open Elanor Perfumes preview in a new tab"
              >
                <Sparkles size={13} className="text-teal" />
                <span>Featured Store: <strong>Elanor Perfumes</strong></span>
                <ArrowUpRight size={13} />
              </a>
            </div>

            {/* Massive Pinterest-Style Editorial Typography */}
            <h1 className="hero-huge-title">
              Shopify Theme <br />
              Developer <br />
              <span className="text-serif-italic">&amp; E-Commerce Architect</span>
            </h1>

            <p className="hero-statement-subtext">
              High-converting digital storefronts crafted with bespoke Liquid OS 2.0 architecture and sub-second performance.
              Zero third-party app bloat — engineered for luxury brands, modern founders, and high-growth stores.
            </p>

            {/* CTAs with direct client store access */}
            <div className="hero-cta-group">
              <a
                href={elanorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero-primary"
              >
                <span>View Live Store (Elanor)</span>
                <ExternalLink size={16} />
              </a>

              <a href="#section-customizer" className="btn-hero-secondary">
                <span>Try Live Customizer</span>
                <ArrowDownRight size={16} />
              </a>
            </div>

            {/* Store Password Helper Pill */}
            <div className="hero-password-quickbar">
              <span className="pwd-label">Store Password:</span>
              <button
                className="pwd-copy-pill"
                onClick={handleCopyPass}
                title="Click to copy store password"
              >
                <code>{elanorPass}</code>
                {copiedPass ? (
                  <span className="pwd-copied-badge">
                    <Check size={12} /> Copied!
                  </span>
                ) : (
                  <span className="pwd-copy-hint">
                    <Copy size={12} /> Copy
                  </span>
                )}
              </button>
              <span className="pwd-note">Click to copy password for <code>{elanorUrl.replace('https://', '').slice(0, 20)}...</code></span>
            </div>

            {/* Quick credibility bullet points */}
            <div className="hero-trust-row">
              <span className="hero-trust-item">
                <CheckCircle2 size={14} className="text-teal" /> 3+ Years Proven Delivery
              </span>
              <span className="hero-trust-item">
                <CheckCircle2 size={14} className="text-teal" /> Zero App Bloat
              </span>
              <span className="hero-trust-item">
                <CheckCircle2 size={14} className="text-teal" /> M.Tech CS Foundation
              </span>
            </div>
          </div>

          {/* Right Column: Pinterest-Style Live Store Showcase Bento Card */}
          <div className="hero-right-card-wrap">
            <div className="hero-store-showcase-card glass-card">
              {/* Browser Window Bar */}
              <div className="store-card-window-bar">
                <div className="terminal-dots">
                  <span className="dot red"></span>
                  <span className="dot yellow"></span>
                  <span className="dot green"></span>
                </div>
                <div className="store-card-url-pill">
                  <ShoppingBag size={12} className="text-teal" />
                  <span>elanor-i98vwytj.myshopify.com</span>
                </div>
                <span className="badge-pill badge-teal">OS 2.0 Live Draft</span>
              </div>

              {/* Store Visual Showcase Image */}
              <div className="store-card-preview-stage">
                <img
                  src="/sections/elanor-perfumes-hero.png"
                  alt="Elanor Perfumes - Luxury Shopify Storefront engineered by Vaishnavi Banchode"
                  className="store-card-img"
                  loading="eager"
                />

                {/* Floating Product Badge */}
                <div className="store-floating-badge">
                  <span className="badge-dot-gold"></span>
                  <span>PHLUR Cherry Stem • Rs. 3,999.00</span>
                </div>
              </div>

              {/* Store Metadata & Quick Access Bar */}
              <div className="store-card-footer">
                <div className="store-meta-text">
                  <h4 className="store-card-title">Elanor Perfumes</h4>
                  <p className="store-card-desc">
                    Where Luxury Meets Everyday Elegance • Bespoke Liquid scent category selectors, glass buy-cards &amp; 98 mobile performance.
                  </p>
                </div>

                <div className="store-action-row">
                  <a
                    href={elanorUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-store-visit"
                  >
                    <span>Open Live Storefront</span>
                    <ArrowUpRight size={15} />
                  </a>

                  <button
                    className="btn-store-copy-pass"
                    onClick={handleCopyPass}
                    title="Copy store password"
                  >
                    {copiedPass ? <Check size={14} className="text-teal" /> : <Copy size={14} />}
                    <span>Pass: <strong>{elanorPass}</strong></span>
                  </button>
                </div>

                {/* Tech Chips */}
                <div className="store-tech-chips">
                  <span className="store-chip">Liquid OS 2.0</span>
                  <span className="store-chip">Scent Selectors</span>
                  <span className="store-chip">Sub-Second Speed</span>
                  <span className="store-chip">No App Bloat</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Numbered Index Strip (#01 to #04) */}
        <div className="hero-bottom-numbered-wrap">
          <div className="hero-bottom-numbered-strip">
            {numberedCards.map((card) => (
              <div key={card.number} className="numbered-item">
                <span className="item-number">{card.number}</span>
                <span className="item-title">{card.title}</span>
                <span className="item-desc">{card.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
