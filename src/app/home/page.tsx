'use client';
import React, { useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CommandDashboard from './components/CommandDashboard';
import ThreatRealitySection from './components/ThreatRealitySection';
import CountermeasuresSection from './components/CountermeasuresSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import ThreatAssessmentForm from './components/ThreatAssessmentForm';
import MarqueeBar from './components/MarqueeBar';
import PersistentCTABar from './components/PersistentCTABar';


export default function HomePage() {
  const blobRef1 = useRef<HTMLDivElement>(null);
  const blobRef2 = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);

  // Cursor-reactive parallax on hero
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const mx = (e.clientX - cx) / cx;
      const my = (e.clientY - cy) / cy;

      if (blobRef1.current) {
        blobRef1.current.style.transform = `translate(${mx * 40}px, ${my * 40}px)`;
      }
      if (blobRef2.current) {
        blobRef2.current.style.transform = `translate(${mx * -25}px, ${my * -25}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Hero entrance animation
  useEffect(() => {
    const elements = document.querySelectorAll('.hero-entrance');
    elements.forEach((el, i) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = '0';
      htmlEl.style.transform = 'translateY(32px)';
      setTimeout(() => {
        htmlEl.style.transition = `opacity 1s cubic-bezier(0.16,1,0.3,1) ${i * 150}ms, transform 1s cubic-bezier(0.16,1,0.3,1) ${i * 150}ms`;
        htmlEl.style.opacity = '1';
        htmlEl.style.transform = 'translateY(0)';
      }, 100);
    });
  }, []);

  return (
    <div className="relative min-h-screen" style={{ background: 'var(--slate-deep)', paddingBottom: '80px' }}>
      {/* Overlays */}
      <div className="scanlines-overlay" />
      <div className="noise-overlay" />

      <Header />

      {/* ─── HERO SECTION ─── */}
      <section
        className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 px-6 overflow-hidden"
        style={{ background: 'linear-gradient(180deg, var(--slate-mid) 0%, var(--slate-deep) 60%, var(--slate-surface) 100%)' }}
      >
        {/* Grid background */}
        <div
          className="absolute inset-0 grid-bg opacity-30"
          style={{ backgroundSize: '40px 40px' }}
        />

        {/* Parallax depth blobs */}
        <div
          ref={blobRef1}
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full parallax-blob"
          style={{
            background: 'radial-gradient(ellipse, rgba(16,185,129,0.08) 0%, rgba(16,185,129,0.02) 40%, transparent 70%)',
            filter: 'blur(80px)',
            transition: 'transform 1.2s cubic-bezier(0.16,1,0.3,1)',
          }}
        />
        <div
          ref={blobRef2}
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full parallax-blob"
          style={{
            background: 'radial-gradient(ellipse, rgba(30,41,59,0.6) 0%, transparent 70%)',
            filter: 'blur(100px)',
            transition: 'transform 1.5s cubic-bezier(0.16,1,0.3,1)',
          }}
        />

        {/* Diagonal accent line */}
        <div
          className="absolute top-0 right-0 w-px h-full opacity-20"
          style={{
            background: 'linear-gradient(180deg, transparent 0%, var(--emerald) 50%, transparent 100%)',
            right: '20%',
          }}
        />

        <div className="max-w-7xl mx-auto w-full relative z-10">
          {/* Status badge */}
          <div className="hero-entrance mb-8 flex items-center gap-3">
            <div
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-sm"
              style={{
                background: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
              }}
            >
              <div className="status-dot-emerald" style={{ width: 6, height: 6 }} />
              <span className="font-mono text-[9px] text-emerald tracking-[0.3em] uppercase font-bold">
                FUSION OPS // SYSTEM ONLINE
              </span>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <span className="font-mono text-[9px] text-primary-muted">ACTIVE NODES:</span>
              <span className="font-mono text-[9px] text-emerald">14</span>
              <span className="font-mono text-[9px] text-primary-muted mx-2">|</span>
              <span className="font-mono text-[9px] text-primary-muted">ZONES MONITORED:</span>
              <span className="font-mono text-[9px] text-emerald">7</span>
            </div>
          </div>

          {/* Headline */}
          <div className="hero-entrance mb-6 max-w-4xl" ref={heroContentRef}>
            <h1 className="font-sans font-bold leading-[1.0] tracking-tight text-primary-white">
              <span
                className="block"
                style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)' }}
              >
                Intelligence at
              </span>
              <span
                className="block text-emerald"
                style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)' }}
              >
                the speed of thought.
              </span>
            </h1>
          </div>

          {/* Subheadline */}
          <div className="hero-entrance mb-10 max-w-2xl">
            <p className="font-sans text-lg md:text-xl text-primary-muted leading-relaxed">
              Fusion delivers real-time operational intelligence and strategic insights for complex environments. The dashboard below displays live network activity — not a simulation.
            </p>
          </div>

          {/* CTA row */}
          <div className="hero-entrance flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-16">
            <button
              onClick={() => document.getElementById('threat-assessment')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary px-8 py-4 rounded-sm text-[11px]"
            >
              Request Analysis
            </button>
            <a
              href="#threat-reality"
              className="flex items-center gap-3 group"
            >
              <div
                className="w-10 h-px transition-all duration-300 group-hover:w-16"
                style={{ background: 'rgba(100, 116, 139, 0.6)' }}
              />
              <span className="font-mono text-[10px] text-primary-muted group-hover:text-primary-white transition-colors tracking-[0.25em] uppercase">
                View intelligence data
              </span>
            </a>
          </div>

          {/* Command Dashboard */}
          <div className="hero-entrance w-full">
            {/* Dashboard label */}
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-[9px] text-primary-muted tracking-[0.3em] uppercase">
                LIVE OPERATIONAL INTERFACE // NODE: APEX // CLASSIFICATION: CONFIDENTIAL
              </span>
              <div className="flex-1 h-px bg-stone/30 max-w-xs" />
              <div className="flex items-center gap-1.5">
                <div className="status-dot-amber" style={{ width: 5, height: 5 }} />
                <span className="font-mono text-[9px] text-emerald">ZONE B ACTIVE</span>
              </div>
            </div>

            <div
              className="rounded-sm overflow-hidden"
              style={{
                boxShadow: '0 0 60px rgba(0,0,0,0.5), 0 0 120px rgba(16,185,129,0.04)',
                border: '1px solid rgba(71, 85, 105, 0.6)',
              }}
            >
              <CommandDashboard />
            </div>

            {/* Classification footer */}
            <div className="flex items-center justify-between mt-2 px-1">
              <span className="font-mono text-[8px] text-primary-muted/40 tracking-widest">
                ALL CLIENT DATA ENCRYPTED // IDENTIFIERS ANONYMIZED // ROUTES SECURED
              </span>
              <span className="font-mono text-[8px] text-primary-muted/40 tracking-widest">
                FUSION-APEX-{new Date().getFullYear()}
              </span>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="font-mono text-[8px] text-primary-muted/40 tracking-[0.5em] uppercase">
            SCROLL
          </span>
          <div
            className="w-px h-10 relative overflow-hidden"
            style={{ background: 'rgba(71, 85, 105, 0.3)' }}
          >
            <div
              className="absolute top-0 left-0 w-full h-1/2 bg-emerald"
              style={{
                animation: 'scroll-bar-anim 1.5s ease-in-out infinite',
              }}
            />
          </div>
        </div>
      </section>

      {/* ─── MARQUEE ─── */}
      <MarqueeBar />

      {/* ─── THREAT REALITY ─── */}
      <ThreatRealitySection />

      {/* ─── COUNTERMEASURES ─── */}
      <CountermeasuresSection />

      {/* ─── CAPABILITIES / STATS ─── */}
      <CapabilitiesSection />

      {/* ─── THREAT ASSESSMENT FORM ─── */}
      <ThreatAssessmentForm />

      {/* ─── FOOTER ─── */}
      <Footer />

      {/* ─── PERSISTENT CTA BAR ─── */}
      <PersistentCTABar />

      <style jsx>{`
        @keyframes scroll-bar-anim {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(200%); }
        }
      `}</style>
    </div>
  );
}