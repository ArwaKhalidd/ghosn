import React from 'react';

export default function Footer() {
  return (
    <footer style={{
      background: '#fce7f3',
      borderTop: '1px solid var(--border-pink)',
      padding: '3rem 0',
      color: 'var(--text-body)',
      textAlign: 'center'
    }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', marginBottom: '0.8rem' }}>
          <img 
            src="/logo.jpeg" 
            alt="شعار غصن" 
            style={{ 
              width: '38px', 
              height: '38px', 
              borderRadius: '50%', 
              objectFit: 'cover', 
              border: '2px solid var(--primary-pink)', 
              boxShadow: '0 4px 12px rgba(244, 114, 182, 0.3)' 
            }} 
          />
          <span style={{ fontSize: '1.4rem', fontWeight: '900', color: '#3b1220' }}>
            غصن | GHOSN
          </span>
        </div>

        <p style={{ fontSize: '0.95rem', color: 'var(--text-body)', marginBottom: '1.5rem', fontWeight: '500' }}>
          أجمل بوكيهات الورد وتنسيقات الشبكة للمناسبات والأفراح
        </p>

        <div style={{
          borderTop: '1px solid rgba(244, 114, 182, 0.3)',
          paddingTop: '1.5rem',
          display: 'flex',
          justify: 'center',
          alignItems: 'center',
          gap: '0.4rem',
          fontSize: '0.88rem',
          fontWeight: '600'
        }}>
          جميع الحقوق محفوظة © 2026 معرض غصن
        </div>
      </div>
    </footer>
  );
}
