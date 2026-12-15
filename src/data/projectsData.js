export const projectsData = [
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
    id: 'bloom-gardening',
    title: 'Bloom Gardening',
    category: 'Shopify Stores',
    categoryKey: 'shopify',
    subtitle: 'Editorial Botanical & Indoor Plant Storefront',
    badge: 'Live Client Storefront',
    metric: 'OS 2.0 • Lookbook Hotspots',
    liveUrl: 'https://bloomgardaning.myshopify.com/',
    password: 'Vee',
    description: 'Bespoke botanical Shopify Online Store 2.0 storefront crafted in deep forest green, warm cream, and Instrument Serif typography—featuring synced shop-the-look hotspot pins, tabbed plant collections, custom care cheat sheets, and a dual-handle price filter.',
    role: 'Lead Shopify Theme Developer',
    duration: '1 Week (AI-Accelerated)',
    tags: ['Shopify OS 2.0', 'Liquid Coding', 'Lookbook Hotspots', 'Custom PDP', 'Collection Filters'],
    highlights: [
      'Interactive "Perfectly Paired Plant Sets" lookbook with clickable hotspot pins synced to a vertical product & pot-swatch slider',
      'Tabbed Trending House Plants grid (Indoor, New, Light Needs) with hover image swaps and custom radio swatches',
      'Conversion-focused PDP with Care Cheat Sheet, copyable SALE30% countdown timer, stock alerts, and store pickup modal',
      'Live client storefront: https://bloomgardaning.myshopify.com/ (password: Vee)'
    ],
    liquidSnippet: `{% comment %}
  ==============================================================
  Bloom Gardening: Lookbook Hotspot Synced to Product Slider
  Architected in Shopify Online Store 2.0 Liquid
  ==============================================================
{% endcomment %}
<section class="bloom-lookbook-section" data-section-id="{{ section.id }}">
  <div class="bloom-lookbook-stage">
    {% for block in section.blocks %}
      <button
        type="button"
        class="bloom-hotspot-pin"
        data-slide-target="{{ forloop.index0 }}"
        style="left: {{ block.settings.pos_x }}%; top: {{ block.settings.pos_y }}%;"
      >
        <span class="pin-pulse"></span>
      </button>
    {% endfor %}
  </div>
</section>`,
    color: '#234332',
    accentColor: '#df7143',
    gradient: 'linear-gradient(135deg, #13261c 0%, #234332 55%, #386d50 100%)'
  },
  {
    id: 'nova-studio-bags',
    title: 'Nova Studio — Luxe Bag',
    category: 'Shopify Stores',
    categoryKey: 'shopify',
    subtitle: 'Quiet-Luxury Handbags & Leather Accessories Storefront',
    badge: 'Live Shopify Preview',
    metric: 'OS 2.0 • Curtain Footer UI',
    liveUrl: 'https://0bri5infftoqmhm5-73135128739.shopifypreview.com',
    password: 'Vee',
    description: 'Warm quiet-luxury Shopify Online Store 2.0 storefront for women’s handbags and leather accessories—featuring a curtain-reveal footer, scroll-triggered word manifesto with SVG underline, video occasion cards, and a 3D overlapping testimonial carousel.',
    role: 'Lead Shopify Theme Developer',
    duration: '1 Week (AI-Accelerated)',
    tags: ['Shopify OS 2.0', 'Liquid Coding', 'Curtain Footer', '3D Carousel', 'Glassmorphism'],
    highlights: [
      'Curtain-reveal fixed footer unveiling seamlessly beneath a rounded #MainContent container',
      'Scroll-triggered word-by-word brand manifesto paired with a custom hand-drawn SVG squiggle underline',
      'Shop by Occasion video portrait cards, 3D overlapping client review slider, and glassmorphic craftsmanship grid',
      'Live preview store: https://0bri5infftoqmhm5-73135128739.shopifypreview.com (password: Vee)'
    ],
    liquidSnippet: `{% comment %}
  ==============================================================
  Nova Studio (Luxe Bag): Curtain-Reveal Footer & Occasion Grid
  Architected in Shopify Online Store 2.0 Liquid
  ==============================================================
{% endcomment %}
<section class="nova-occasion-section" data-section-id="{{ section.id }}">
  <div class="occasion-grid">
    {% for block in section.blocks %}
      <article class="occasion-card">
        {{ block.settings.occasion_video | video_tag: autoplay: true, loop: true, muted: true }}
        <div class="occasion-overlay">
          <h3 class="font-playfair">{{ block.settings.occasion_title }}</h3>
          <a href="{{ block.settings.collection_url }}" class="btn-pill-outline">
            Shop Now &rarr;
          </a>
        </div>
      </article>
    {% endfor %}
  </div>
</section>`,
    color: '#2b1b16',
    accentColor: '#c5a46d',
    gradient: 'linear-gradient(135deg, #1b110d 0%, #2b1b16 55%, #5c3d2e 100%)'
  },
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
  }
];
