import React, { useState } from 'react';
import { X, CheckCircle, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export default function RegistrationModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    ticketTier: 'vip'
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(5, 2, 12, 0.85)',
      backdropFilter: 'blur(10px)',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem'
    }}>
      <div style={{
        background: 'rgba(20, 10, 34, 0.95)',
        border: '1px solid var(--border-highlight)',
        borderRadius: 'var(--radius-lg)',
        maxWidth: '520px',
        width: '100%',
        padding: '2.5rem',
        position: 'relative',
        boxShadow: 'var(--shadow-glow-pink)'
      }}>
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.2rem',
            right: '1.2rem',
            background: 'rgba(255, 255, 255, 0.08)',
            border: 'none',
            color: '#fff',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              background: 'rgba(236, 72, 153, 0.2)',
              border: '2px solid #ec4899',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto',
              color: '#ec4899'
            }}>
              <CheckCircle size={36} />
            </div>
            <h3 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '0.5rem' }}>
              Seat Reserved! 🎉
            </h3>
            <p style={{ color: 'var(--text-body)', marginBottom: '1.5rem' }}>
              Thank you, <strong style={{ color: '#fff' }}>{formData.name}</strong>! We sent your live access pass & calendar invite to <span style={{ color: '#f472b6' }}>{formData.email}</span>.
            </p>
            <button onClick={handleReset} className="btn btn-primary" style={{ width: '100%' }}>
              Done & Return to Site
            </button>
          </div>
        ) : (
          <div>
            <div className="hero-badge" style={{ marginBottom: '1rem' }}>
              <Sparkles size={14} style={{ color: '#ec4899' }} />
              <span>Ghosn Live Workshop • FEB 28</span>
            </div>

            <h3 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '0.5rem' }}>
              Reserve Your Masterclass Seat
            </h3>
            <p style={{ color: 'var(--text-dim)', fontSize: '0.95rem', marginBottom: '1.8rem' }}>
              Join 2,400+ creators building high-converting follower bases.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                  Full Name
                </label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Alex Morgan"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--border-subtle)',
                    color: '#fff',
                    outline: 'none',
                    fontSize: '0.95rem'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                  Email Address
                </label>
                <input 
                  type="email" 
                  required
                  placeholder="alex@creator.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--border-subtle)',
                    color: '#fff',
                    outline: 'none',
                    fontSize: '0.95rem'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                  Select Pass Tier
                </label>
                <select
                  value={formData.ticketTier}
                  onChange={(e) => setFormData({ ...formData, ticketTier: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'rgba(30, 15, 48, 0.95)',
                    border: '1px solid var(--border-pink)',
                    color: '#fff',
                    outline: 'none',
                    fontSize: '0.95rem'
                  }}
                >
                  <option value="ga">General Access Pass - \$49</option>
                  <option value="vip">VIP Creator Pass (Recommended) - \$99</option>
                  <option value="mentorship">1-on-1 Mentorship Bundle - \$249</option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary btn-lg" style={{ marginTop: '0.5rem', width: '100%', justifyContent: 'center' }}>
                Complete Registration <ArrowRight size={18} />
              </button>

              <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={14} style={{ color: '#10b981' }} /> 100% Satisfaction Guarantee • Instant Email Confirmation
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
