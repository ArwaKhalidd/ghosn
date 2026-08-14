import React from 'react';

export default function Header({ activeCategory, setActiveCategory }) {
  const categories = [
    { id: 'all', label: 'الكل' },
    { id: 'bouquets', label: '💐 بوكيهات' },
    { id: 'shabka_trays', label: '✨ صواني شبكة وخطوبة' },
    { id: 'katb_ktab', label: '📖 كتب كتاب' },
    { id: 'gift_boxes', label: '🎁 بوكسات هدايا' }
  ];

  return (
    <header className="header-nav" style={{ padding: '0.8rem 0' }}>
      <div className="container nav-container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <a href="#" className="logo-brand" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
          <img 
            src="/logo.jpeg" 
            alt="شعار غصن" 
            style={{ 
              width: '44px', 
              height: '44px', 
              borderRadius: '50%', 
              objectFit: 'cover', 
              border: '2px solid var(--primary-pink)', 
              boxShadow: '0 4px 15px rgba(244, 114, 182, 0.4)' 
            }} 
          />
          <span style={{ fontSize: '1.6rem', fontWeight: '900', color: '#3b1220', letterSpacing: '1px' }}>
            غصن <span className="gradient-text-pink">GHOSN</span>
          </span>
        </a>

        {/* Dynamic Category Navigation Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`btn ${activeCategory === cat.id ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveCategory(cat.id)}
              style={{ padding: '0.5rem 1.1rem', fontSize: '0.9rem', borderRadius: '99px' }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
