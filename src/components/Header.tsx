'use client';
import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToForm = () => {
    document.getElementById('threat-assessment')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 bg-slate-deep/95 backdrop-blur-md border-b border-stone/40' :'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <AppLogo
            size={28}
            iconName="CpuChipIcon"
            text="FUSION"
            className="text-emerald"
          />
          <div className="hidden md:block h-4 w-px bg-stone mx-1" />
          <span className="hidden md:block font-mono text-[9px] text-primary-muted tracking-[0.35em] uppercase">
            Strategic Intelligence
          </span>
        </div>

        {/* Nav links */}
        <div className="hidden md:flex items-center gap-10">
          {[
            { label: 'Intelligence', href: '#threat-reality' },
            { label: 'Solutions', href: '#countermeasures' },
            { label: 'Capabilities', href: '#capabilities' },
          ]?.map((item) => (
            <a
              key={item?.href}
              href={item?.href}
              className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary-muted hover:text-primary-white transition-colors duration-200"
            >
              {item?.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={scrollToForm}
          className="btn-primary px-5 py-2.5 text-[10px] rounded-sm font-mono font-bold tracking-[0.15em] uppercase"
        >
          Request Analysis
        </button>
      </div>
    </nav>
  );
}