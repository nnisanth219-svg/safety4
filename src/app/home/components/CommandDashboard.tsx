'use client';
import React, { useEffect, useRef } from 'react';

interface Agent {
  callsign: string;
  position: string;
  status: 'ACTIVE' | 'STANDBY' | 'ADVANCE';
  statusColor: string;
}

const agents: Agent[] = [
  { callsign: 'NODE-7', position: 'PRIMARY NETWORK', status: 'ACTIVE', statusColor: '#10B981' },
  { callsign: 'HUB-3', position: 'DATA SCOUT', status: 'ADVANCE', statusColor: '#10B981' },
  { callsign: 'CORE-1', position: 'BACKEND SECURITY', status: 'ACTIVE', statusColor: '#10B981' },
  { callsign: 'LINK-9', position: 'COUNTER-INTRUSION', status: 'ACTIVE', statusColor: '#10B981' },
  { callsign: 'SYNC-5', position: 'SYSTEMS / RESPONSE', status: 'STANDBY', statusColor: '#94A3B8' },
  { callsign: '[CLASSIFIED]', position: '████████████', status: 'ACTIVE', statusColor: '#10B981' },
];

const waypoints = [
  { id: 'NODE-01', label: 'ORIGIN', x: 12, y: 72, status: 'CLEARED', color: '#10B981' },
  { id: 'NODE-02', label: 'CHECKPOINT ALPHA', x: 28, y: 48, status: 'CLEARED', color: '#10B981' },
  { id: 'NODE-03', label: 'INTERCHANGE', x: 48, y: 38, status: 'ACTIVE', color: '#10B981' },
  { id: 'NODE-04', label: 'ALT ROUTE NODE', x: 65, y: 55, status: 'PENDING', color: '#94A3B8' },
  { id: 'NODE-05', label: 'DESTINATION', x: 85, y: 30, status: 'PENDING', color: '#94A3B8' },
];

const itinerary = [
  { time: '06:45', event: 'CLIENT DEPARTS FACILITY', status: 'CONFIRMED', zone: 'ZONE A' },
  { time: '07:12', event: 'CHECKPOINT ALPHA TRANSIT', status: 'CONFIRMED', zone: 'ZONE A' },
  { time: '07:38', event: 'INTERCHANGE — ACTIVE', status: 'ACTIVE', zone: 'ZONE B' },
  { time: '08:15', event: 'ALTERNATE ROUTE EVAL', status: 'PENDING', zone: 'ZONE B' },
  { time: '08:52', event: 'DESTINATION ARRIVAL', status: 'PENDING', zone: 'ZONE C' },
];

const threatZones = [
  { zone: 'ZONE A', level: 'CLEAR', color: '#10B981', value: 12 },
  { zone: 'ZONE B', level: 'ELEVATED', color: '#10B981', value: 67 },
  { zone: 'ZONE C', level: 'MONITOR', color: '#F59E0B', value: 41 },
];

