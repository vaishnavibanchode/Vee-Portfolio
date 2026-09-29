import React from 'react';
import { Sparkles, Code, CheckCircle, Smartphone, Cpu, ArrowUpRight, Award, Zap } from 'lucide-react';

export const AboutBento = () => {
  return (
    <section id="about" className="about-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">Behind The Builds</span>
          <h2 className="section-title">
            Shaping E-Commerce Stores <br />
            <span className="text-gradient-teal">That Turn Visitors Into Customers</span>
          </h2>
          <p className="section-subtitle">
            I am a Shopify Theme Developer, React Frontend Specialist, and AI Vibe Coder with 3+ years of experience
            crafting bespoke digital storefronts with performance, usability, and speed at the core.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="bento-grid">
          {/* Card 1: 3+ Years Experience & Philosophy (Spans 2 columns) */}
          <div className="bento-card bento-hero-card card-pastel-mint glass-card">
            <div className="bento-badge-group">
              <span className="badge-pill badge-teal">
                <Award size={14} /> 3+ Years Experience
              </span>
              <span className="badge-pill badge-cream">Full-Stack E-Commerce</span>
            </div>

            <h3 className="bento-title">
              Engineering Clean Themes, Not App Bloat.
            </h3>
            <p className="bento-desc">
              Many Shopify stores slow to a crawl because of dozens of conflicting third-party apps. My approach is different:
              I build <strong>bespoke Liquid sections</strong> and <strong>native OS 2.0 blocks</strong> that give store merchants full drag-and-drop
              freedom while keeping the codebase lightweight, blazing fast, and 100% bug-free.
            </p>

            <div className="bento-feature-list">
              <div className="bento-feature-item">
                <CheckCircle size={18} className="text-teal" />
                <span>Zero dependency on bloated monthly-subscription apps</span>
              </div>
              <div className="bento-feature-item">
                <CheckCircle size={18} className="text-teal" />
                <span>100% merchant-friendly customizable Shopify Theme Editor schemas</span>
              </div>
              <div className="bento-feature-item">
                <CheckCircle size={18} className="text-teal" />
                <span>Optimized checkout funnels and mobile conversion architecture</span>
              </div>
            </div>

            <div className="bento-mini-stats">
              <div className="mini-stat">
                <span className="mini-stat-num">30+</span>
                <span className="mini-stat-label">Projects Completed</span>
              </div>
              <div className="mini-stat">
                <span className="mini-stat-num">50+</span>
                <span className="mini-stat-label">Custom Sections Built</span>
              </div>
              <div className="mini-stat">
                <span className="mini-stat-num">&lt;1.0s</span>
                <span className="mini-stat-label">Average Store Load Time</span>
              </div>
            </div>
          </div>

          {/* Card 2: AI Vibe Coder Superpower */}
          <div className="bento-card bento-vibe-card card-pastel-sky glass-card">
            <div className="bento-badge-group">
              <span className="badge-pill badge-sky">
                <Sparkles size={14} /> Vibe Coding Advantage
              </span>
            </div>

            <h3 className="bento-title">AI Speed. Human Craftsmanship.</h3>
            <p className="bento-desc">
              As a modern "vibe coder", I leverage advanced AI models and intelligent tooling to accelerate scaffolding,
              refactoring, and testing. What normally takes an agency weeks to deliver, I can build and polish in days.
            </p>

            <div className="vibe-comparison-box">
              <div className="comparison-row">
                <span className="comp-label">Traditional Development</span>
                <span className="comp-bar bar-slow">3 - 4 Weeks</span>
              </div>
              <div className="comparison-row">
                <span className="comp-label font-bold text-teal">My AI-Assisted Workflow</span>
                <span className="comp-bar bar-fast">3 - 5 Days 🚀</span>
              </div>
            </div>
          </div>

          {/* Card 3: Figma to Shopify Pixel Precision */}
          <div className="bento-card card-pastel-lavender glass-card">
            <div className="bento-badge-group">
              <span className="badge-pill badge-lavender">Figma &amp; Canva</span>
            </div>

            <h3 className="bento-title">Pixel-Perfect Design Translation</h3>
            <p className="bento-desc">
              From high-fidelity Figma mockups or Canva assets to live Shopify themes, I preserve every subtle typography scale,
              padding ratio, and micro-interaction with precision.
            </p>

            <div className="tech-tags-cloud">
              <span className="tech-chip">Figma</span>
              <span className="tech-chip">Canva</span>
              <span className="tech-chip">Liquid OS 2.0</span>
              <span className="tech-chip">CSS Variables</span>
              <span className="tech-chip">Mobile First</span>
            </div>
          </div>

          {/* Card 4: Academic Rigor & CS Background */}
          <div className="bento-card card-pastel-butter glass-card">
            <div className="bento-badge-group">
              <span className="badge-pill badge-butter">Technical Background</span>
            </div>

            <h3 className="bento-title">Strong CS &amp; Master's Foundation</h3>
            <p className="bento-desc">
              Backed by an <strong>M.Tech in CTIS</strong> and <strong>Bachelor's in Computer Science</strong>,
              I write scalable, secure code built on sound computer science principles.
            </p>

            <div className="academic-pills">
              <div className="academic-pill">
                <span className="deg-title">M.Tech — CTIS</span>
                <span className="deg-grade">Postgraduate</span>
              </div>
              <div className="academic-pill">
                <span className="deg-title">B.Tech — Computer Science</span>
                <span className="deg-grade">Undergraduate</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
