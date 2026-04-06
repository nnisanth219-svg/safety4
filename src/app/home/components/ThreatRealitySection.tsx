'use client';
import React, { useEffect, useRef } from 'react';

interface InsightCard {
  id: string;
  category: string;
  headline: string;
  stat: string;
  statLabel: string;
  body: string;
  source: string;
  riskLevel: 'CRITICAL' | 'HIGH' | 'ELEVATED';
  color: string;
}

const insightCards: InsightCard[] = [
  {
    id: 'INS-001',
    category: 'CORPORATE INTELLIGENCE',
    headline: 'Data breaches occur during predictable system maintenance windows',
    stat: '85',
    statLabel: 'cyber incidents / month targeting executives (2024)',
    body: 'Multiple Fortune 500 CEOs experienced targeted phishing attacks during scheduled system updates. The attacks leveraged known maintenance patterns to bypass standard security protocols. Advanced threat actors monitored internal communications to identify optimal attack windows.',
    source: 'Global Cyber Threat Report // Dec 2024',
    riskLevel: 'CRITICAL',
    color: '#F43F5E',
  },
  {
    id: 'INS-002',
    category: 'RISK ESCALATION',
    headline: 'Digital surveillance advances to data extraction in 9–14 days',
    stat: '66%',
    statLabel: 'of tech firms reported increased executive targeting in 2025',
    body: 'Corporate intelligence operations consistently underestimate the transition from passive monitoring to active data extraction. The escalation window is narrow. The intervention window is narrower. Standard cybersecurity measures do not constitute a complete response protocol.',
    source: 'Enterprise Security Assessment // Sep 2025',
    riskLevel: 'HIGH',
    color: '#10B981',
  },
  {
    id: 'INS-003',
    category: 'OPERATIONAL SECURITY',
    headline: 'Public events generate predictable intelligence vulnerabilities',
    stat: '37%',
    statLabel: 'of U.S. executives now receive active protection (up from 24.5% in 2023)',
    body: 'Major conferences and summits create concentrated attack surfaces. High-profile executives attending scheduled events become predictable targets. Advanced reconnaissance begins weeks before events. Standard security protocols often miss sophisticated social engineering attempts.',
    source: 'Corporate Risk Assessment Survey // 2025',
    riskLevel: 'HIGH',
    color: '#10B981',
  },
];

export default function ThreatRealitySection() {
  const sectionRef = useRef<HTMLElement>(null);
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
      { threshold: 0.15 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="threat-reality"
      ref={sectionRef}
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 grid-bg opacity-30"
        style={{ backgroundSize: '40px 40px' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div
          ref={(el) => { if (el) cardsRef.current[0] = el; }}
          className="reveal-item mb-20"
          style={{ transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)' }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="section-label">01 // INTELLIGENCE LANDSCAPE</span>
            <div className="flex-1 h-px bg-stone/50 max-w-xs" />
            <div className="status-dot-rose" />
          </div>
          <h2 className="font-sans text-4xl md:text-6xl font-bold tracking-tight text-primary-white leading-[1.05] mb-6">
            The data that intelligence<br />
            <span className="text-emerald">analysts don't share publicly.</span>
          </h2>
          <p className="font-sans text-primary-muted text-lg max-w-2xl leading-relaxed">
            These are not hypothetical scenarios. Each pattern below represents a documented intelligence vector active in 2024–2025. The incidents are real. The sources are public record.
          </p>
        </div>

        {/* Insight cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {insightCards.map((card: any, i: any) => (
            <div
              key={card.id}
              ref={(el) => { if (el) cardsRef.current[i + 1] = el; }}
              className="insight-card reveal-item rounded-sm p-6 relative overflow-hidden"
              style={{
                background: 'rgba(30, 41, 59, 0.7)',
                transitionDelay: `${i * 120}ms`,
                transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1), border-color 0.3s ease, background 0.3s ease, box-shadow 0.3s ease',
              }}
            >
              {/* Risk level stripe */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: card.color }}
              />

              {/* Card header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className="font-mono text-[8px] text-primary-muted tracking-[0.3em] block mb-1">
                    {card.id}
                  </span>
                  <span
                    className="font-mono text-[9px] font-bold tracking-[0.25em] uppercase"
                    style={{ color: card.color }}
                  >
                    {card.category}
                  </span>
                </div>
                <div
                  className="px-2 py-1 rounded-sm"
                  style={{
                    background: `${card.color}18`,
                    border: `1px solid ${card.color}40`,
                  }}
                >
                  <span
                    className="font-mono text-[8px] font-bold"
                    style={{ color: card.color }}
                  >
                    {card.riskLevel}
                  </span>
                </div>
              </div>

              {/* Stat */}
              <div className="mb-4 pb-4 border-b border-stone/40">
                <div
                  className="stat-display text-4xl md:text-5xl mb-1"
                  style={{ color: card.color }}
                >
                  {card.stat}
                </div>
                <div className="font-mono text-[9px] text-primary-muted leading-snug">
                  {card.statLabel}
                </div>
              </div>

              {/* Headline */}
              <h3 className="font-sans text-base font-semibold text-primary-white mb-3 leading-snug">
                {card.headline}
              </h3>

              {/* Body */}
              <p className="font-sans text-sm text-primary-muted leading-relaxed mb-4">
                {card.body}
              </p>

              {/* Source */}
              <div className="pt-3 border-t border-stone/30">
                <span className="font-mono text-[8px] text-primary-muted/60 tracking-widest">
                  SOURCE: {card.source}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Inline CTA after threat data */}
        <div
          ref={(el) => { if (el) cardsRef.current[insightCards.length + 1] = el; }}
          className="reveal-item mt-16 flex flex-col md:flex-row items-center justify-between gap-6 p-6 rounded-sm"
          style={{
            background: 'rgba(16, 185, 129, 0.06)',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            transition: 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)',
            transitionDelay: '400ms',
          }}
        >
          <div>
            <div className="font-mono text-[9px] text-emerald tracking-[0.3em] uppercase mb-1">
              YOUR RISK PROFILE IS SPECIFIC
            </div>
            <p className="font-sans text-primary-dim text-sm max-w-xl">
              The scenarios above are patterns. Your exposure is determined by client type, operational windows, and current intelligence context. An analysis takes 48 hours.
            </p>
          </div>
          <button
            onClick={() => document.getElementById('threat-assessment')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary px-8 py-4 rounded-sm text-[11px] whitespace-nowrap flex-shrink-0"
          >
            Request an Analysis
          </button>
        </div>
      </div>
    </section>
  );
}