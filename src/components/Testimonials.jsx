import React from 'react';
import { Star, Quote, CheckCircle2, TrendingUp } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Sarah Jenkins',
      handle: '@sarahcreates',
      followers: '45.2K Followers',
      text: 'Joined Ghosn’s previous live workshop with 2k followers. Applied the Module 1 hook framework and grew to 45k in under 90 days!',
      growth: '+43K Followers in 90 Days',
      rating: 5,
      avatar: '👩‍💻'
    },
    {
      name: 'Marcus Vance',
      handle: '@marcusvance_fit',
      followers: '112K Followers',
      text: 'The brand pitch deck template alone made me \$6,400 on my very first sponsored brand deal. Unbelievable value for a 3-hour masterclass.',
      growth: '\$6.4K Brand Deal Secured',
      rating: 5,
      avatar: '🏋️‍♂️'
    },
    {
      name: 'Elena Rostova',
      handle: '@elenamarketing',
      followers: '28.9K Followers',
      text: 'I used to struggle with content ideas constantly. Now I have a 30-day viral content pipeline built in under 2 hours. Best investment of 2026.',
      growth: '30-Day Content Automated',
      rating: 5,
      avatar: '🎨'
    }
  ];

  return (
    <section id="testimonials" style={{ position: 'relative' }}>
      <div className="container">
        <div className="section-header">
          <div className="hero-badge" style={{ marginBottom: '1rem' }}>
            <Star size={16} style={{ color: '#ec4899', fill: '#ec4899' }} />
            <span>Follower Success Stories</span>
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem' }}>
            What Past Workshop <span className="gradient-text">Attendees Say</span>
          </h2>
          <p style={{ color: 'var(--text-dim)', fontSize: '1.05rem' }}>
            Real reviews and organic growth results from creators who attended previous masterclasses.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          {reviews.map((rev, index) => (
            <div
              key={index}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-lg)',
                padding: '2.2rem',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: 'var(--shadow-card)'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', gap: '4px', color: '#f43f5e' }}>
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={16} fill="#f43f5e" />
                    ))}
                  </div>
                  <div style={{
                    fontSize: '0.75rem',
                    fontWeight: '700',
                    background: 'rgba(16, 185, 129, 0.15)',
                    color: '#10b981',
                    padding: '3px 10px',
                    borderRadius: '99px',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.3rem'
                  }}>
                    <TrendingUp size={12} /> {rev.growth}
                  </div>
                </div>

                <p style={{ color: 'var(--text-main)', fontSize: '0.98rem', lineHeight: '1.6', marginBottom: '1.5rem', fontStyle: 'italic' }}>
                  "{rev.text}"
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', paddingTop: '1.2rem', borderTop: '1px solid var(--border-subtle)' }}>
                <div style={{
                  fontSize: '1.6rem',
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  background: 'rgba(236, 72, 153, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {rev.avatar}
                </div>
                <div>
                  <div style={{ fontWeight: '700', color: '#fff' }}>{rev.name}</div>
                  <div style={{ fontSize: '0.8rem', color: '#f472b6' }}>{rev.handle} • {rev.followers}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
