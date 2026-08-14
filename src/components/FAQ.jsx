import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';

export default function FAQ({ onOpenRegisterModal }) {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: 'Will there be a live recording available if I cannot attend live?',
      a: 'Yes! All registered pass holders receive access to the workshop replay. General Access pass holders get 30 days of replay access, while VIP and Mentorship pass holders receive lifetime unlimited replay access.'
    },
    {
      q: 'What time does the live workshop start?',
      a: 'The live masterclass takes place on Saturday, February 28 at 6:00 PM EST / 3:00 PM PST. Calendar invites and direct Zoom/live stream links are sent immediately after registration.'
    },
    {
      q: 'Is this workshop suitable for beginners with low follower counts?',
      a: 'Absolutely! The frameworks taught in Module 1 and Module 2 are engineered specifically to take creators from zero or low engagement to consistent organic growth.'
    },
    {
      q: 'How do I access the bonus Viral Script Generator and pitch templates?',
      a: 'Bonus templates and tools are unlocked immediately upon registration inside your confirmation email and attendee dashboard.'
    },
    {
      q: 'What is the refund policy?',
      a: 'We offer a 100% Satisfaction Money-Back Guarantee. If you attend the live session and feel it did not deliver immense value, simply send us an email within 24 hours for a full refund.'
    }
  ];

  return (
    <section id="faq" style={{ background: 'rgba(9, 5, 20, 0.8)' }}>
      <div className="container" style={{ maxWidth: '850px' }}>
        <div className="section-header">
          <div className="hero-badge" style={{ marginBottom: '1rem' }}>
            <HelpCircle size={16} style={{ color: '#ec4899' }} />
            <span>Got Questions?</span>
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem' }}>
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p style={{ color: 'var(--text-dim)', fontSize: '1.05rem' }}>
            Everything you need to know about joining the Followers Masterclass.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((faq, index) => (
            <div
              key={index}
              style={{
                background: 'var(--bg-card)',
                border: openIdx === index ? '1px solid var(--border-pink)' : '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                transition: 'all 0.3s ease'
              }}
            >
              <button
                onClick={() => setOpenIdx(openIdx === index ? null : index)}
                style={{
                  width: '100%',
                  padding: '1.4rem 1.8rem',
                  background: 'transparent',
                  border: 'none',
                  color: '#fff',
                  fontSize: '1.1rem',
                  fontWeight: '700',
                  textAlign: 'left',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  gap: '1rem'
                }}
              >
                <span>{faq.q}</span>
                <ChevronDown
                  size={20}
                  style={{
                    color: '#ec4899',
                    transform: openIdx === index ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.3s ease',
                    flexShrink: 0
                  }}
                />
              </button>

              {openIdx === index && (
                <div style={{
                  padding: '0 1.8rem 1.4rem 1.8rem',
                  color: 'var(--text-body)',
                  fontSize: '0.98rem',
                  lineHeight: '1.6',
                  borderTop: '1px solid rgba(255, 255, 255, 0.04)',
                  paddingTop: '1rem'
                }}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
