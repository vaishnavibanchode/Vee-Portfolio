import React, { useState } from 'react';
import { ArrowUpRight, Code, ExternalLink, Sparkles, X, CheckCircle, Eye, Layers, KeyRound, Copy, Check } from 'lucide-react';
import { projectsData } from '../data/projectsData';

export const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyPassword = (e, projectId, password) => {
    e.stopPropagation();
    navigator.clipboard.writeText(password);
    setCopiedId(projectId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const categories = [
    { key: 'all', label: 'All Projects' },
    { key: 'shopify', label: 'Shopify Stores' },
    { key: 'react', label: 'React Websites' },
  ];

  const filteredProjects = activeCategory === 'all'
    ? projectsData
    : projectsData.filter((p) => p.categoryKey === activeCategory);

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">Selected Works</span>
          <h2 className="section-title">
            Featured E-Commerce <br />
            <span className="text-gradient-teal">&amp; Frontend Builds</span>
          </h2>
          <p className="section-subtitle">
            A curated showcase of custom Shopify themes, modular OS 2.0 sections, and high-performance React websites.
            Click any project to inspect technical architecture and live snippets.
          </p>
        </div>

        {/* Filter Tabs Bar */}
        <div className="filter-tabs-wrapper">
          <div className="filter-tabs-bar">
            {categories.map((cat) => (
              <button
                key={cat.key}
                className={`filter-btn ${activeCategory === cat.key ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.key)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="project-card glass-card"
              onClick={() => setSelectedProject(project)}
            >
              {/* Card Banner / Visual Mock */}
              <div
                className="project-card-banner"
                style={{ background: project.gradient }}
              >
                <div className="project-banner-overlay"></div>
                <div className="project-banner-badges">
                  <span className="badge-pill badge-cream">{project.category}</span>
                  <span className="project-metric-pill">{project.metric}</span>
                </div>

                {/* Decorative Visual Content */}
                <div className="project-visual-preview">
                  <div className="visual-window-pill">
                    <span className="window-dot red"></span>
                    <span className="window-dot yellow"></span>
                    <span className="window-dot green"></span>
                    <span className="window-title">
                      {project.liveUrl ? project.liveUrl.replace('https://', '').replace('/', '') : `${project.title.toLowerCase()}.dev`}
                    </span>
                  </div>
                  <div className="visual-hero-snippet">
                    <span className="snippet-accent">{project.role}</span>
                    <p className="snippet-headline">{project.subtitle}</p>
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="project-card-content">
                <div className="project-title-row">
                  <h3 className="project-card-title">{project.title}</h3>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card-arrow"
                      onClick={(e) => e.stopPropagation()}
                      title={`Open ${project.title} Live Storefront (Pass: ${project.password})`}
                    >
                      <ArrowUpRight size={18} />
                    </a>
                  ) : (
                    <div className="project-card-arrow">
                      <ArrowUpRight size={18} />
                    </div>
                  )}
                </div>

                <p className="project-card-desc">{project.description}</p>

                {/* Tech Tags */}
                <div className="project-tags-row">
                  {project.tags.slice(0, 4).map((tag, i) => (
                    <span key={i} className="project-tag-chip">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Storefront Password Copy Bar (if password-protected) */}
                {project.password && (
                  <div
                    className="project-password-box"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="password-info">
                      <KeyRound size={13} className="text-teal" />
                      <span className="password-label">Store Pass:</span>
                      <code className="password-code">{project.password}</code>
                    </div>
                    <button
                      type="button"
                      className="btn-copy-pass"
                      onClick={(e) => handleCopyPassword(e, project.id, project.password)}
                      title={`Copy password (${project.password})`}
                    >
                      {copiedId === project.id ? (
                        <>
                          <Check size={12} />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={12} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}

                {/* Bottom CTA bar */}
                <div className="project-bottom-bar">
                  <span className="turnaround-label">
                    <Sparkles size={13} className="text-teal" /> {project.duration}
                  </span>
                  <span className="view-case-study-btn">
                    Case Study &amp; Specs &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Project URLs Notice Banner */}
        <div className="project-notice-banner glass-card">
          <div className="notice-left">
            <span className="badge-pill badge-teal">Live Portfolio Note</span>
            <h4 className="notice-title">Have a specific project in mind or want a custom walkthrough?</h4>
            <p className="notice-desc">
              All projects are engineered with modular Liquid OS 2.0 schemas and tested on multiple screen sizes.
              Custom live demonstration URLs and test stores are available upon request.
            </p>
          </div>
          <a href="#contact" className="btn-primary notice-cta">
            <span>Request Demo Store</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div className="modal-container glass-card" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="modal-header">
              <div className="modal-badge-group">
                <span className="badge-pill badge-teal">{selectedProject.category}</span>
                <span className="badge-pill badge-sky">{selectedProject.metric}</span>
              </div>
              <button
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close Case Study"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="modal-body">
              <div className="modal-title-section">
                <h2 className="modal-title">{selectedProject.title}</h2>
                <p className="modal-subtitle">{selectedProject.subtitle}</p>
                <p className="modal-role-meta">
                  <strong>Role:</strong> {selectedProject.role} • <strong>Delivery Time:</strong> {selectedProject.duration}
                </p>
              </div>

              {selectedProject.password && (
                <div className="modal-password-bar">
                  <div className="password-info">
                    <KeyRound size={15} className="text-teal" />
                    <span className="password-label">Storefront Password:</span>
                    <code className="password-code">{selectedProject.password}</code>
                  </div>
                  <button
                    type="button"
                    className="btn-copy-pass"
                    onClick={(e) =>
                      handleCopyPassword(e, `modal-${selectedProject.id}`, selectedProject.password)
                    }
                  >
                    {copiedId === `modal-${selectedProject.id}` ? (
                      <>
                        <Check size={13} />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} />
                        <span>Copy Password</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Highlights & Engineering Details */}
              <div className="modal-section-block">
                <h4 className="modal-subheading">Key Engineering Highlights</h4>
                <div className="modal-highlights-grid">
                  {selectedProject.highlights.map((item, idx) => (
                    <div key={idx} className="highlight-item">
                      <CheckCircle size={16} className="text-teal mt-1" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Code Snippet / Architecture Showcase */}
              {selectedProject.liquidSnippet && (
                <div className="modal-section-block">
                  <div className="modal-code-header">
                    <div className="code-header-title">
                      <Code size={16} className="text-teal" />
                      <span>Architecture / Code Structure</span>
                    </div>
                    <span className="badge-pill badge-cream">Production-Ready</span>
                  </div>
                  <pre className="modal-code-pre">
                    <code>{selectedProject.liquidSnippet}</code>
                  </pre>
                </div>
              )}

              {/* Technologies Used */}
              <div className="modal-section-block">
                <h4 className="modal-subheading">Tech Stack &amp; Tools</h4>
                <div className="modal-tags-list">
                  {selectedProject.tags.map((tag, idx) => (
                    <span key={idx} className="badge-pill badge-teal">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="modal-footer">
              <button
                className="btn-secondary"
                onClick={() => setSelectedProject(null)}
              >
                Close Preview
              </button>

              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-live-store-preview"
                >
                  <ExternalLink size={15} />
                  <span>
                    {selectedProject.password
                      ? `View Live Store (Pass: ${selectedProject.password})`
                      : 'Open Live Website ↗'}
                  </span>
                </a>
              )}

              <a
                href="#contact"
                className="btn-primary"
                onClick={() => setSelectedProject(null)}
              >
                <span>Discuss Similar Build</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
