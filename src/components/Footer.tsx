import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-stone/40 py-8 px-6 bg-slate-deep">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo + copyright */}
        <div className="flex items-center gap-6">
          <AppLogo size={20} iconName="CpuChipIcon" text="FUSION" className="text-emerald" />
          <span className="font-mono text-[11px] text-primary-muted">
            © 2026 Fusion Intelligence Group. All rights reserved.
          </span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-8">
          {['Privacy Policy', 'Terms', 'Security', 'Contact']?.map((link) => (
            <a
              key={link}
              href="#"
              className="font-mono text-[11px] text-primary-muted hover:text-primary-white transition-colors duration-200 font-medium"
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}