import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandTicker } from './components/BrandTicker';
import { AboutBento } from './components/AboutBento';
import { ShopifyCustomizer } from './components/ShopifyCustomizer';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { VibeCodingLab } from './components/VibeCodingLab';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { InteractiveCursor } from './components/InteractiveCursor';

function App() {
  return (
    <div className="portfolio-app">
      <InteractiveCursor />
      <Navbar />
      <main>
        <Hero />
        <BrandTicker />
        <AboutBento />
        <ShopifyCustomizer />
        <Projects />
        <Services />
        <VibeCodingLab />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
