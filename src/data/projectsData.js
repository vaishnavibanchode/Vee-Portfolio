export const projectsData = [
  {
    id: 'elanor-perfumes',
    title: 'Elanor Perfumes',
    category: 'Shopify Stores',
    categoryKey: 'shopify',
    subtitle: 'Where Luxury Meets Everyday Elegance',
    badge: 'Live Client Storefront',
    metric: '98 Mobile Speed • OS 2.0',
    liveUrl: 'https://elanor-i98vwytj.myshopify.com',
    password: 'Vee',
    description: 'Bespoke Shopify Online Store 2.0 luxury perfume storefront with custom scent category selectors (Jasmine, Rose, Vanilla, Melon, Amber, Cherry), floating glass buy-cards, and zero third-party app bloat.',
    role: 'Lead Shopify Theme Developer',
    duration: '1 Week (AI-Accelerated)',
    image: '/sections/elanor-perfumes-hero.png',
    tags: ['Shopify OS 2.0', 'Liquid Coding', 'Scent Selectors', 'Glassmorphism', 'Zero App Bloat'],
    highlights: [
      'Interactive Liquid scent selector pills with instant product visual filtering',
      'Floating glass buy-card for signature fragrance (PHLUR CHERRY STEM)',
      'Sub-second mobile loading speed with 98 Lighthouse performance score',
      'Password-protected live client store: https://elanor-i98vwytj.myshopify.com (password: Vee)'
    ],
    liquidSnippet: `{% comment %}
  ==============================================================
  Elanor Perfumes: Bespoke Editorial Hero & Scent Selector
  Architected by Vaishnavi Banchode (Shopify OS 2.0 Native)
  ==============================================================
{% endcomment %}
<section class="elanor-hero-section" data-section-id="{{ section.id }}">
  <div class="elanor-scent-selectors">
    {% for block in section.blocks %}
      <a href="{{ block.settings.collection_url }}" class="scent-pill-link">
        <span>{{ block.settings.scent_name }}</span> &nearr;
      </a>
    {% endfor %}
  </div>

  <div class="elanor-hero-card glass-panel">
    <div class="elanor-product-meta">
      <span class="product-type">{{ section.settings.product_category }}</span>
      <h3 class="product-title">{{ section.settings.featured_perfume }}</h3>
      <span class="product-price">{{ section.settings.price }}</span>
    </div>
  </div>
</section>`,
    color: '#3b1c14',
    accentColor: '#e08365',
    gradient: 'linear-gradient(135deg, #1c0e0a 0%, #3d1d15 50%, #683023 100%)'
  },
  {
    id: 'lumea-skincare',
    title: 'Lumea Skincare',
    category: 'Shopify Stores',
    categoryKey: 'shopify',
    subtitle: 'Editorial D2C Skincare Storefront (ShopZ Theme)',
    badge: 'Live Client Storefront',
    metric: 'OS 2.0 • Shoppable UGC',
    liveUrl: 'https://shopz-theme.myshopify.com/',
    password: 'Vee',
    description: 'Clean editorial Shopify Online Store 2.0 skincare storefront featuring sage-green mega-menu navigation, inline-media headline banners, an interactive 3-step skincare routine builder, shoppable lifestyle photo/video grids, and a free-shipping cart drawer.',
    role: 'Lead Shopify Theme Developer',
    duration: '1 Week (AI-Accelerated)',
    tags: ['Shopify OS 2.0', 'Liquid Coding', 'Shoppable UGC', 'Routine Builder', 'Cart Drawer'],
    highlights: [
      'Interactive 3-step skincare routine accordion (Cleansers, Serums, Toners) with direct collection CTAs',
      'Shoppable lifestyle photo & video grid with concern tabs and floating one-click Quick Add pins',
      'Slide-over cart drawer with live INR free-shipping threshold bar, wishlist counter, and predictive search',
      'Live client storefront: https://shopz-theme.myshopify.com/ (password: Vee)'
    ],
    liquidSnippet: `{% comment %}
  ==============================================================
  Lumea Skincare (ShopZ): Interactive Routine Builder & Shoppable UGC
  Architected in Shopify Online Store 2.0 Liquid
  ==============================================================
{% endcomment %}
<section class="skincare-routine-wrapper" data-section-id="{{ section.id }}">
  <div class="routine-steps">
    {% for block in section.blocks %}
      <details class="routine-step-item" {% if forloop.first %}open{% endif %}>
        <summary class="routine-step-trigger">
          <span class="step-num">STEP {{ forloop.index }}</span>
          <span class="step-title">{{ block.settings.step_title }}</span>
        </summary>
        <div class="routine-step-body">
          <p>{{ block.settings.step_description }}</p>
          <a href="{{ block.settings.collection_url }}" class="btn-pill-dark">
            {{ block.settings.cta_label }}
          </a>
        </div>
      </details>
    {% endfor %}
  </div>
</section>`,
    color: '#1c2a21',
    accentColor: '#9caf88',
    gradient: 'linear-gradient(135deg, #141f18 0%, #24382b 50%, #3a5241 100%)'
  },
  {
    id: 'glamour-studio-salon',
    title: 'Glamour Studio Salon',
    category: 'React Websites',
    categoryKey: 'react',
    subtitle: 'Luxury Hair, Beauty & Wellness Landing Page',
    badge: 'Live React Web App',
    metric: 'Sub-Second Speed • Vercel Hosted',
    liveUrl: 'https://salon-landing-beryl.vercel.app/',
    description: 'Engineered a modern, conversion-focused React landing page for a premier beauty salon & wellness spa featuring interactive appointment booking flows, categorized service menus (Haircut, Balayage, Facials, Body Spa), and silky responsive design.',
    role: 'Frontend React Developer & UI Designer',
    duration: '3 Days (Vibe Coding)',
    tags: ['React 18', 'Tailwind CSS', 'Vite', 'Lucide Icons', 'Vercel Deployment'],
    highlights: [
      'Interactive appointment booking modal with dynamic service selection and pricing tiers',
      'Showcases 50+ luxury treatments across Haircut & Styling, Hair Coloring, Facials & Skincare, and Body Spa',
      '100% mobile-first responsive architecture with smooth transitions and curated luxury typography (Playfair Display & Inter)',
      'Deployed on Vercel with instant edge caching and sub-second page loads: https://salon-landing-beryl.vercel.app/'
    ],
    liquidSnippet: `// Glamour Studio: Interactive Service Booking Component
import React, { useState } from 'react';
import { Sparkles, Calendar, Clock, Check } from 'lucide-react';

export const ServiceBookingModal = ({ selectedService, onClose }) => {
  const [booked, setBooked] = useState(false);

  return (
    <div className="booking-modal-overlay">
      <div className="booking-card glass-panel">
        <span className="badge-category">{selectedService.category}</span>
        <h3 className="service-name">{selectedService.title}</h3>
        <p className="price-tag">{selectedService.price}</p>
        <button 
          className="btn-confirm-appointment"
          onClick={() => setBooked(true)}
        >
          {booked ? '✓ Appointment Reserved!' : 'Confirm Reservation'}
        </button>
      </div>
    </div>
  );
};`,
    color: '#1f0d18',
    accentColor: '#f43f5e',
    gradient: 'linear-gradient(135deg, #180914 0%, #3b1427 50%, #541634 100%)'
  },
  {
    id: 'saishree-hospital',
    title: 'Sai Shree Hospital',
    category: 'React Websites',
    categoryKey: 'react',
    subtitle: 'Super Speciality Hospital & Research Centre',
    badge: 'Live Healthcare Web App',
    metric: '24/7 Emergency • Vercel Hosted',
    liveUrl: 'https://saishreehospital.vercel.app/',
    description: 'Engineered a modern, accessible React web application for a premier multi-speciality hospital in Ozar MIDC, featuring instant 24/7 emergency dispatch call hotlines, specialist doctor directory, departmental services guide, PMJAY/Cashless insurance empanelment, and mobile-first navigation.',
    role: 'Frontend React Developer & UI Designer',
    duration: '3 Days (Vibe Coding)',
    tags: ['React 18', 'Tailwind CSS', 'Vite', 'Lucide Icons', 'Vercel Deployment'],
    highlights: [
      'One-click 24/7 emergency dispatch call integration (85519 21222) with animated pulse indicator',
      'Specialist doctor directory and departmental services index across Critical Care, Cardiology, Orthopedics, and Surgery',
      'Comprehensive Cashless Mediclaim & PMJAY empanelment showcase for patient affordability',
      'Deployed on Vercel with high-speed asset delivery and accessible design: https://saishreehospital.vercel.app/'
    ],
    liquidSnippet: `// Sai Shree Hospital: Quick 24/7 Emergency Dispatch Hotline Component
import React from 'react';
import { PhoneCall, HeartPulse, ShieldCheck } from 'lucide-react';

export const EmergencyHotlineBar = ({ emergencyNumber = '85519 21222' }) => {
  return (
    <aside className="emergency-alert-bar" role="alert">
      <div className="alert-content">
        <span className="live-pulse-badge"></span>
        <HeartPulse size={18} className="text-emergency" />
        <strong>24/7 Emergency Trauma & ICU Care</strong>
        <a href={\`tel:\${emergencyNumber.replace(/\\s+/g, '')}\`} className="btn-call-emergency">
          <PhoneCall size={16} />
          <span>Call: {emergencyNumber}</span>
        </a>
      </div>
    </aside>
  );
};`,
    color: '#0c1b2e',
    accentColor: '#38bdf8',
    gradient: 'linear-gradient(135deg, #091322 0%, #0d2847 50%, #153e6b 100%)'
  },
  {
    id: 'aura-botanicals',
    title: 'Aura Botanicals',
    category: 'Shopify Stores',
    categoryKey: 'shopify',
    subtitle: 'Full-Scale Shopify Plus E-Commerce Experience',
    badge: 'Flagship Store Build',
    metric: '+46% Mobile Conversion',
    description: 'Engineered a bespoke Shopify 2.0 theme from scratch with custom Liquid sections, instant cart drawer upsells, and sub-second load times for a clean beauty brand.',
    role: 'Lead Shopify Architect & UI/UX',
    duration: '3 Weeks (AI-Accelerated)',
    tags: ['Shopify OS 2.0', 'Liquid Coding', 'Custom Schema', 'Tailored CSS', 'Vibe Coding'],
    highlights: [
      'Modular JSON templates enabling client marketing team to build landing pages in minutes',
      'Dynamic cross-sell cart drawer yielding 18% increase in Average Order Value (AOV)',
      'Lighthouse mobile performance score boosted from 42 to 96',
      'Custom swatch picker and sticky mobile Add-To-Cart bar'
    ],
    liquidSnippet: `{% comment %}
  Aura Botanicals: Dynamic Section Schema with Instant Colorway Swatches
{% endcomment %}
<div class="aura-product-grid" data-section-id="{{ section.id }}">
  {% for product in section.settings.featured_collection.products limit: 4 %}
    {% render 'aura-card-product', product: product, show_vendor: true %}
  {% endfor %}
</div>

{% schema %}
{
  "name": "Aura Dynamic Showcase",
  "settings": [
    { "type": "collection", "id": "featured_collection", "label": "Collection" },
    { "type": "color", "id": "accent_color", "label": "Accent Color", "default": "#0f4c52" }
  ],
  "presets": [{ "name": "Aura Dynamic Showcase" }]
}
{% endschema %}`,
    color: '#0f4c52',
    accentColor: '#46cfdc',
    gradient: 'linear-gradient(135deg, #071f22 0%, #0f4c52 50%, #17383c 100%)'
  },
  {
    id: 'luxewear-sections',
    title: 'LuxeWear Modular Sections',
    category: 'Custom Sections',
    categoryKey: 'sections',
    subtitle: 'Universal Drag-and-Drop Shopify Blocks Pack',
    badge: '12+ Custom Sections',
    metric: '100% No-App Speed',
    description: 'Engineered a high-performance suite of reusable custom sections for Shopify merchants, eliminating expensive third-party apps and drastically cutting store bloat.',
    role: 'Shopify Liquid Developer',
    duration: '10 Days',
    tags: ['Liquid', 'Custom Blocks', 'Schema Architecture', 'CSS Grid', 'Speed Optimized'],
    highlights: [
      'Interactive before/after image slider section with touch-drag support',
      'Shoppable video reel section with one-click direct checkout integration',
      'Tiered quantity discount breakdown table with real-time price updates',
      '100% responsive across mobile, tablet, and ultra-wide displays'
    ],
    liquidSnippet: `{% schema %}
{
  "name": "Shoppable Lookbook Reel",
  "tag": "section",
  "class": "section-luxewear-reel",
  "blocks": [
    {
      "type": "hotspot_item",
      "name": "Product Hotspot",
      "settings": [
        { "type": "product", "id": "product_ref", "label": "Select Product" },
        { "type": "range", "id": "pos_x", "min": 0, "max": 100, "unit": "%", "default": 50, "label": "X Position" },
        { "type": "range", "id": "pos_y", "min": 0, "max": 100, "unit": "%", "default": 50, "label": "Y Position" }
      ]
    }
  ],
  "presets": [{ "name": "Shoppable Lookbook Reel" }]
}
{% endschema %}`,
    color: '#1a3338',
    accentColor: '#ff6b35',
    gradient: 'linear-gradient(135deg, #122124 0%, #1b383e 50%, #2b1f1a 100%)'
  },
  {
    id: 'zenith-react-launch',
    title: 'Zenith Audio Launch',
    category: 'React Websites',
    categoryKey: 'react',
    subtitle: 'High-Impact React & Framer Motion Showcase',
    badge: 'Award Nominated UI',
    metric: '<0.6s First Contentful Paint',
    description: 'Built a cutting-edge, animation-heavy promotional landing page for an audiophile brand using React, Framer Motion, and micro-interactions.',
    role: 'Frontend React Developer & UI Designer',
    duration: '1.5 Weeks',
    tags: ['React 18', 'Framer Motion', 'Modern CSS', 'Audio Web API', 'Vibe Coding'],
    highlights: [
      'Smooth scroll-triggered storytelling with interactive 360 degree sound staging',
      'Interactive frequency soundwave visualizer powered by Web Audio API',
      'High conversion pre-order checkout flow integrated seamlessly with backend APIs',
      'Custom cursor and tactile magnetic interaction design'
    ],
    liquidSnippet: `// Interactive React Audio Component with Framer Motion
import { motion, useScroll, useTransform } from 'framer-motion';

export const FrequencyWaveform = ({ activeFreq }) => {
  return (
    <motion.div 
      className="waveform-bar"
      animate={{ scaleY: [1, 2.4, 1.2, 3.1, 1], opacity: [0.7, 1, 0.8] }}
      transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
      style={{ background: 'linear-gradient(180deg, #ff6b35, #0f4c52)' }}
    />
  );
};`,
    color: '#0a1a1d',
    accentColor: '#ff7844',
    gradient: 'linear-gradient(135deg, #0a171a 0%, #162f34 50%, #2e1e19 100%)'
  },
  {
    id: 'kalon-skincare',
    title: 'Kalon Skincare Studio',
    category: 'UI/UX & Figma',
    categoryKey: 'design',
    subtitle: 'Figma to Pixel-Perfect Shopify Theme',
    badge: 'Design System & Build',
    metric: '99.8% Visual Fidelity',
    description: 'Translated a multi-page Figma design system into a production-ready Shopify theme with custom type scales, editorial layouts, and smooth micro-animations.',
    role: 'UI/UX Designer & Theme Developer',
    duration: '2 Weeks',
    tags: ['Figma to Shopify', 'Design Systems', 'UI/UX', 'Responsive Design', 'Canva'],
    highlights: [
      'Clean typography hierarchy and editorial look inspired by luxury magazine spreads',
      'Custom skincare routine quiz recommending specific Shopify product bundles',
      'Engineered reusable custom color swatch components with fallback textures',
      'Zero layout shift (CLS: 0.01) ensuring smooth mobile browsing'
    ],
    liquidSnippet: `{% comment %}
  Kalon Routine Recommender - Liquid Dynamic Render
{% endcomment %}
<div class="kalon-quiz-wrapper" data-quiz-step="{{ step_index }}">
  <h3 class="font-display text-cream">{{ section.settings.quiz_title }}</h3>
  <div class="options-grid">
    {% for block in section.blocks %}
      <button class="kalon-pill-btn" data-skin-type="{{ block.settings.skin_type }}">
        {{ block.settings.option_label }}
      </button>
    {% endfor %}
  </div>
</div>`,
    color: '#0e2b2f',
    accentColor: '#efefec',
    gradient: 'linear-gradient(135deg, #091a1d 0%, #0f4c52 60%, #153c42 100%)'
  },
  {
    id: 'velox-performance',
    title: 'Velox Athletics',
    category: 'Shopify Stores',
    categoryKey: 'shopify',
    subtitle: 'High-Volume D2C Store Architecture',
    badge: 'Full Store Setup',
    metric: '2.4x Speed Improvement',
    description: 'Complete store setup, payment gateway configuration, catalog taxonomy restructure, and custom multi-variant drawer development for a high-growth sportswear brand.',
    role: 'Shopify Specialist & Liquid Coder',
    duration: '2.5 Weeks',
    tags: ['Store Setup', 'Shopify Admin', 'App Integration', 'Speed Audit', 'Liquid'],
    highlights: [
      'Comprehensive store migration with zero data loss or SEO ranking dips',
      'Integrated advanced bundle builder that reduced checkout abandonment by 23%',
      'Configured automated international currency and multi-market shipping rules',
      'Custom size guide modal with unit converter (cm / inches)'
    ],
    liquidSnippet: `{% comment %}
  Velox Multi-Variant Drawer with Live Inventory Count
{% endcomment %}
<div class="velox-inventory-pill {% if variant.inventory_quantity < 5 %}urgent{% endif %}">
  {% if variant.inventory_quantity > 0 %}
    <span class="dot pulse"></span> Only {{ variant.inventory_quantity }} left in stock!
  {% else %}
    Back in stock soon
  {% endif %}
</div>`,
    color: '#0f383e',
    accentColor: '#30c7d6',
    gradient: 'linear-gradient(135deg, #09191c 0%, #0f3d44 50%, #19525a 100%)'
  },
  {
    id: 'vibe-landing-pack',
    title: 'Nova SaaS & E-Com Hybrid',
    category: 'React Websites',
    categoryKey: 'react',
    subtitle: 'AI-Assisted High Velocity React Website',
    badge: 'Vibe Coded in 48 Hours',
    metric: '48hr Turnaround',
    description: 'A demonstration of cutting-edge AI vibe coding: developed, polished, and deployed an interactive e-commerce preview website in under 48 hours.',
    role: 'Full-Stack Vibe Coder',
    duration: '2 Days',
    tags: ['AI Vibe Coding', 'React', 'Tailwind/CSS', 'Fast Shipping', 'Figma'],
    highlights: [
      'Leveraged advanced AI prompting workflows to accelerate development 5x',
      'Built fully reactive filter engines and stateful shopping carts',
      'Implemented fluid drag interactions and smooth spring animations',
      'Clean, maintainable, and thoroughly modular codebase'
    ],
    liquidSnippet: `// State-driven Interactive Filter Engine
const filterProducts = (collection, activeFilters) => {
  return collection.filter(item => {
    const matchCategory = !activeFilters.category || item.category === activeFilters.category;
    const matchPrice = item.price <= activeFilters.maxPrice;
    return matchCategory && matchPrice;
  });
};`,
    color: '#13282c',
    accentColor: '#ff8a5c',
    gradient: 'linear-gradient(135deg, #091214 0%, #142a2e 50%, #2e241c 100%)'
  }
];
