import React, { useState } from 'react';
import { BookOpen, Video, Flame, DollarSign, Award, CheckCircle, ChevronRight, Zap } from 'lucide-react';

export default function Curriculum({ onOpenRegisterModal }) {
  const [activeTab, setActiveTab] = useState(0);

  const modules = [
    {
      id: 'mod-1',
      title: 'Module 1: The Viral Hook & Content Engine',
      duration: '45 Mins',
      icon: <Flame className="text-pink" size={24} />,
      badge: 'High Impact',
      summary: 'Learn the exact 3-second hook structure that generated over 15M+ organic impressions for our creator community.',
      lessons: [
        'The 7 Core Viral Hook Templates that demand instant attention',
        'Storyboarding short-form video (Reels, TikTok & Shorts)',
        'Pacing, visual retention edits, and pattern interrupts',
        'Case Study: Anatomy of a 2.4M view post created in 20 minutes'
      ],
      deliverable: '🔥 Includes 25+ Plug-&-Play Viral Hook Templates'
    },
    {
      id: 'mod-2',
      title: 'Module 2: Algorithm Mastery & Fan Engagement',
      duration: '45 Mins',
      icon: <Zap className="text-pink" size={24} />,
      badge: 'Core Strategy',
      summary: 'Decode the modern recommendation algorithms to build an obsessed, loyal follower base rather than passive lurkers.',
      lessons: [
        'How algorithm distribution triggers work on social platforms in 2026',
        'Converting casual viewers into raving subscribers & superfans',
        'Optimizing your bio, link-in-bio, and content funnel',
        'Community engagement routines that take less than 15 mins/day'
      ],
      deliverable: '⚡ Includes Creator Retention Matrix & Posting Schedule Blueprint'
    },
    {
      id: 'mod-3',
      title: 'Module 3: 6-Figure Creator Monetization',
      duration: '45 Mins',
      icon: <DollarSign className="text-pink" size={24} />,
      badge: 'Revenue Focus',
      summary: 'Turn your followers into a sustainable digital business with high-ticket brand deals, digital products, and subscriptions.',
      lessons: [
        'How to pitch brands for \$2,000+ sponsored posts (even with < 10k followers)',
        'Building high-converting digital products & masterclasses',
        'Email list building & owning your audience off social media',
        'Automated sales funnels using modern no-code creator tools'
      ],
      deliverable: '💰 Includes Brand Pitch Deck Template & Pricing Calculator'
    },
    {
      id: 'mod-4',
      title: 'Module 4: Live VIP Teardowns & Q&A',
      duration: '45 Mins',
      icon: <Award className="text-pink" size={24} />,
      badge: 'Interactive',
      summary: 'Get your social profiles, content hooks, and monetization ideas reviewed live on screen by Ghosn.',
      lessons: [
        'Live page teardowns for selected workshop attendees',
        'Real-time bio optimization & content strategy tweaks',
        'Open microphone Q&A for custom feedback',
        'Post-workshop action plan & community group onboarding'
      ],
      deliverable: '🎓 Includes Personalized Profile Feedback & VIP Certificate'
    }
  ];

  return (
    <section id="curriculum" className="curriculum-section" style={{ background: 'rgba(9, 5, 20, 0.6)' }}>
      <div className="container">
        <div className="section-header">
          <div className="hero-badge" style={{ marginBottom: '1rem' }}>
            <BookOpen size={16} style={{ color: '#ec4899' }} />
            <span>Masterclass Agenda</span>
          </div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem' }}>
            What You'll Learn in <span className="gradient-text">This Live Workshop</span>
          </h2>
          <p style={{ color: 'var(--text-dim)', fontSize: '1.05rem' }}>
            A step-by-step masterclass packed with actionable frameworks, zero fluff, and instant execution templates.
          </p>
        </div>

        {/* Module Tab Selectors */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1rem',
          marginBottom: '2.5rem'
        }}>
          {modules.map((mod, idx) => (
            <button
              key={mod.id}
              onClick={() => setActiveTab(idx)}
              style={{
                background: activeTab === idx ? 'rgba(236, 72, 153, 0.15)' : 'var(--bg-card)',
                border: activeTab === idx ? '1px solid var(--primary-pink)' : '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1.2rem',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                color: 'var(--text-main)',
                boxShadow: activeTab === idx ? 'var(--shadow-glow-pink)' : 'none'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#f472b6', textTransform: 'uppercase' }}>
                  {mod.duration}
                </span>
                <span style={{
                  fontSize: '0.7rem',
                  padding: '2px 8px',
                  borderRadius: '99px',
                  background: 'rgba(244, 63, 94, 0.2)',
                  color: '#fb7185',
                  border: '1px solid rgba(244, 63, 94, 0.4)'
                }}>
                  {mod.badge}
                </span>
              </div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: '700', lineHeight: '1.3' }}>
                {mod.title}
              </h4>
            </button>
          ))}
        </div>

        {/* Active Module Detail Display Card */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-highlight)',
          borderRadius: 'var(--radius-lg)',
          padding: '2.5rem',
          boxShadow: 'var(--shadow-card)',
          backdropFilter: 'blur(12px)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '12px',
              background: 'rgba(236, 72, 153, 0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid rgba(236, 72, 153, 0.4)'
            }}>
              {modules[activeTab].icon}
            </div>
            <div>
              <h3 style={{ fontSize: '1.6rem', fontWeight: '800' }}>
                {modules[activeTab].title}
              </h3>
              <p style={{ color: 'var(--text-body)', marginTop: '0.2rem' }}>
                {modules[activeTab].summary}
              </p>
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
            margin: '2rem 0'
          }}>
            {modules[activeTab].lessons.map((lesson, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.8rem',
                background: 'rgba(255, 255, 255, 0.02)',
                padding: '1rem 1.2rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-subtle)'
              }}>
                <CheckCircle size={20} style={{ color: '#ec4899', flexShrink: 0, marginTop: '2px' }} />
                <span style={{ fontSize: '0.95rem', color: 'var(--text-main)', fontWeight: '500' }}>
                  {lesson}
                </span>
              </div>
            ))}
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--border-subtle)',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div style={{ fontWeight: '700', color: '#f472b6', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {modules[activeTab].deliverable}
            </div>
            <button onClick={onOpenRegisterModal} className="btn btn-primary btn-sm">
              Enroll in Masterclass <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
