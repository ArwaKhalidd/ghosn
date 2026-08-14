import React, { useState } from 'react';
import { Sparkles, Play, CheckCircle2, Download, Copy, FileText, Video, Sliders } from 'lucide-react';

export default function InteractiveDemo({ onOpenRegisterModal }) {
  const [activeTab, setActiveTab] = useState('hooks');
  const [copiedIndex, setCopiedIndex] = useState(null);

  const hookTemplates = [
    { title: 'The Contradiction Hook', formula: '"Stop doing [Common Advice] if you want to achieve [Desired Result] in 2026..."' },
    { title: 'The Curated Secret Hook', formula: '"Here are 3 websites for [Target Audience] that feel illegal to know..."' },
    { title: 'The Story Teardown Hook', formula: '"How [Famous Brand/Creator] generated \$100k using this 1 psychological trick..."' }
  ];

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section id="kit" style={{ background: 'rgba(12, 6, 26, 0.8)' }}>
      <div className="container">
        <div className="section-header">
          <div className="hero-badge" style={{ marginBottom: '1rem' }}>
            <Sparkles size={16} style={{ color: '#ec4899' }} />
            <span>Interactive Toolkit Preview</span>
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem' }}>
            Try the <span className="gradient-text">Viral Script Generator & Kit</span>
          </h2>
          <p style={{ color: 'var(--text-dim)', fontSize: '1.05rem' }}>
            Test out a sample of the plug-and-play creator toolkits included with your VIP Workshop Pass.
          </p>
        </div>

        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-highlight)',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-glow-pink)'
        }}>
          {/* Tab Navigation Header */}
          <div style={{
            display: 'flex',
            borderBottom: '1px solid var(--border-subtle)',
            background: 'rgba(15, 7, 32, 0.9)',
            overflowX: 'auto'
          }}>
            <button
              onClick={() => setActiveTab('hooks')}
              style={{
                padding: '1.2rem 1.8rem',
                background: activeTab === 'hooks' ? 'rgba(236, 72, 153, 0.15)' : 'transparent',
                border: 'none',
                borderBottom: activeTab === 'hooks' ? '2px solid #ec4899' : '2px solid transparent',
                color: activeTab === 'hooks' ? '#fff' : 'var(--text-dim)',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                whiteSpace: 'nowrap'
              }}
            >
              <FileText size={18} style={{ color: '#ec4899' }} /> Viral Hook Vault Sample
            </button>

            <button
              onClick={() => setActiveTab('pitch')}
              style={{
                padding: '1.2rem 1.8rem',
                background: activeTab === 'pitch' ? 'rgba(236, 72, 153, 0.15)' : 'transparent',
                border: 'none',
                borderBottom: activeTab === 'pitch' ? '2px solid #ec4899' : '2px solid transparent',
                color: activeTab === 'pitch' ? '#fff' : 'var(--text-dim)',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                whiteSpace: 'nowrap'
              }}
            >
              <Download size={18} style={{ color: '#d946ef' }} /> Brand Deal Calculator
            </button>
          </div>

          {/* Content Body */}
          <div style={{ padding: '2.5rem' }}>
            {activeTab === 'hooks' ? (
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '800', marginBottom: '0.5rem' }}>
                  🔥 High-Retention Viral Hook Templates
                </h3>
                <p style={{ color: 'var(--text-dim)', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                  Click to copy any template formula to test on your next short video reel!
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {hookTemplates.map((hook, i) => (
                    <div key={i} style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-md)',
                      padding: '1.2rem 1.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '1rem',
                      flexWrap: 'wrap'
                    }}>
                      <div>
                        <div style={{ fontSize: '0.8rem', color: '#f472b6', fontWeight: '700', textTransform: 'uppercase' }}>
                          {hook.title}
                        </div>
                        <div style={{ fontSize: '1rem', color: '#fff', fontWeight: '600', marginTop: '0.2rem' }}>
                          {hook.formula}
                        </div>
                      </div>
                      <button
                        onClick={() => handleCopy(hook.formula, i)}
                        className="btn btn-secondary btn-sm"
                      >
                        {copiedIndex === i ? <CheckCircle2 size={16} style={{ color: '#10b981' }} /> : <Copy size={16} />}
                        {copiedIndex === i ? 'Copied!' : 'Copy Script'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                <Sliders size={48} style={{ color: '#ec4899', marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '0.5rem' }}>
                  Sponsorship Rate Estimator Tool
                </h3>
                <p style={{ color: 'var(--text-dim)', maxWidth: '500px', margin: '0 auto 1.5rem auto' }}>
                  Calculate how much you can charge brands per Instagram Reel or TikTok based on your engagement rate and niche.
                </p>
                <button onClick={onOpenRegisterModal} className="btn btn-primary btn-lg">
                  Unlock Full Tool & Spreadsheet
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
