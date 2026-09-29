import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, ShoppingBag, Sparkles } from 'lucide-react';

export const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      quote: "Vaishnavi built 4 custom Shopify sections for our holiday campaign in under a week. They integrated seamlessly into our Dawn theme without slowing down our site. Our mobile conversion rate jumped by 32% within the first 10 days.",
      author: "E-Commerce Founder",
      role: "Luxury Beauty Brand",
      highlight: "+32% Mobile Conversion",
      rating: 5
    },
    {
      id: 2,
      quote: "Working with Vaishnavi on our custom product configurator was a breeze. Her AI-assisted workflow meant we were looking at interactive prototypes in 48 hours instead of the 3 weeks other developers quoted us. Truly exceptional work!",
      author: "Creative Director",
      role: "D2C Lifestyle Agency",
      highlight: "Shipped in 48 Hours",
      rating: 5
    },
    {
      id: 3,
      quote: "Her understanding of Shopify OS 2.0 schemas is second to none. She completely cleaned up our bloated Liquid codebase and rebuilt our key landing pages in React. Our store now loads in under a second.",
      author: "Head of Growth",
      role: "Global Fitness Apparel",
      highlight: "< 1s Load Time",
      rating: 5
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <section className="testimonials-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-label">Client Feedback &amp; Trust</span>
          <h2 className="section-title">
            Proven Results For <br />
            <span className="text-gradient-teal">Modern E-Commerce Brands</span>
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="testimonial-card glass-card">
          <div className="testimonial-quote-icon">
            <Quote size={48} className="text-teal" />
          </div>

          <div className="testimonial-rating-row">
            {[...Array(current.rating)].map((_, i) => (
              <Star key={i} size={18} fill="#ff6b35" stroke="#ff6b35" />
            ))}
            <span className="badge-pill badge-teal ml-3">{current.highlight}</span>
          </div>

          <p className="testimonial-quote-text">
            "{current.quote}"
          </p>

          <div className="testimonial-author-row">
            <div className="author-info">
              <h4 className="author-name">{current.author}</h4>
              <p className="author-role">{current.role}</p>
            </div>

            {/* Slider Controls */}
            <div className="slider-controls">
              <button
                className="slider-btn"
                onClick={prevSlide}
                aria-label="Previous Testimonial"
              >
                <ChevronLeft size={20} />
              </button>
              <span className="slider-counter">
                {currentIndex + 1} / {testimonials.length}
              </span>
              <button
                className="slider-btn"
                onClick={nextSlide}
                aria-label="Next Testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
