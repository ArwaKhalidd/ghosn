import React from 'react';
import { Activity, Zap, Users, ShieldCheck } from 'lucide-react';

export default function Metrics() {
  const stats = [
    { number: '99.99%', label: 'Guaranteed Uptime SLA', icon: ShieldCheck },
    { number: '10M+', label: 'Daily API Pipeline Requests', icon: Zap },
    { number: '50,000+', label: 'Active Developer Accounts', icon: Users },
    { number: '< 15ms', label: 'Average Neural Engine Latency', icon: Activity }
  ];

  return (
    <section style={{ padding: '3.5rem 0', background: 'rgba(236, 72, 153, 0.04)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
      <div className="container">
        <div className="metrics-grid">
          {stats.map((stat, i) => {
            const IconComponent = stat.icon;
            return (
              <div key={i} className="glass-card metric-card">
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '0.5rem', color: 'var(--primary-pink)' }}>
                  <IconComponent size={24} />
                </div>
                <div className="metric-number">{stat.number}</div>
                <div className="metric-label">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
