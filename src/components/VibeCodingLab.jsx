import React, { useState } from 'react';
import { Sparkles, Terminal, Cpu, Zap, CheckCircle, Flame, ArrowRight } from 'lucide-react';

export const VibeCodingLab = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      step: '01',
      title: 'Context & Prompt Architecture',
      desc: 'I frame client wireframes, brand requirements, and Shopify OS 2.0 schema guidelines into high-precision prompt models.',
      badge: 'Architecture',
      codeSnippet: `// Step 1: Prompt Blueprint
Prompt: "Generate a modular Shopify 2.0 section with sticky Add-to-Cart drawer, 
color swatch variants, and JSON schema presets adhering to strict performance standards."`
    },
    {
      step: '02',
      title: 'Rapid Scaffolding & Generation',
      desc: 'AI generates boilerplates, Liquid tags, and clean semantic CSS in seconds, eliminating repetitive manual typing.',
      badge: '5x Velocity',
      codeSnippet: `// Step 2: Instant Scaffolding
{% schema %}
{
  "name": "Dynamic Sticky Cart Bar",
  "settings": [ ... ]
}
{% endschema %}`
    },
    {
      step: '03',
      title: 'Human Craftsmanship & QA',
      desc: 'I review every line of code, enforce cross-browser mobile compatibility, optimize asset loading, and eliminate bloat.',
      badge: 'Pixel Precision',
      codeSnippet: `// Step 3: Performance Validation
Lighthouse Mobile: 98/100
Core Web Vitals: Passed
Cumulative Layout Shift: 0.00`
    },
    {
      step: '04',
      title: 'Instant Client Turnaround',
      desc: 'Revisions and new feature requests are turned around in hours rather than waiting days for agency sprints.',
      badge: 'Rapid Shipping',
      codeSnippet: `// Step 4: Shipping to Production
Status: Deployed to Shopify Live Theme
Client Revision Turnaround: < 4 Hours`
    }
  ];

  const tools = [
    { name: 'Shopify Liquid', type: 'E-Commerce' },
    { name: 'React 18', type: 'Frontend' },
    { name: 'Figma', type: 'Design' },
    { name: 'Canva', type: 'Graphics' },
    { name: 'Tailored CSS', type: 'Styling' },
    { name: 'AI Models & Prompts', type: 'Velocity' },
    { name: 'JavaScript ES6+', type: 'Core' },
    { name: 'Git & Versioning', type: 'DevOps' }
  ];

  return (
    <section id="vibe-lab" className="vibe-lab-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">High-Velocity Engineering</span>
          <h2 className="section-title">
            The Vibe Coder Workflow: <br />
            <span className="text-gradient-teal">Building Faster with Modern AI</span>
          </h2>
          <p className="section-subtitle">
            "Vibe coding" isn't about letting AI write messy code — it's about mastering AI tools to eliminate repetitive
            scaffolding, allowing me to focus on high-impact design, flawless Liquid logic, and extreme performance.
          </p>
        </div>

        {/* Workflow Showcase Grid */}
        <div className="vibe-showcase-grid">
          {/* Left Step Selectors */}
          <div className="vibe-steps-column">
            {steps.map((item, idx) => (
              <div
                key={item.step}
                className={`vibe-step-card glass-card ${activeStep === idx ? 'active' : ''}`}
                onClick={() => setActiveStep(idx)}
              >
                <div className="step-header-row">
                  <span className="step-num">{item.step}</span>
                  <span className="badge-pill badge-teal">{item.badge}</span>
                </div>
                <h4 className="step-title">{item.title}</h4>
                <p className="step-desc">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Right Live Terminal Simulation */}
          <div className="vibe-terminal-card glass-card">
            <div className="terminal-topbar">
              <div className="terminal-dots">
                <span className="dot red"></span>
                <span className="dot yellow"></span>
                <span className="dot green"></span>
              </div>
              <div className="terminal-title">
                <Terminal size={14} className="text-teal" />
                <span>vibe-engine-pipeline.log</span>
              </div>
              <span className="badge-pill badge-sky">Active Step {steps[activeStep].step}</span>
            </div>

            <div className="terminal-body">
              <div className="terminal-stream">
                <span className="prompt-symbol">&gt;</span>
                <span className="terminal-action">Executing {steps[activeStep].title}...</span>
              </div>

              <pre className="terminal-code-block">
                <code>{steps[activeStep].codeSnippet}</code>
              </pre>

              <div className="terminal-stats-grid">
                <div className="term-stat">
                  <span className="stat-label">Shipping Velocity</span>
                  <span className="stat-highlight">3x - 5x Faster</span>
                </div>
                <div className="term-stat">
                  <span className="stat-label">Code Rigor</span>
                  <span className="stat-highlight">100% Tested</span>
                </div>
                <div className="term-stat">
                  <span className="stat-label">Merchant Experience</span>
                  <span className="stat-highlight">Frictionless</span>
                </div>
              </div>
            </div>

            {/* Tools Ribbon */}
            <div className="tools-ribbon">
              <span className="tools-ribbon-label">Primary Toolbelt:</span>
              <div className="tools-pills-row">
                {tools.map((t, i) => (
                  <span key={i} className="tool-badge">
                    {t.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
