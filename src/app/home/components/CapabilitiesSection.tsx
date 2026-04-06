'use client';
import React, { useEffect, useRef } from 'react';

interface Stat {
  value: string;
  label: string;
  suffix?: string;
}

const stats: Stat[] = [
  { value: '59', label: 'increase in companies providing CEO protection since 2023', suffix: '%' },
  { value: '$94K', label: 'median annual EP spend per executive, 2024' },
  { value: '42', label: 'of security professionals report EP getting significantly more emphasis', suffix: '%' },
  { value: '7.18B', label: 'global EP services market in 2024', suffix: '$' },
];

const capabilities = [
  {
    col: 'col-span-12 md:col-span-8',
    label: 'ADVANCE RECONNAISSANCE',
    headline: 'We arrive 48 hours before the principal does',
    body: 'Physical route surveys. Hospital mapping. Surveillance detection runs. Venue sweeps. Contingency trigger points documented. By the time the motorcade moves, every variable has already been assigned a response.',
    tag: 'STANDARD ON ALL ENGAGEMENTS',
    tagColor: '#27AE60',
    metrics: [
      { v: '48h', l: 'Pre-op window' },
      { v: '3+', l: 'Route variants' },
      { v: '100%', l: 'Coverage' },
    ],
  },
  {
    col: 'col-span-12 md:col-span-4',
    label: 'EXTRACTION MODELING',
    headline: 'Every route has an exit',
    body: 'Primary and alternate extraction routes are pre-staged, time-tested, and rehearsed before deployment. Medical QRF positioned at extraction nodes.',
    tag: 'ALWAYS ACTIVE',
    tagColor: '#D4A017',
    metrics: [],
  },
  {
    col: 'col-span-12 md:col-span-4',
    label: 'MEDICAL INTEGRATION',
    headline: 'Trauma-trained, staged, silent',
    body: 'Paramedic or EMT-qualified agent embedded in every detail. Nearest Level I trauma center identified before operation begins.',
    tag: 'EMBEDDED IN DETAIL',
    tagColor: '#27AE60',
    metrics: [],
  },
  {
    col: 'col-span-12 md:col-span-8',
    label: 'COUNTER-SURVEILLANCE',
    headline: 'We identify surveillance before the threat knows we are watching',
    body: 'Static and mobile counter-surveillance teams operate ahead of the principal. Pattern-of-life disruption. Digital footprint reduction. Venue sweeps. No visible security signature unless the situation requires it.',
    tag: 'COVERT BY DEFAULT',
    tagColor: '#D4A017',
    metrics: [
      { v: '72h', l: 'Detection window' },
      { v: 'Zero', l: 'Visible signature' },
      { v: 'Full', l: 'Corridor coverage' },
    ],
  },
];

export default function CapabilitiesSection() {
  const statsRefs = useRef<HTMLDivElement[]>([]);
  const cardRefs = useRef<HTMLDivElement[]>([]);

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

    [...statsRefs.current, ...cardRefs.current].forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="capabilities"
      className="relative py-32 px-6 overflow-hidden"
    >
      <div
        className="absolute inset-0 grid-bg opacity-25"
        style={{ backgroundSize: '40px 40px' }}
      />

      {/* Amber ambient blob */}
      <div
        className="absolute top-1/3 right-0 w-[500px] h-[500px] parallax-blob"
        style={{
          background: 'radial-gradient(ellipse, rgba(212,160,23,0.05) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div
          ref={(el) => { if (el) cardRefs.current[0] = el; }}
          className="reveal-item mb-20"
          style={{ transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)' }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="section-label">03 // OPERATIONAL CAPABILITIES</span>
            <div className="flex-1 h-px bg-gunmetal/50 max-w-xs" />
          </div>
          <h2 className="font-sans text-4xl md:text-6xl font-bold tracking-tight text-secure-white leading-[1.05]">
            The industry is growing because<br />
            <span className="text-amber">the threat is growing.</span>
          </h2>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, i) => (
            <div
              key={i}
              ref={(el) => { if (el) statsRefs.current[i] = el; }}
              className="reveal-item"
              style={{
                transitionDelay: `${i * 100}ms`,
                transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)',
              }}
            >
              <div
                className="p-5 rounded-sm"
                style={{
                  background: 'rgba(15, 34, 56, 0.6)',
                  border: '1px solid rgba(58, 69, 83, 0.5)',
                }}
              >
                <div className="stat-display text-3xl md:text-4xl mb-2">
                  {stat.suffix === '$' ? `$${stat.value}` : `${stat.value}${stat.suffix || ''}`}
                </div>
                <p className="font-mono text-[9px] text-secure-muted leading-snug">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bento capability grid */}
        <div className="grid grid-cols-12 gap-4">
          {capabilities.map((cap, i) => (
            <div
              key={i}
              ref={(el) => { if (el) cardRefs.current[i + 1] = el; }}
              className={`${cap.col} reveal-item`}
              style={{
                transitionDelay: `${i * 120}ms`,
                transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)',
              }}
            >
              <div
                className="solution-card h-full rounded-sm p-6 relative overflow-hidden"
                style={{ background: 'rgba(15, 34, 56, 0.7)' }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-0.5"
                  style={{ background: cap.tagColor }}
                />

                <div className="flex items-start justify-between mb-4">
                  <span className="font-mono text-[9px] font-bold tracking-[0.25em] uppercase text-secure-muted">
                    {cap.label}
                  </span>
                  <div
                    className="px-2 py-1 rounded-sm flex-shrink-0 ml-3"
                    style={{
                      background: `${cap.tagColor}15`,
                      border: `1px solid ${cap.tagColor}35`,
                    }}
                  >
                    <span className="font-mono text-[7px] font-bold" style={{ color: cap.tagColor }}>
                      {cap.tag}
                    </span>
                  </div>
                </div>

                <h3 className="font-sans text-xl font-bold text-secure-white mb-3 leading-snug">
                  {cap.headline}
                </h3>
                <p className="font-sans text-sm text-secure-muted leading-relaxed mb-4">{cap.body}</p>

                {cap.metrics.length > 0 && (
                  <div
                    className="grid grid-cols-3 gap-4 pt-4 border-t"
                    style={{ borderColor: 'rgba(58, 69, 83, 0.4)' }}
                  >
                    {cap.metrics.map((m) => (
                      <div key={m.l}>
                        <div className="font-mono text-sm font-bold text-amber">{m.v}</div>
                        <div className="font-mono text-[8px] text-secure-muted">{m.l}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}