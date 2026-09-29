import React, { useState } from 'react';
import {
  Sliders,
  Code2,
  Eye,
  Check,
  Copy,
  Sparkles,
  Smartphone,
  Monitor,
  ArrowRight,
  ArrowUpRight,
  Star,
  Play,
  RotateCcw,
  ShoppingBag,
  Flame,
  ShieldCheck,
  ExternalLink,
  Sparkle
} from 'lucide-react';

const ELANOR_LIVE_URL = 'https://elanor-i98vwytj.myshopify.com';
const ELANOR_PASSWORD = 'Vee';

const SECTIONS_DATA = [
  {
    id: 'gut-health-grid',
    name: 'Gut Health Grid',
    category: 'Product Showcase & Carousel',
    liquidFile: 'product-showcase-grid.liquid',
    defaultHeading: 'Whole body health starts in the gut.',
    defaultSubtitle: 'Formulations that provide fast-acting and sustained support using scientifically and clinically studied ingredients.',
    defaultCta: 'Shop Now',
    defaultBadge: 'Bestseller • DS-01',
  },
  {
    id: 'elanor-perfumes',
    name: 'Elanor Perfumes',
    category: 'Luxury Fragrance Editorial Hero',
    liquidFile: 'elanor-hero-banner.liquid',
    defaultHeading: 'Where Luxury Meets Everyday Elegance',
    defaultSubtitle: 'Handcrafted luxury fragrance collection with bespoke Liquid scent category selectors, glass buy-cards, and zero third-party app bloat.',
    defaultCta: 'Explore Scents',
    defaultBadge: 'PHLUR Cherry Stem • Rs. 3,999.00',
    liveUrl: ELANOR_LIVE_URL,
    password: ELANOR_PASSWORD,
  },
  {
    id: 'tiktok-viral-edit',
    name: 'TikTok Viral Edit',
    category: 'Hero Split Spotlight',
    liquidFile: 'hero-split-spotlight.liquid',
    defaultHeading: 'The TikTok Edit',
    defaultSubtitle: 'Curated from the trends, routines, and products everyone\'s obsessed with right now.',
    defaultCta: "SEE WHAT'S VIRAL",
    defaultBadge: 'FYP FAVORITES',
  },
];

/* ====================================================================
   BUILT SECTION 1: Product Showcase (Seed Gut Health Grid)
   ==================================================================== */
