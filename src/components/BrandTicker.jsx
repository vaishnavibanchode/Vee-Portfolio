import React from 'react';
import { ShoppingBag, Code, Zap, Figma, Sparkles, Layout, CheckCircle2, Cpu } from 'lucide-react';

export const BrandTicker = () => {
  const tickerItems = [
    { icon: <ShoppingBag size={18} className="text-teal" />, text: 'Shopify OS 2.0' },
    { icon: <Code size={18} className="text-teal-accent" />, text: 'Custom Liquid Engineering' },
    { icon: <Cpu size={18} className="text-teal" />, text: 'AI Vibe Coding Workflows' },
    { icon: <Layout size={18} className="text-teal-accent" />, text: 'Drag-and-Drop Sections' },
    { icon: <Zap size={18} className="text-teal" />, text: 'React Websites & Landing Pages' },
    { icon: <Figma size={18} className="text-teal-accent" />, text: 'Figma to Pixel-Perfect Code' },
    { icon: <CheckCircle2 size={18} className="text-teal" />, text: '3+ Years Proven Delivery' },
    { icon: <Sparkles size={18} className="text-teal-accent" />, text: 'Sub-second Load Times' },
  ];

  return (
    <section className="brand-ticker-section" aria-label="Core Capabilities Marquee">
      <div className="ticker-intro-label">
        <span>Trusted Skills &amp; Modern E-Commerce Technologies</span>
      </div>

      <div className="marquee-wrapper">
        <div className="marquee-fade-left"></div>
        <div className="marquee-track">
          {/* First loop */}
          {tickerItems.map((item, index) => (
            <div key={`ticker-1-${index}`} className="ticker-pill">
              {item.icon}
              <span className="ticker-text">{item.text}</span>
            </div>
          ))}
          {/* Second duplicate loop for seamless infinite scroll */}
          {tickerItems.map((item, index) => (
            <div key={`ticker-2-${index}`} className="ticker-pill">
              {item.icon}
              <span className="ticker-text">{item.text}</span>
            </div>
          ))}
        </div>
        <div className="marquee-fade-right"></div>
      </div>
    </section>
  );
};
