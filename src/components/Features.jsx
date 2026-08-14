import React from 'react';
import { Cpu, Zap, Shield, Globe, Layers, Sparkles, RefreshCw } from 'lucide-react';

export default function Features() {
  const featureList = [
    {
      icon: Cpu,
      title: "Pink Neural Acceleration",
      description: "Dedicated hardware acceleration optimized for low latency AI model inference and sub-15ms response times."
    },
    {
      icon: Layers,
      iconColor: "#f43f5e",
      title: "Visual Workflow Pipelines",
      description: "Drag-and-drop orchestration canvas for building complex multi-agent system workflows with automated fallbacks."
    },
    {
      icon: Shield,
      title: "Enterprise Glass Security",
      description: "Bank-grade end-to-end encryption, SOC2 Type II compliance, and granular team access controls."
    },
    {
      icon: Zap,
      title: "Instant Hot-Reloading",
      description: "Test prompt parameters and API endpoints live with zero server restarts or deployment delays."
    },
    {
      icon: Globe,
      title: "Global Multi-Region CDN",
      description: "Deploy serverless AI workers across 30+ global edge locations for ultra-fast worldwide distribution."
    },
    {
      icon: RefreshCw,
      title: "Automated Data Sync",
      description: "Seamlessly synchronize vector embeddings, database schemas, and analytics pipelines in real-time."
    }
  ];

  return (
    <section id="features" style={{ position: 'relative' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag">
            <Sparkles size={14} /> Core Platform Capabilities
          </div>
          <h2 className="section-title">Engineered for Maximum Speed</h2>
          <p className="section-subtitle">
            Everything you need to design, deploy, and scale state-of-the-art AI applications in one unified workspace.
          </p>
        </div>

        <div className="features-grid">
          {featureList.map((feat, i) => {
            const IconComp = feat.icon;
            return (
              <div key={i} className="glass-card" style={{ padding: '2rem' }}>
                <div style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '14px',
                  background: 'rgba(236, 72, 153, 0.15)',
                  border: '1px solid var(--border-highlight)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: feat.iconColor || 'var(--primary-pink)',
                  marginBottom: '1.25rem'
                }}>
                  <IconComp size={26} />
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.6rem', color: 'var(--text-main)' }}>
                  {feat.title}
                </h3>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-body)', lineHeight: 1.6 }}>
                  {feat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