const GutHealthGridSection = ({ heading, subtitle, cta, showBadge, badgeText, isMobile }) => {
  const [addedCard, setAddedCard] = useState(null);

  const products = [
    {
      id: 'ds-01',
      badge: 'Bestseller',
      badgeClass: 'badge-mint',
      sku: 'DS-01',
      name: 'Daily Synbiotic',
      price: '$49.99',
      period: 'per month',
      jarColor: 'emerald',
      capsuleGlow: '#4ade80',
    },
    {
      id: 'dm-02',
      badge: 'New',
      badgeClass: 'badge-soft',
      sku: 'DM-02',
      name: 'Daily Multivitamin',
      price: '$39.99',
      period: 'per month',
      jarColor: 'olive',
      capsuleGlow: '#a3e635',
    },
    {
      id: 'am-02',
      badge: 'Featured',
      badgeClass: 'badge-gold',
      sku: 'AM-02',
      name: 'Energy + Focus',
      price: '$34.99',
      period: 'per month',
      jarColor: 'frosted-clear',
      capsuleGlow: '#fde047',
      isProminent: true,
    },
    {
      id: 'pm-02',
      badge: 'New',
      badgeClass: 'badge-soft',
      sku: 'PM-02',
      name: 'Sleep + Restore',
      price: '$34.99',
      period: 'per month',
      jarColor: 'night-frost',
      capsuleGlow: '#67e8f9',
    },
  ];

  const handleQuickAdd = (id) => {
    setAddedCard(id);
    setTimeout(() => setAddedCard(null), 1800);
  };

  return (
    <div className={`live-gut-health-section ${isMobile ? 'is-mobile-view' : ''}`}>
      {/* Section Header */}
      <div className="gh-header-row">
        <div className="gh-header-left">
          {showBadge && (
            <div className="gh-pill-badge">
              <span className="gh-pill-dot"></span>
              <span>{badgeText}</span>
            </div>
          )}
          <h2 className="gh-main-heading">{heading}</h2>
        </div>

        <div className="gh-header-right">
          <p className="gh-subtext">{subtitle}</p>
          <a href="#contact" className="gh-shop-all-link">
            <span>Shop All</span>
            <ArrowRight size={14} />
          </a>
        </div>
      </div>

      {/* Product Cards Row */}
      <div className="gh-cards-grid">
        {products.map((p) => (
          <div
            key={p.id}
            className={`gh-product-card ${p.isProminent ? 'card-prominent' : ''}`}
          >
            {/* Card Header */}
            <div className="gh-card-topbar">
              <span className={`gh-status-badge ${p.badgeClass}`}>{p.badge}</span>
              <span className="gh-sku-pill">{p.sku}</span>
            </div>

            {/* Product Name */}
            <h3 className="gh-card-title">{p.name}</h3>

            {/* CSS Rendered Authentic Glass Product Jar */}
            <div className="gh-jar-stage">
              <div className={`gh-rendered-jar jar-${p.jarColor}`}>
                <div className="jar-cap">
                  <div className="jar-cap-threads"></div>
                </div>
                <div className="jar-body">
                  <div className="jar-glass-glare"></div>
                  <div className="jar-brand-label">
                    <span className="brand-wordmark">Seed®</span>
                    <span className="brand-dot-center" style={{ boxShadow: `0 0 12px ${p.capsuleGlow}` }}></span>
                    <span className="brand-formula-code">{p.sku}</span>
                  </div>
                  <div className="jar-capsules-silhouette">
                    <div className="capsule-pip c1" style={{ background: p.capsuleGlow }}></div>
                    <div className="capsule-pip c2" style={{ background: p.capsuleGlow }}></div>
                    <div className="capsule-pip c3" style={{ background: p.capsuleGlow }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Action CTA & Price */}
            <div className="gh-card-footer">
              <button
                className={`gh-cta-btn ${p.isProminent ? 'btn-white-highlight' : ''}`}
                onClick={() => handleQuickAdd(p.id)}
              >
                {addedCard === p.id ? (
                  <>
                    <Check size={14} />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <span>{cta}</span>
                    {p.isProminent && <ArrowRight size={14} />}
                  </>
                )}
              </button>
              <div className="gh-card-price">
                Starting at <span className="price-bold">{p.price}</span> {p.period}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ====================================================================
   BUILT SECTION 2: Elanor Perfumes (Luxury Fragrance Editorial Hero)
   ==================================================================== */
const ElanorPerfumesSection = ({ heading, subtitle, cta, showBadge, badgeText, isMobile }) => {
  const [copiedPass, setCopiedPass] = useState(false);
  const [activeScent, setActiveScent] = useState('Cherry ↗');

  const scents = ['Jasmine ↗', 'Rose ↗', 'Vanilla ↗', 'Melon ↗', 'Amber ↗', 'Cherry ↗'];

  const handleCopyPass = () => {
    navigator.clipboard.writeText(ELANOR_PASSWORD);
    setCopiedPass(true);
    setTimeout(() => setCopiedPass(false), 2000);
  };

  return (
    <div className={`live-elanor-section ${isMobile ? 'is-mobile-view' : ''}`}>
      {/* Top Banner Alert for Client Live Store */}
      <div className="elanor-client-bar">
        <div className="elanor-client-info">
          <span className="elanor-live-dot"></span>
          <span className="elanor-client-label">Live Shopify Preview Storefront:</span>
          <strong>Elanor Perfumes</strong>
        </div>
        <div className="elanor-client-actions">
          <button className="elanor-pass-btn" onClick={handleCopyPass} title="Copy Store Password">
            {copiedPass ? <Check size={13} className="text-teal" /> : <Copy size={13} />}
            <span>Password: <strong>{ELANOR_PASSWORD}</strong></span>
          </button>
          <a
            href={ELANOR_LIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="elanor-open-btn"
          >
            <span>Open Live Store</span>
            <ExternalLink size={13} />
          </a>
        </div>
      </div>

      {/* Main Elanor Store Stage */}
      <div className="elanor-stage-card">
        {/* Scent Selectors Bar */}
        <div className="elanor-scents-bar">
          <span className="scents-label">Scent Profiles:</span>
          <div className="scents-pills-row">
            {scents.map((scent) => (
              <button
                key={scent}
                className={`elanor-scent-btn ${activeScent === scent ? 'active' : ''}`}
                onClick={() => setActiveScent(scent)}
              >
                {scent}
              </button>
            ))}
          </div>
        </div>

        {/* Real Live Store Visual Canvas */}
        <div className="elanor-hero-image-wrap">
          <img
            src="/sections/elanor-perfumes-hero.png"
            alt="Elanor Perfumes Live Storefront by Vaishnavi Banchode"
            className="elanor-live-img"
          />

          {/* Live Editable Overlay Bar */}
          <div className="elanor-overlay-info">
            <div className="elanor-overlay-text">
              {showBadge && (
                <span className="elanor-pill-badge">{badgeText}</span>
              )}
              <h2 className="elanor-overlay-heading">{heading}</h2>
              <p className="elanor-overlay-sub">{subtitle}</p>
            </div>

            <div className="elanor-overlay-cta">
              <a
                href={ELANOR_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="elanor-primary-cta"
              >
                <span>{cta}</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ====================================================================
   BUILT SECTION 3: Hero Split Spotlight (The TikTok Edit with Photographic Products)
   ==================================================================== */
const HeroSplitSection = ({ heading, subtitle, cta, showBadge, badgeText, isMobile }) => {
  const [activeHotspot, setActiveHotspot] = useState(null);

  return (
    <div className={`live-hero-split-section ${isMobile ? 'is-mobile-view' : ''}`}>
      {/* Left Column: Narrative & Conversion Engine */}
      <div className="hs-left-column">
        {showBadge && (
          <div className="hs-badge-pill">
            <Flame size={13} className="text-orange" />
            <span>{badgeText}</span>
          </div>
        )}

        <h2 className="hs-headline-title">{heading}</h2>

        <p className="hs-editorial-desc">{subtitle}</p>

        <div className="hs-cta-group">
          <button className="hs-primary-action-btn">
            <span>{cta}</span>
            <ArrowRight size={15} />
          </button>
        </div>

        {/* Social Proof Bar */}
        <div className="hs-social-proof-bar">
          <div className="hs-stars-row">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={15} fill="#f59e0b" stroke="#f59e0b" />
            ))}
          </div>
          <div className="hs-proof-text">
            <strong>4.9 / 5.0</strong> from 18,400+ viral orders on TikTok Shop
          </div>
        </div>
      </div>

      {/* Right Column: High-Resolution Photographic Cosmetic Product Stage */}
      <div className="hs-right-column">
        <div className="hs-photographic-stage">
          <img
            src="/sections/kitsch-tiktok-edit.jpg"
            alt="The TikTok Edit Cosmetic Products"
            className="hs-photographic-img"
          />

          {/* Interactive Hotspot 1: Air Dry Cream */}
          <div
            className="hs-photo-hotspot spot-cream"
            onMouseEnter={() => setActiveHotspot(1)}
            onMouseLeave={() => setActiveHotspot(null)}
          >
            <span className="hotspot-pulse"></span>
            <span className="hotspot-core"></span>
            {activeHotspot === 1 && (
              <div className="hotspot-card-tooltip">
                <span className="tooltip-cat">Styling Cream</span>
                <strong>Air Dry Cream</strong>
                <span>Castor oil formula for heatless, frizz-free air drying</span>
              </div>
            )}
          </div>

          {/* Interactive Hotspot 2: Frizz Shield Spray */}
          <div
            className="hs-photo-hotspot spot-spray"
            onMouseEnter={() => setActiveHotspot(2)}
            onMouseLeave={() => setActiveHotspot(null)}
          >
            <span className="hotspot-pulse"></span>
            <span className="hotspot-core"></span>
            {activeHotspot === 2 && (
              <div className="hotspot-card-tooltip">
                <span className="tooltip-cat">Active Barrier</span>
                <strong>Frizz Shield Spray</strong>
                <span>GLASSPLEX™ humidity-blocking polymer shield</span>
              </div>
            )}
          </div>

          {/* Interactive Hotspot 3: Warm Sugar Hair Perfume */}
          <div
            className="hs-photo-hotspot spot-perfume"
            onMouseEnter={() => setActiveHotspot(3)}
            onMouseLeave={() => setActiveHotspot(null)}
          >
            <span className="hotspot-pulse"></span>
            <span className="hotspot-core"></span>
            {activeHotspot === 3 && (
              <div className="hotspot-card-tooltip">
                <span className="tooltip-cat">Gourmand Fragrance</span>
                <strong>Warm Sugar Mist</strong>
                <span>Solar vanilla &amp; spun sugar with UV hair protection</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ====================================================================
   MAIN COMPONENT: ShopifyCustomizer
   ==================================================================== */
export const ShopifyCustomizer = () => {
  const [selectedSectionId, setSelectedSectionId] = useState('gut-health-grid');
  const currentSection = SECTIONS_DATA.find((s) => s.id === selectedSectionId) || SECTIONS_DATA[0];

  // Minimal User Controls State
  const [customHeading, setCustomHeading] = useState('');
  const [customSubtitle, setCustomSubtitle] = useState('');
  const [customCta, setCustomCta] = useState('');
  const [customBadge, setCustomBadge] = useState('');
  const [showBadge, setShowBadge] = useState(true);
  const [viewMode, setViewMode] = useState('desktop'); // 'desktop' | 'mobile'

  // View state: 'preview' | 'code'
  const [activeTab, setActiveTab] = useState('preview');
  const [copied, setCopied] = useState(false);
  const [copiedStorePass, setCopiedStorePass] = useState(false);

  // Active values based on user inputs or defaults
  const activeHeading = customHeading.trim() || currentSection.defaultHeading;
  const activeSubtitle = customSubtitle.trim() || currentSection.defaultSubtitle;
  const activeCta = customCta.trim() || currentSection.defaultCta;
  const activeBadge = customBadge.trim() || currentSection.defaultBadge;

  // Handle switching sections
  const handleSectionSwitch = (sectionId) => {
    setSelectedSectionId(sectionId);
    setCustomHeading('');
    setCustomSubtitle('');
    setCustomCta('');
    setCustomBadge('');
  };

  // Reset to default settings
  const handleResetDefaults = () => {
    setCustomHeading('');
    setCustomSubtitle('');
    setCustomCta('');
    setCustomBadge('');
    setShowBadge(true);
  };

  const copyStorePass = () => {
    navigator.clipboard.writeText(ELANOR_PASSWORD);
    setCopiedStorePass(true);
    setTimeout(() => setCopiedStorePass(false), 2000);
  };

  // Generate production-grade Shopify OS 2.0 Liquid code
  const getGeneratedLiquidCode = () => {
    if (currentSection.id === 'gut-health-grid') {
      return `{% comment %}
  ==============================================================
  Shopify OS 2.0 Section engineered by Vaishnavi Banchode
  Section: ${currentSection.name} (${currentSection.liquidFile})
  Architecture: Modular collection carousel with zero third-party app bloat
  ==============================================================
{% endcomment %}

{{ '${currentSection.id}.css' | asset_url | stylesheet_tag }}

<section
  id="shopify-section-{{ section.id }}"
  class="seed-gut-health-wrap"
  data-section-id="{{ section.id }}"
  data-section-type="collection-carousel"
>
  <div class="page-width">
    <div class="gh-header-row">
      <div class="gh-header-left">
        {% if section.settings.show_badge and section.settings.badge_label != blank %}
          <div class="gh-pill-badge">
            <span class="gh-pill-dot"></span>
            <span>{{ section.settings.badge_label | escape }}</span>
          </div>
        {% endif %}
        <h2 class="gh-main-heading">{{ section.settings.heading | escape }}</h2>
      </div>

      <div class="gh-header-right">
        {% if section.settings.subtitle != blank %}
          <p class="gh-subtext">{{ section.settings.subtitle | escape }}</p>
        {% endif %}
        {% if section.settings.shop_all_url != blank %}
          <a href="{{ section.settings.shop_all_url }}" class="gh-shop-all-link">
            <span>{{ section.settings.shop_all_label | default: 'Shop All' }} &rarr;</span>
          </a>
        {% endif %}
      </div>
    </div>

    <div class="gh-cards-grid">
      {% for block in section.blocks %}
        {% case block.type %}
          {% when 'product_card' %}
            <div class="gh-product-card {% if block.settings.is_featured %}card-prominent{% endif %}" {{ block.shopify_attributes }}>
              <div class="gh-card-topbar">
                <span class="gh-status-badge badge-{{ block.settings.badge_style }}">
                  {{ block.settings.badge_text }}
                </span>
                <span class="gh-sku-pill">{{ block.settings.sku_code }}</span>
              </div>

              <h3 class="gh-card-title">{{ block.settings.title }}</h3>

              <div class="gh-jar-stage">
                {% if block.settings.product_image != blank %}
                  {{ block.settings.product_image | image_url: width: 400 | image_tag: loading: 'lazy', class: 'gh-jar-img' }}
                {% else %}
                  <div class="gh-rendered-jar jar-{{ block.settings.jar_style }}"></div>
                {% endif %}
              </div>

              <div class="gh-card-footer">
                <form method="post" action="/cart/add" class="gh-add-form">
                  <input type="hidden" name="id" value="{{ block.settings.product.selected_or_first_available_variant.id }}">
                  <button type="submit" class="gh-cta-btn {% if block.settings.is_featured %}btn-white-highlight{% endif %}">
                    {{ section.settings.button_label | escape }}
                  </button>
                </form>
                <div class="gh-card-price">
                  Starting at <span class="price-bold">{{ block.settings.price }}</span> / month
                </div>
              </div>
            </div>
        {% endcase %}
      {% endfor %}
    </div>
  </div>
</section>

{% schema %}
{
  "name": "${currentSection.name}",
  "tag": "section",
  "class": "section-seed-gut-health",
  "settings": [
    {
      "type": "text",
      "id": "heading",
      "label": "Main Headline",
      "default": "${activeHeading}"
    },
    {
      "type": "textarea",
      "id": "subtitle",
      "label": "Section Subtitle",
      "default": "${activeSubtitle}"
    },
    {
      "type": "text",
      "id": "button_label",
      "label": "Button Label",
      "default": "${activeCta}"
    },
    {
      "type": "checkbox",
      "id": "show_badge",
      "label": "Display Promotional Pill",
      "default": ${showBadge}
    },
    {
      "type": "text",
      "id": "badge_label",
      "label": "Badge Text",
      "default": "${activeBadge}"
    }
  ],
  "presets": [
    {
      "name": "VB: ${currentSection.name}",
      "category": "E-Commerce Custom Sections"
    }
  ]
}
{% endschema %}`;
    }

    if (currentSection.id === 'elanor-perfumes') {
      return `{% comment %}
  ==============================================================
  Elanor Perfumes OS 2.0 Theme Section
  Engineered by Vaishnavi Banchode
  Live Store: ${ELANOR_LIVE_URL} (pass: ${ELANOR_PASSWORD})
  ==============================================================
{% endcomment %}

{{ '${currentSection.liquidFile}.css' | asset_url | stylesheet_tag }}

<section
  id="shopify-section-{{ section.id }}"
  class="elanor-editorial-hero"
  data-section-id="{{ section.id }}"
  data-section-type="elanor-hero"
>
  <div class="elanor-scents-nav">
    {% for block in section.blocks %}
      <a href="{{ block.settings.collection_url }}" class="scent-pill-btn">
        <span>{{ block.settings.scent_title }}</span> &nearr;
      </a>
    {% endfor %}
  </div>

  <div class="elanor-hero-stage">
    {% if section.settings.show_badge and section.settings.badge_label != blank %}
      <span class="elanor-pill-badge">{{ section.settings.badge_label | escape }}</span>
    {% endif %}

    <h1 class="elanor-display-title">{{ section.settings.heading | escape }}</h1>
    <p class="elanor-sub-desc">{{ section.settings.subtitle | escape }}</p>

    <a href="{{ section.settings.button_link | default: routes.all_products_collection_url }}" class="elanor-cta-btn">
      <span>{{ section.settings.button_label | escape }}</span> &nearr;
    </a>
  </div>
</section>

{% schema %}
{
  "name": "Elanor Luxury Hero",
  "tag": "section",
  "class": "section-elanor-hero",
  "settings": [
    {
      "type": "text",
      "id": "heading",
      "label": "Banner Headline",
      "default": "${activeHeading}"
    },
    {
      "type": "textarea",
      "id": "subtitle",
      "label": "Narrative Subtitle",
      "default": "${activeSubtitle}"
    },
    {
      "type": "text",
      "id": "button_label",
      "label": "Primary Button Label",
      "default": "${activeCta}"
    },
    {
      "type": "checkbox",
      "id": "show_badge",
      "label": "Display Highlight Badge",
      "default": ${showBadge}
    },
    {
      "type": "text",
      "id": "badge_label",
      "label": "Badge Text",
      "default": "${activeBadge}"
    }
  ],
  "blocks": [
    {
      "type": "scent_pill",
      "name": "Scent Category",
      "settings": [
        { "type": "text", "id": "scent_title", "label": "Scent Name", "default": "Cherry" },
        { "type": "url", "id": "collection_url", "label": "Collection Link" }
      ]
    }
  ],
  "presets": [
    {
      "name": "VB: Elanor Luxury Hero",
      "category": "E-Commerce Custom Sections"
    }
  ]
}
{% endschema %}`;
    }

    return `{% comment %}
  ==============================================================
  Shopify OS 2.0 Section engineered by Vaishnavi Banchode
  Section: ${currentSection.name} (${currentSection.liquidFile})
  Architecture: High-converting split social proof spotlight
  ==============================================================
{% endcomment %}

{{ '${currentSection.id}.css' | asset_url | stylesheet_tag }}

<section
  id="shopify-section-{{ section.id }}"
  class="hero-split-spotlight"
  data-section-id="{{ section.id }}"
  data-section-type="hero-split"
>
  <div class="page-width">
    <div class="live-hero-split-section">
      <div class="hs-left-column">
        {% if section.settings.show_badge and section.settings.badge_label != blank %}
          <div class="hs-badge-pill">
            <span>{{ section.settings.badge_label | escape }}</span>
          </div>
        {% endif %}

        <h2 class="hs-headline-title">{{ section.settings.heading | escape }}</h2>
        <p class="hs-editorial-desc">{{ section.settings.subtitle | escape }}</p>

        <div class="hs-cta-group">
          <a href="{{ section.settings.button_link | default: routes.all_products_collection_url }}" class="hs-primary-action-btn">
            <span>{{ section.settings.button_label | escape }}</span> &rarr;
          </a>
        </div>

        <div class="hs-social-proof-bar">
          <div class="hs-stars-row">★★★★★</div>
          <div class="hs-proof-text">{{ section.settings.proof_label | default: '4.9/5.0 from 18,400+ viral orders' }}</div>
        </div>
      </div>

      <div class="hs-right-column">
        <div class="hs-photographic-stage">
          {% comment %} Photographic cosmetic product showcase with OS 2.0 blocks {% endcomment %}
          {% for block in section.blocks %}
            {% render 'spotlight-product-block', block: block %}
          {% endfor %}
        </div>
      </div>
    </div>
  </div>
</section>

{% schema %}
{
  "name": "${currentSection.name}",
  "tag": "section",
  "class": "section-hero-split-spotlight",
  "settings": [
    {
      "type": "text",
      "id": "heading",
      "label": "Editorial Headline",
      "default": "${activeHeading}"
    },
    {
      "type": "textarea",
      "id": "subtitle",
      "label": "Description Copy",
      "default": "${activeSubtitle}"
    },
    {
      "type": "text",
      "id": "button_label",
      "label": "CTA Button Label",
      "default": "${activeCta}"
    },
    {
      "type": "checkbox",
      "id": "show_badge",
      "label": "Show FYP Badge",
      "default": ${showBadge}
    },
    {
      "type": "text",
      "id": "badge_label",
      "label": "Badge Text",
      "default": "${activeBadge}"
    }
  ],
  "presets": [
    {
      "name": "VB: ${currentSection.name}",
      "category": "E-Commerce Custom Sections"
    }
  ]
}
{% endschema %}`;
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(getGeneratedLiquidCode());
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="section-customizer" className="customizer-section" aria-label="Interactive Section Builder">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">Interactive Experience</span>
          <h2 className="section-title">
            Live Shopify Theme <br />
            <span className="text-gradient-teal">Section Customizer</span>
          </h2>
          <p className="section-subtitle">
            Experience how I engineer bespoke, drag-and-drop Shopify Online Store 2.0 sections with pure code.
            Select a custom section from the controls panel to test live heading &amp; button edits, toggle mobile viewport, and inspect production Liquid schemas.
          </p>
        </div>

        {/* Global Live Client Store Notification Bar */}
        <div className="customizer-client-store-banner glass-card">
          <div className="banner-left-info">
            <span className="pulse-dot-green"></span>
            <span className="banner-title-text">Featured Live Storefront Build:</span>
            <strong className="banner-brand-highlight">Elanor Perfumes</strong>
            <span className="banner-url-tag">elanor-i98vwytj.myshopify.com</span>
          </div>

          <div className="banner-right-actions">
            <button
              className="btn-banner-copy-pass"
              onClick={copyStorePass}
              title="Click to copy store password"
            >
              {copiedStorePass ? <Check size={14} className="text-teal" /> : <Copy size={14} />}
              <span>Password: <strong>{ELANOR_PASSWORD}</strong></span>
            </button>

            <a
              href={ELANOR_LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-banner-open-store"
            >
              <span>Open Live Store</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {/* Customizer Workbench */}
        <div className="workbench-card glass-card">
          {/* Topbar */}
          <div className="workbench-header">
            <div className="workbench-title-group">
              <div className="status-indicator">
                <span className="dot pulse"></span>
                <span>Live OS 2.0 Theme Editor</span>
              </div>
              <span className="badge-pill badge-teal">{currentSection.category}</span>
            </div>

            {/* Preview / Code Tab Switcher */}
            <div className="workbench-tab-switcher">
              <button
                className={`tab-btn ${activeTab === 'preview' ? 'active' : ''}`}
                onClick={() => setActiveTab('preview')}
              >
                <Eye size={15} />
                <span>Live Preview</span>
              </button>
              <button
                className={`tab-btn ${activeTab === 'code' ? 'active' : ''}`}
                onClick={() => setActiveTab('code')}
              >
                <Code2 size={15} />
                <span>Liquid Schema</span>
              </button>
            </div>
          </div>

          <div className="workbench-body">
            {/* Minimal Left Controls Side Panel */}
            <aside className="workbench-controls-panel minimal-controls-panel">
              <div className="controls-panel-title">
                <Sliders size={16} className="text-teal" />
                <span>Section Settings</span>
              </div>

              {/* Control 1: Section Switcher */}
              <div className="control-group">
                <label className="control-label">Choose Section</label>
                <div className="minimal-section-pills">
                  {SECTIONS_DATA.map((sec) => (
                    <button
                      key={sec.id}
                      className={`minimal-sec-btn ${sec.id === selectedSectionId ? 'active' : ''}`}
                      onClick={() => handleSectionSwitch(sec.id)}
                    >
                      <span className="sec-btn-name">{sec.name}</span>
                      <span className="sec-btn-type">{sec.category}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Control 2: Section Heading */}
              <div className="control-group">
                <label className="control-label">Section Heading</label>
                <input
                  type="text"
                  className="control-text-input"
                  value={customHeading}
                  onChange={(e) => setCustomHeading(e.target.value)}
                  placeholder={currentSection.defaultHeading}
                />
              </div>

              {/* Control 3: Section Subtitle / Narrative */}
              <div className="control-group">
                <label className="control-label">Subtitle / Narrative</label>
                <textarea
                  rows={2}
                  className="control-text-input control-textarea"
                  value={customSubtitle}
                  onChange={(e) => setCustomSubtitle(e.target.value)}
                  placeholder={currentSection.defaultSubtitle}
                />
              </div>

              {/* Control 4: Button Label */}
              <div className="control-group">
                <label className="control-label">Button Label</label>
                <input
                  type="text"
                  className="control-text-input"
                  value={customCta}
                  onChange={(e) => setCustomCta(e.target.value)}
                  placeholder={currentSection.defaultCta}
                />
              </div>

              {/* Control 5: Viewport Switcher */}
              <div className="control-group">
                <label className="control-label">Viewport Preview</label>
                <div className="viewport-pills-row">
                  <button
                    className={`viewport-pill ${viewMode === 'desktop' ? 'active' : ''}`}
                    onClick={() => setViewMode('desktop')}
                  >
                    <Monitor size={14} />
                    <span>Desktop</span>
                  </button>
                  <button
                    className={`viewport-pill ${viewMode === 'mobile' ? 'active' : ''}`}
                    onClick={() => setViewMode('mobile')}
                  >
                    <Smartphone size={14} />
                    <span>Mobile (390px)</span>
                  </button>
                </div>
              </div>

              {/* Control 6: Show Badge Toggle & Text */}
              <div className="control-group">
                <div className="toggle-row" onClick={() => setShowBadge(!showBadge)}>
                  <span className="control-label mb-0">Show Highlight Badge</span>
                  <div className={`switch-track ${showBadge ? 'checked' : ''}`}>
                    <div className="switch-handle"></div>
                  </div>
                </div>
                {showBadge && (
                  <input
                    type="text"
                    className="control-text-input mt-2"
                    value={customBadge}
                    onChange={(e) => setCustomBadge(e.target.value)}
                    placeholder={currentSection.defaultBadge}
                  />
                )}
              </div>

              {/* Reset to Defaults */}
              <button className="btn-reset-defaults" onClick={handleResetDefaults}>
                <RotateCcw size={13} />
                <span>Reset Section Defaults</span>
              </button>
            </aside>

            {/* Right Display Area: Live Section Render OR Liquid Code */}
            <main className="workbench-stage">
              {activeTab === 'preview' ? (
                <div className={`section-preview-frame ${viewMode === 'mobile' ? 'frame-mobile' : 'frame-desktop'}`}>
                  {/* Browser Bar */}
                  <div className="preview-topbar">
                    <div className="browser-dots">
                      <span></span><span></span><span></span>
                    </div>
                    <span className="preview-url">
                      store.myshopify.com/sections/{currentSection.liquidFile}
                    </span>
                    <div className="preview-mode-tag">
                      {viewMode === 'mobile' ? 'Mobile 390px' : 'Desktop Responsive'}
                    </div>
                  </div>

                  {/* Section Visual Render Area */}
                  <div className="section-visual-container">
                    {/* Live Dynamic Parameter Indicator Bar */}
                    <div className="section-live-param-bar">
                      <div className="param-item">
                        <span className="param-key">Heading:</span>
                        <span className="param-val">"{activeHeading}"</span>
                      </div>
                      <div className="param-item">
                        <span className="param-key">CTA:</span>
                        <span className="param-val">"{activeCta}"</span>
                      </div>
                      {showBadge && (
                        <div className="param-item badge-item">
                          <span className="badge-pill badge-teal">{activeBadge}</span>
                        </div>
                      )}
                    </div>

                    {/* LIVE CODED SECTIONS - REAL REACT/CSS MARKUP */}
                    <div className="section-live-canvas">
                      {currentSection.id === 'gut-health-grid' && (
                        <GutHealthGridSection
                          heading={activeHeading}
                          subtitle={activeSubtitle}
                          cta={activeCta}
                          showBadge={showBadge}
                          badgeText={activeBadge}
                          isMobile={viewMode === 'mobile'}
                        />
                      )}

                      {currentSection.id === 'elanor-perfumes' && (
                        <ElanorPerfumesSection
                          heading={activeHeading}
                          subtitle={activeSubtitle}
                          cta={activeCta}
                          showBadge={showBadge}
                          badgeText={activeBadge}
                          isMobile={viewMode === 'mobile'}
                        />
                      )}

                      {currentSection.id === 'tiktok-viral-edit' && (
                        <HeroSplitSection
                          heading={activeHeading}
                          subtitle={activeSubtitle}
                          cta={activeCta}
                          showBadge={showBadge}
                          badgeText={activeBadge}
                          isMobile={viewMode === 'mobile'}
                        />
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                /* Liquid Schema Tab */
                <div className="liquid-code-box">
                  <div className="code-box-header">
                    <div className="code-box-title">
                      <Code2 size={16} className="text-teal" />
                      <span>{currentSection.liquidFile}</span>
                    </div>
                    <button className="copy-code-btn" onClick={handleCopyCode}>
                      {copied ? (
                        <>
                          <Check size={14} className="text-teal" />
                          <span>Copied Schema!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} />
                          <span>Copy Liquid Code</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="code-pre">
                    <code>{getGeneratedLiquidCode()}</code>
                  </pre>
                </div>
              )}
            </main>
          </div>
        </div>
      </div>
    </section>
  );
};
