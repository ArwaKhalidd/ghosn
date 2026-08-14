import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PhotoGallery from './components/PhotoGallery';
import Footer from './components/Footer';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('all');

  return (
    <div className="app-main" dir="rtl" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <Header activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      <main>
        <Hero activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
        <PhotoGallery activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
      </main>
      <Footer />
    </div>
  );
}
