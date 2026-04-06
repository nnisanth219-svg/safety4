'use client';
import React from 'react';

const items = [
  'PATTERN RECOGNITION',
  '●',
  'NETWORK ANALYSIS',
  '●',
  'PREDICTIVE MODELING',
  '●',
  'DATA SYNTHESIS',
  '●',
  'SECURE COMMUNICATIONS',
  '●',
  'REAL-TIME MONITORING',
  '●',
  'THREAT DETECTION',
  '●',
  'INTELLIGENCE GATHERING',
  '●',
];

export default function MarqueeBar() {
  return (
    <div
      className="relative overflow-hidden py-4 border-y"
      style={{ borderColor: 'rgba(71, 85, 105, 0.4)', background: 'rgba(15, 23, 42, 0.8)' }}
    >
      <div className="flex whitespace-nowrap marquee-track">
        {[...items, ...items]?.map((item, i) => (
          <span
            key={i}
            className="font-mono text-[10px] tracking-[0.3em] uppercase mx-6"
            style={{ color: item === '●' ? '#10B981' : 'rgba(100, 116, 139, 0.6)' }}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}