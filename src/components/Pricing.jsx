import React from 'react';
import { Check, Sparkles, Zap, Award, ArrowRight, ShieldCheck } from 'lucide-react';

export default function Pricing({ onOpenRegisterModal }) {
  const plans = [
    {
      id: 'ga',
      name: 'General Access Pass',
      price: '49',
      period: 'one-time ticket',
      badge: null,
      popular: false,
      description: 'Perfect for creators wanting live access to the 3-hour masterclass & core frameworks.',
      features: [
        'Live 3-Hour Interactive Masterclass Access',
        '30-Day Workshop Replay Access',
        'Official Masterclass Slide Deck PDF',
        'Live Q&A Chat Participation',
        'Followers Community Access'
      ],
      buttonText: 'Get GA Ticket',
      buttonVariant: 'btn-secondary'
    },
    {
      id: 'vip',
      name: 'VIP Creator Pass',
      price: '99',
      period: 'one-time ticket',
      badge: '🔥 MOST POPULAR (78% CHOOSE THIS)',
      popular: true,
      description: 'Full immersive pass with viral template vaults, pitch decks, and lifetime replay access.',
      features: [
        'Everything in General Access Pass',
        'Lifetime Unlimited Workshop Replay Access',
        '🔥 25+ Plug-&-Play Viral Hook Templates',
        '💰 Brand Deal Pitch Deck & Pricing Calculator',
        'Private VIP Creator Mastermind Group',
        'Guaranteed Live Q&A Question Priority'
      ],
      buttonText: 'Claim VIP Pass',
      buttonVariant: 'btn-primary'
    },
    {
      id: 'mentorship',
      name: '1-on-1 Mentorship Pass',
      price: '249',
      period: 'limited to 10 seats',
      badge: '💎 ULTRA EXCLUSIVE',
      popular: false,
      description: 'Maximum support with a private 60-minute strategy call & custom profile teardown.',
      features: [
        'Everything included in VIP Creator Pass',
        'Exclusive 60-Minute 1-on-1 Private Strategy Call',
        'Complete Social Profile & Bio Teardown',
        'Custom 30-Day Content Action Blueprint',
        'Direct WhatsApp / Telegram Access for 14 Days'
      ],
      buttonText: 'Apply for Mentorship',
      buttonVariant: 'btn-secondary'
    }
  ];

  return (
    <section id="pricing" style={{ position: 'relative' }}>
      <div className="container">
        <div className="section-header">
          <div className="hero-badge" style={{ marginBottom: '1rem' }}>
            <Zap size={16} style={{ color: '#ec4899' }} />
            <span>Select Your Pass</span>
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem' }}>
            Choose Your <span className="gradient-text">Workshop Experience</span>
          </h2>
          <p style={{ color: 'var(--text-dim)', fontSize: '1.05rem' }}>
            Instant access upon registration. Risk-free 100% money-back guarantee.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          alignItems: 'stretch'
        }}>
          {plans.map((plan) => (
            <div
              key={plan.id}
              style={{
                background: plan.popular ? 'rgba(28, 14, 48, 0.9)' : 'var(--bg-card)',
                border: plan.popular ? '2px solid var(--primary-pink)' : '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-lg)',
                padding: '2.5rem 2rem',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: plan.popular ? 'var(--shadow-glow-pink)' : 'var(--shadow-card)',
                transform: plan.popular ? 'scale(1.03)' : 'scale(1)',
                transition: 'all 0.3s ease'
              }}
            >
              {plan.badge && (
                <div style={{
                  position: 'absolute',
                  top: '-14px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'linear-gradient(135deg, #ec4899, #f43f5e)',
                  color: '#fff',
                  fontSize: '0.75rem',
                  fontWeight: '800',
                  padding: '4px 16px',
                  borderRadius: '99px',
                  whiteSpace: 'nowrap',
                  boxShadow: '0 4px 15px rgba(236, 72, 153, 0.5)'
                }}>
                  {plan.badge}
                </div>
              )}

              <div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>
                  {plan.name}
                </h3>
                <p style={{ color: 'var(--text-dim)', fontSize: '0.9rem', marginBottom: '1.5rem', minHeight: '40px' }}>
                  {plan.description}
                </p>

                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.3rem', marginBottom: '1.8rem' }}>
                  <span style={{ fontSize: '3rem', fontWeight: '900', color: '#fff' }}>\${plan.price}</span>
                  <span style={{ color: 'var(--text-dim)', fontSize: '0.9rem' }}>/ {plan.period}</span>
                </div>

                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {plan.features.map((feat, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>
                      <Check size={18} style={{ color: '#ec4899', flexShrink: 0, marginTop: '2px' }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={onOpenRegisterModal}
                className={`btn ${plan.buttonVariant}`}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                {plan.buttonText} <ArrowRight size={16} />
              </button>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '3.5rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <ShieldCheck size={20} style={{ color: '#10b981' }} />
          <span>100% Satisfaction Guarantee: If you don't find high value in the first 60 minutes, get a full refund.</span>
        </div>
      </div>
    </section>
  );
}
