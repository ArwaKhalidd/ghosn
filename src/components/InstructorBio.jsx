import React from 'react';
import { Award, Star, Users, Youtube, Instagram, Twitter, ShieldCheck } from 'lucide-react';

export default function InstructorBio({ onOpenRegisterModal }) {
  return (
    <section id="instructor" style={{ background: 'rgba(15, 8, 32, 0.7)' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3.5rem',
          alignItems: 'center'
        }}>
          {/* Instructor Image / Visual Card */}
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute',
              inset: '-10px',
              background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.4), rgba(217, 70, 239, 0.2))',
              borderRadius: '24px',
              filter: 'blur(20px)',
              zIndex: 0
            }} />
            <div style={{
              position: 'relative',
              zIndex: 1,
              background: 'var(--bg-card)',
              border: '1px solid var(--border-highlight)',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-card)'
            }}>
              <img 
                src="/assets/workspace_studio.png" 
                alt="Instructor Ghosn in Live Studio"
                style={{ width: '100%', height: '360px', objectFit: 'cover' }}
              />
              <div style={{ padding: '1.5rem', background: 'rgba(10, 5, 22, 0.9)' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: '800' }}>Ghosn</h3>
                    <p style={{ color: '#f472b6', fontSize: '0.9rem', fontWeight: '600' }}>Lead Content Strategist & Host</p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.6rem', color: 'var(--text-dim)' }}>
                    <Youtube size={18} className="hover-pink" />
                    <Instagram size={18} className="hover-pink" />
                    <Twitter size={18} className="hover-pink" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Instructor Details & Credentials */}
          <div>
            <div className="hero-badge" style={{ marginBottom: '1rem' }}>
              <Award size={16} style={{ color: '#ec4899' }} />
              <span>Meet Your Workshop Host</span>
            </div>

            <h2 style={{ fontSize: '2.4rem', fontWeight: '800', marginBottom: '1.2rem', lineHeight: '1.2' }}>
              "I've Helped Over 500+ Creators Build Organic Brands That Scale."
            </h2>

            <p style={{ color: 'var(--text-body)', fontSize: '1.05rem', marginBottom: '1.5rem', lineHeight: '1.7' }}>
              With over 6+ years of trial, viral breakthroughs, and building audiences across multiple social platforms, Ghosn distills high-level growth frameworks into simple, 1-day actionable masterclasses.
            </p>

            {/* Achievement Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1.2rem',
              marginBottom: '2rem'
            }}>
              <div style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem 1.2rem'
              }}>
                <div style={{ fontSize: '1.6rem', fontWeight: '800', color: '#fff' }}>500K+</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>Combined Followers</div>
              </div>

              <div style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem 1.2rem'
              }}>
                <div style={{ fontSize: '1.6rem', fontWeight: '800', color: '#fff' }}>15M+</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>Monthly Organic Views</div>
              </div>

              <div style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem 1.2rem'
              }}>
                <div style={{ fontSize: '1.6rem', fontWeight: '800', color: '#fff' }}>2,400+</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>Students Trained</div>
              </div>

              <div style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem 1.2rem'
              }}>
                <div style={{ fontSize: '1.6rem', fontWeight: '800', color: '#fff' }}>4.95 ⭐</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-dim)' }}>Average Review Score</div>
              </div>
            </div>

            <button onClick={onOpenRegisterModal} className="btn btn-primary btn-lg">
              Reserve Your Live Seat
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