export default function CommandDashboard() {
  const timeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const tick = () => {
      if (timeRef.current) {
        const now = new Date();
        timeRef.current.textContent = now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        });
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="command-panel w-full overflow-hidden" style={{ background: 'rgba(15, 23, 42, 0.95)' }}>
      {/* Dashboard Header Bar */}
      <div
        className="flex items-center justify-between px-4 py-2.5 border-b"
        style={{ borderColor: 'rgba(71, 85, 105, 0.8)', background: 'rgba(30, 41, 59, 0.9)' }}
      >
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-status-rose opacity-80" />
            <div className="w-2.5 h-2.5 rounded-full bg-status-amber opacity-80" />
            <div className="w-2.5 h-2.5 rounded-full bg-status-emerald opacity-80" />
          </div>
          <span className="font-mono text-[10px] text-primary-muted tracking-widest uppercase">
            FUSION OPS // COMMAND INTERFACE v4.2
          </span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="status-dot-emerald" />
            <span className="font-mono text-[9px] text-emerald tracking-widest">ENCRYPTED</span>
          </div>
          <span className="font-mono text-[10px] text-emerald tracking-widest">
            <span ref={timeRef}>07:38:22</span>
          </span>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-12 gap-0" style={{ minHeight: '480px' }}>

        {/* LEFT: Route Map Panel */}
        <div
          className="col-span-12 md:col-span-5 border-r p-4 relative"
          style={{ borderColor: 'rgba(58, 69, 83, 0.5)' }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[9px] text-primary-muted tracking-[0.3em] uppercase">
              NETWORK ROUTE // REAL-TIME
            </span>
            <div className="flex items-center gap-1.5">
              <div className="status-dot-amber" />
              <span className="font-mono text-[9px] text-emerald">ZONE B ACTIVE</span>
            </div>
          </div>

          {/* SVG Route Map */}
          <div
            className="relative w-full rounded-sm overflow-hidden"
            style={{
              height: '220px',
              background: 'rgba(30, 41, 59, 0.8)',
              border: '1px solid rgba(71, 85, 105, 0.4)',
            }}
          >
            {/* Grid lines */}
            <svg
              className="absolute inset-0 w-full h-full opacity-20"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {[10, 20, 30, 40, 50, 60, 70, 80, 90].map((v) => (
                <React.Fragment key={v}>
                  <line x1={v} y1="0" x2={v} y2="100" stroke="#64748B" strokeWidth="0.5" />
                  <line x1="0" y1={v} x2="100" y2={v} stroke="#64748B" strokeWidth="0.5" />
                </React.Fragment>
              ))}
            </svg>

            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {/* Alternate route (dashed) */}
              <path
                d="M12,72 Q20,60 28,48 Q38,35 55,45 Q70,55 85,30"
                fill="none"
                stroke="rgba(71, 85, 105, 0.5)"
                strokeWidth="1"
                strokeDasharray="2,3"
              />
              {/* Primary route */}
              <path
                d="M12,72 Q20,60 28,48 Q40,38 48,38 Q60,38 65,55 Q72,48 85,30"
                fill="none"
                stroke="#10B981"
                strokeWidth="1.5"
                className="route-line"
              />
              {/* Network position indicator */}
              <circle cx="48" cy="38" r="3" fill="#10B981" opacity="0.9" />
              <circle cx="48" cy="38" r="6" fill="none" stroke="#10B981" strokeWidth="0.8" className="waypoint-ping" />

              {/* Waypoints */}
              {waypoints.map((wp) => (
                <g key={wp.id}>
                  <circle cx={wp.x} cy={wp.y} r="2.5" fill={wp.color} opacity="0.9" />
                  {wp.status === 'ACTIVE' && (
                    <circle cx={wp.x} cy={wp.y} r="5" fill="none" stroke={wp.color} strokeWidth="0.8" className="waypoint-ping" />
                  )}
                </g>
              ))}

              {/* Zone overlays */}
              <rect x="0" y="55" width="38" height="45" fill="rgba(16, 185, 129, 0.04)" />
              <rect x="38" y="25" width="35" height="75" fill="rgba(16, 185, 129, 0.06)" />
              <rect x="73" y="15" width="27" height="85" fill="rgba(245, 158, 11, 0.05)" />
            </svg>

            {/* Zone labels */}
            <div className="absolute bottom-2 left-2 font-mono text-[7px] text-emerald opacity-60">ZONE A</div>
            <div className="absolute bottom-2 left-[42%] font-mono text-[7px] text-emerald opacity-60">ZONE B</div>
            <div className="absolute bottom-2 right-2 font-mono text-[7px] text-status-amber opacity-60">ZONE C</div>

            {/* Motorcade label */}
            <div
              className="absolute font-mono text-[8px] text-emerald"
              style={{ left: '44%', top: '28%' }}
            >
              ▶ NETWORK
            </div>
          </div>

          {/* Waypoint List */}
          <div className="mt-3 space-y-1">
            {waypoints.map((wp) => (
              <div key={wp.id} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: wp.color }} />
                <span className="font-mono text-[8px] text-primary-muted">{wp.id}</span>
                <span className="font-mono text-[8px] text-primary-dim flex-1">{wp.label}</span>
                <span className="font-mono text-[8px]" style={{ color: wp.color }}>{wp.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CENTER: Itinerary Timeline */}
        <div
          className="col-span-12 md:col-span-4 border-r p-4"
          style={{ borderColor: 'rgba(58, 69, 83, 0.5)' }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[9px] text-primary-muted tracking-[0.3em] uppercase">
              CLIENT ITINERARY
            </span>
            <span className="font-mono text-[9px] text-emerald">OP: APEX</span>
          </div>

          <div className="space-y-2">
            {itinerary.map((item, i) => (
              <div
                key={i}
                className="flex gap-3 p-2 rounded-sm"
                style={{
                  background: item.status === 'ACTIVE' ?'rgba(16, 185, 129, 0.08)' :'rgba(51, 65, 85, 0.4)',
                  border: item.status === 'ACTIVE' ?'1px solid rgba(16, 185, 129, 0.3)' :'1px solid rgba(71, 85, 105, 0.3)',
                }}
              >
                <span
                  className="font-mono text-[9px] w-10 flex-shrink-0"
                  style={{ color: item.status === 'ACTIVE' ? '#10B981' : '#94A3B8' }}
                >
                  {item.time}
                </span>
                <div className="flex-1 min-w-0">
                  <div
                    className="font-mono text-[8px] truncate"
                    style={{
                      color: item.status === 'CONFIRMED' ?'#10B981'
                        : item.status === 'ACTIVE' ?'#10B981' :'#94A3B8',
                    }}
                  >
                    {item.event}
                  </div>
                  <div className="font-mono text-[7px] text-primary-muted mt-0.5">{item.zone}</div>
                </div>
                <div className="flex-shrink-0">
                  {item.status === 'CONFIRMED' && (
                    <span className="font-mono text-[7px] text-emerald">✓</span>
                  )}
                  {item.status === 'ACTIVE' && (
                    <span className="font-mono text-[7px] text-emerald emerald-pulse">●</span>
                  )}
                  {item.status === 'PENDING' && (
                    <span className="font-mono text-[7px] text-primary-muted">○</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Threat Zone Meters */}
          <div className="mt-4 pt-3 border-t" style={{ borderColor: 'rgba(71, 85, 105, 0.4)' }}>
            <span className="font-mono text-[9px] text-primary-muted tracking-[0.3em] uppercase block mb-2">
              RISK LEVELS
            </span>
            {threatZones.map((tz) => (
              <div key={tz.zone} className="mb-2">
                <div className="flex justify-between mb-1">
                  <span className="font-mono text-[8px] text-primary-muted">{tz.zone}</span>
                  <span className="font-mono text-[8px]" style={{ color: tz.color }}>{tz.level}</span>
                </div>
                <div
                  className="h-1 rounded-full overflow-hidden"
                  style={{ background: 'rgba(71, 85, 105, 0.4)' }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: `${tz.value}%`,
                      background: tz.color,
                      boxShadow: `0 0 6px ${tz.color}`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Agent Deployment Grid */}
        <div className="col-span-12 md:col-span-3 p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[9px] text-primary-muted tracking-[0.3em] uppercase">
              NODE GRID
            </span>
            <span className="font-mono text-[9px] text-emerald">6 / 6 ONLINE</span>
          </div>

          <div className="space-y-1.5">
            {agents.map((agent, i) => (
              <div
                key={i}
                className="flex items-center gap-2 p-2 rounded-sm"
                style={{
                  background: 'rgba(51, 65, 85, 0.5)',
                  border: '1px solid rgba(71, 85, 105, 0.3)',
                }}
              >
                <div
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{
                    background: agent.statusColor,
                    boxShadow: `0 0 4px ${agent.statusColor}`,
                  }}
                />
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-[8px] text-primary-white">{agent.callsign}</div>
                  <div className="font-mono text-[7px] text-primary-muted truncate">{agent.position}</div>
                </div>
                <span
                  className="font-mono text-[7px] flex-shrink-0"
                  style={{ color: agent.statusColor }}
                >
                  {agent.status}
                </span>
              </div>
            ))}
          </div>

          {/* Secure communications indicator */}
          <div
            className="mt-3 p-2 rounded-sm"
            style={{
              background: 'rgba(16, 185, 129, 0.05)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
            }}
          >
            <div className="flex items-center gap-1.5 mb-1">
              <div className="status-dot-emerald" style={{ width: 5, height: 5 }} />
              <span className="font-mono text-[8px] text-emerald">COMMS SECURE</span>
            </div>
            <div className="font-mono text-[7px] text-primary-muted">
              AES-256 // CHANNEL: ████████
            </div>
            <div className="font-mono text-[7px] text-primary-muted mt-0.5">
              FREQ: ██.███ MHz
            </div>
          </div>

          {/* System status */}
          <div className="mt-3 space-y-1">
            {[
              { label: 'ADVANCE RECON', value: 'COMPLETE' },
              { label: 'MED RESPONSE', value: 'STAGED' },
              { label: 'EXTRACT ROUTE', value: 'LOCKED' },
            ].map((s) => (
              <div key={s.label} className="flex justify-between">
                <span className="font-mono text-[7px] text-secure-muted">{s.label}</span>
                <span className="font-mono text-[7px] text-threat-green">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dashboard Footer Bar */}
      <div
        className="flex items-center justify-between px-4 py-2 border-t"
        style={{ borderColor: 'rgba(58, 69, 83, 0.5)', background: 'rgba(6, 18, 32, 0.8)' }}
      >
        <div className="flex items-center gap-6">
          <span className="font-mono text-[8px] text-secure-muted">SYS: NOMINAL</span>
          <span className="font-mono text-[8px] text-secure-muted">PRINCIPAL: SECURED</span>
          <span className="font-mono text-[8px] text-secure-muted">OP STATUS: ACTIVE</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="threat-dot-green" style={{ width: 5, height: 5 }} />
          <span className="font-mono text-[8px] text-secure-muted">ALL SYSTEMS OPERATIONAL</span>
        </div>
      </div>
    </div>
  );
}