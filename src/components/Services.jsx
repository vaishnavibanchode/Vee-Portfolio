import React from 'react';
import { Check, ArrowUpRight, Sparkles, Layers, ShoppingBag, Code, Smartphone, Zap } from 'lucide-react';
import { servicesData } from '../data/servicesData';

export const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">Capabilities &amp; Offerings</span>
          <h2 className="section-title">
            Tailored E-Commerce <br />
            <span className="text-gradient-teal">&amp; Frontend Development Services</span>
          </h2>
          <p className="section-subtitle">
            From single drag-and-drop custom sections to complete Shopify store builds and high-impact React landing pages,
            here is how I help brands and agencies ship faster.
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {servicesData.map((service) => (
            <div key={service.id} className="service-card glass-card">
              <div className="service-card-top">
                <span className="service-number">{service.number}</span>
                <span className="badge-pill badge-sky">{service.highlight}</span>
              </div>

              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>

              {/* Deliverables List */}
              <div className="service-deliverables">
                <span className="deliverables-heading">What's Included:</span>
                {service.deliverables.map((item, idx) => (
                  <div key={idx} className="deliverable-item">
                    <Check size={15} className="text-teal" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="service-footer">
                <a href="#contact" className="service-cta-link">
                  <span>Inquire about this</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
