'use client';
import React, { useEffect, useState } from 'react';

export default function PersistentCTABar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`persistent-cta ${visible ? 'visible' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="status-dot-emerald hidden md:block" />
          <span className="font-mono text-[10px] text-primary-muted tracking-[0.2em] uppercase">
            Fusion Intelligence Group — Confidential Analysis
          </span>
        </div>
        <button
          onClick={() => document.getElementById('threat-assessment')?.scrollIntoView({ behavior: 'smooth' })}
          className="btn-primary px-6 py-2.5 text-[10px] rounded-sm flex-shrink-0"
        >
          Request an Analysis
        </button>
      </div>
    </div>
  );
}