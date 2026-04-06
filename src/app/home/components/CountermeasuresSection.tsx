'use client';
import React, { useEffect, useRef } from 'react';

interface Countermeasure {
  id: string;
  answersThreats: string;
  protocol: string;
  headline: string;
  metrics: { label: string; value: string }[];
  steps: string[];
  status: string;
}

const countermeasures: Countermeasure[] = [
  {
    id: 'PROTO-A',
    answersThreats: 'THR-001',
    protocol: 'ADVANCE RECONNAISSANCE',
    headline: 'Every route surveyed 48 hours before wheels down',
    metrics: [
      { label: 'Survey window', value: '48h pre-op' },
      { label: 'Route variants', value: '3 per corridor' },
      { label: 'Extraction nodes', value: 'Pre-staged' },
    ],
    steps: [
      'Physical route survey with timing data',
      'Hospital & trauma center mapping along corridor',
      'Hostile surveillance detection at origin & destination',
      'Alternate route modeling with contingency triggers',
    ],
    status: 'PROTOCOL: ACTIVE',
  },
  {
    id: 'PROTO-B',
    answersThreats: 'THR-002',
    protocol: 'COUNTER-SURVEILLANCE LAYER',
    headline: 'Pattern disruption before the principal moves',
    metrics: [
      { label: 'Detection window', value: '72h advance' },
      { label: 'Coverage radius', value: 'Full corridor' },
      { label: 'Comms', value: 'AES-256 encrypted' },
    ],
    steps: [
      'Static and mobile surveillance detection teams',
      'Pattern-of-life disruption for high-exposure principals',
      'Digital footprint reduction protocol prior to travel',
      'Venue counter-surveillance sweep 4 hours pre-arrival',
    ],
    status: 'PROTOCOL: ACTIVE',
  },
  {
    id: 'PROTO-C',
    answersThreats: 'THR-003',
    protocol: 'EVENT SECURITY ARCHITECTURE',
    headline: 'Venue control before the first guest arrives',
    metrics: [
      { label: 'Advance team', value: 'Deploys T-4h' },
      { label: 'Medical QRF', value: 'On-site staged' },
      { label: 'Extraction routes', value: '2 primary + 1 alt' },
    ],
    steps: [
      'Full venue advance with entry/exit mapping',
      'Crowd density modeling and principal positioning',
      'Medical quick-reaction force staged at extraction point',
      'Real-time threat level monitoring during event window',
    ],
    status: 'PROTOCOL: ACTIVE',
  },
];

export default function CountermeasuresSection() {
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );
    cardsRef.current.forEach((card) => { if (card) observer.observe(card); });
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="countermeasures"
      className="relative py-32 px-6 overflow-hidden"
      style={{ background: 'rgba(6, 18, 32, 0.8)' }}
    >
      <div
        className="absolute inset-0 grid-bg opacity-20"
        style={{ backgroundSize: '40px 40px' }}
      />

      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full parallax-blob"
        style={{
          background: 'radial-gradient(ellipse, rgba(39,174,96,0.04) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div
          ref={(el) => { if (el) cardsRef.current[0] = el; }}
          className="reveal-item mb-20"
          style={{ transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)' }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="section-label">02 // COUNTERMEASURES</span>
            <div className="flex-1 h-px bg-gunmetal/50 max-w-xs" />
            <div className="threat-dot-green" />
          </div>
          <h2 className="font-sans text-4xl md:text-6xl font-bold tracking-tight text-secure-white leading-[1.05] mb-6">
            Each threat above has<br />
            <span style={{ color: '#27AE60' }}>a corresponding protocol.</span>
          </h2>
          <p className="font-sans text-secure-muted text-lg max-w-2xl leading-relaxed">
            Shield's operational architecture is built threat-response by threat-response. The following protocols are matched directly to the vulnerability patterns identified above.
          </p>
        </div>

        {/* Countermeasure cards — mirror threat card layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {countermeasures.map((cm, i) => (
            <div
              key={cm.id}
              ref={(el) => { if (el) cardsRef.current[i + 1] = el; }}
              className="solution-card reveal-item rounded-sm p-6 relative overflow-hidden"
              style={{
                background: 'rgba(15, 34, 56, 0.7)',
                transitionDelay: `${i * 120}ms`,
                transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1), border-color 0.3s ease',
              }}
            >
              {/* Green top stripe — answers red threat */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: '#27AE60' }}
              />

              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="font-mono text-[8px] text-secure-muted tracking-[0.3em] block mb-1">
                    {cm.id} // ANSWERS {cm.answersThreats}
                  </span>
                  <span className="font-mono text-[9px] font-bold tracking-[0.25em] uppercase text-threat-green">
                    {cm.protocol}
                  </span>
                </div>
                <div
                  className="px-2 py-1 rounded-sm"
                  style={{
                    background: 'rgba(39, 174, 96, 0.1)',
                    border: '1px solid rgba(39, 174, 96, 0.3)',
                  }}
                >
                  <span className="font-mono text-[8px] font-bold text-threat-green">DEPLOYED</span>
                </div>
              </div>

              {/* Metrics row */}
              <div
                className="grid grid-cols-3 gap-2 mb-4 pb-4 border-b"
                style={{ borderColor: 'rgba(58, 69, 83, 0.4)' }}
              >
                {cm.metrics.map((m) => (
                  <div key={m.label} className="text-center">
                    <div className="font-mono text-[9px] text-threat-green font-bold leading-tight">
                      {m.value}
                    </div>
                    <div className="font-mono text-[7px] text-secure-muted mt-0.5 leading-tight">
                      {m.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Headline */}
              <h3 className="font-sans text-base font-semibold text-secure-white mb-3 leading-snug">
                {cm.headline}
              </h3>

              {/* Steps */}
              <ul className="space-y-2">
                {cm.steps.map((step, si) => (
                  <li key={si} className="flex items-start gap-2">
                    <span className="font-mono text-[8px] text-threat-green mt-0.5 flex-shrink-0">
                      {String(si + 1).padStart(2, '0')}
                    </span>
                    <span className="font-sans text-[12px] text-secure-muted leading-snug">{step}</span>
                  </li>
                ))}
              </ul>

              {/* Status footer */}
              <div
                className="mt-4 pt-3 border-t flex items-center gap-2"
                style={{ borderColor: 'rgba(58, 69, 83, 0.3)' }}
              >
                <div className="threat-dot-green" style={{ width: 5, height: 5 }} />
                <span className="font-mono text-[8px] text-threat-green tracking-widest">{cm.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}