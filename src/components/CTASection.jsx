import React from 'react';
import { ArrowRight, Flame, Users, Sparkles, ShieldCheck } from 'lucide-react';

export default function CTASection({ onOpenRegisterModal }) {
  return (
    <section id="cta" style={{ position: 'relative', padding: '6rem 0' }}>
      <div className="container">
        <div style={{
          background: 'linear-gradient(135deg, rgba(38, 14, 60, 0.95), rgba(18, 7, 36, 0.95))',
          border: '2px solid var(--border-pink)',
          borderRadius: '24px',
          padding: '4rem 2rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-glow-pink)'
        }}>
          {/* Background Glow Ring */}
          <div style={{
            position: 'absolute',
            top: '-50%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(236, 72, 153, 0.25) 0%, transparent 70%)',
            pointerEvents: 'none'
          }} />

          <div style={{ position: 'relative', zIndex: 1, maxWidth: '720px', margin: '0 auto' }}>
            <div className="hero-badge" style={{ marginBottom: '1.2rem', display: 'inline-flex' }}>
              <Flame size={16} style={{ color: '#f43f5e' }} />
              <span>LIMITED SEATS REMAINING • ONLY 14 VIP PASSES LEFT</span>
            </div>

            <h2 style={{ fontSize: '2.8rem', fontWeight: '900', marginBottom: '1.2rem', lineHeight: '1.2' }}>
              Ready to Turn Your Followers Into a <span className="gradient-text">6-Figure Brand?</span>
            </h2>

            <p style={{ color: 'var(--text-body)', fontSize: '1.1rem', marginBottom: '2.2rem', lineHeight: '1.6' }}>
              Join Ghosn live for 3 hours of actionable viral strategies, content hook breakdowns, and brand pitch masterclasses.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
              <button onClick={onOpenRegisterModal} className="btn btn-primary btn-lg">
                Claim Your Seat Now <ArrowRight size={18} />
              </button>
            </div>

            {/* Seat Progress Bar */}
            <div style={{ maxWidth: '400px', margin: '0 auto', textAlign: 'left' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.4rem', fontWeight: '600' }}>
                <span>Seats Filled</span>
                <span>86% (86/100 Seats Claimed)</span>
              </div>
              <div style={{
                height: '8px',
                width: '100%',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '99px',
                overflow: 'hidden'
              }}>
                <div style={{
                  height: '100%',
                  width: '86%',
                  background: 'linear-gradient(90deg, #ec4899, #f43f5e)',
                  borderRadius: '99px',
                  boxShadow: '0 0 12px #ec4899'
                }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
