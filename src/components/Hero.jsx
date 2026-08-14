import React from 'react';
import { Sparkles, Flower2, Heart, Gift, BookOpen, Layers } from 'lucide-react';

export default function Hero({ activeCategory, setActiveCategory }) {
  const categories = [
    { id: 'all', label: 'الكل (9)', icon: Layers },
    { id: 'bouquets', label: '💐 بوكيهات (5)', icon: Flower2 },
    { id: 'shabka_trays', label: '✨ صواني شبكة وخطوبة (1)', icon: Heart },
    { id: 'katb_ktab', label: '📖 كتب كتاب (3)', icon: BookOpen },
    { id: 'gift_boxes', label: '🎁 بوكسات هدايا (0)', icon: Gift }
  ];

  return (
    <section id="hero" style={{ padding: '5.5rem 0 2rem 0', textAlign: 'center' }}>
      <div className="container">
        {/* Brand Logo Avatar Showcase */}
        <div style={{ marginBottom: '1.2rem' }}>
          <img 
            src="/logo.jpeg" 
            alt="شعار معرض غصن" 
            style={{ 
              width: '90px', 
              height: '90px', 
              borderRadius: '50%', 
              objectFit: 'cover', 
              border: '3px solid #f472b6', 
              boxShadow: '0 10px 30px rgba(244, 114, 182, 0.4)',
              padding: '2px',
              background: '#ffffff'
            }} 
          />
        </div>

        <div className="hero-badge" style={{ margin: '0 auto 1.2rem auto', display: 'inline-flex' }}>
          <Sparkles size={16} style={{ color: '#be185d' }} />
          <span>أرقى تشكيلة بوكيهات ورد وتنسيقات شبكة وكتب كتاب</span>
        </div>

        <h1 className="hero-headline" style={{ fontSize: '3.2rem', fontWeight: '900', marginBottom: '1rem', lineHeight: '1.2' }}>
          معرض <span className="gradient-text">غـصــن | GHOSN</span>
        </h1>

        <p className="hero-description" style={{ maxWidth: '650px', margin: '0 auto 2.2rem auto', fontSize: '1.15rem', color: 'var(--text-body)', fontWeight: '500' }}>
          تصفح الأقسام والتنسيقات الفاخرة المصممة خصيصاً لمناسباتكم وأفراحكم بكل حب وأناقة.
        </p>

        {/* Category Quick Selectors */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.8rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
          {categories.map((cat) => (
            <button 
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)} 
              className={`btn ${activeCategory === cat.id ? 'btn-primary' : 'btn-secondary'} btn-lg`}
              style={{ borderRadius: '99px', fontSize: '0.95rem', padding: '0.7rem 1.4rem' }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
