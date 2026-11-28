"use client";

import React from 'react';
import { Stethoscope, UserCheck, ShieldAlert, ExternalLink } from 'lucide-react';
import { usePathname } from 'next/navigation';

export const ArchitectureNav: React.FC = () => {
  const pathname = usePathname();

  const portals = [
    {
      id: 'clinical',
      name: '1. Clinician Hub',
      role: 'Staff Workspace',
      localPort: 'http://localhost:3000',
      nextPath: '/',
      icon: Stethoscope,
      active: pathname === '/',
      badge: '3000',
      color: 'border-emerald-500/40 text-emerald-300 bg-emerald-950/60',
    },
    {
      id: 'patient',
      name: '2. Patient Portal',
      role: 'Check-in & Vitals',
      localPort: 'http://localhost:3001',
      nextPath: '/patient',
      icon: UserCheck,
      active: pathname === '/patient',
      badge: '3001',
      color: 'border-cyan-400 text-cyan-300 bg-cyan-950/60',
    },
    {
      id: 'chaos',
      name: '3. Chaos Console',
      role: 'Security Audit',
      localPort: 'http://localhost:3002',
      nextPath: '/chaos',
      icon: ShieldAlert,
      active: pathname === '/chaos',
      badge: '3002',
      color: 'border-rose-500 text-rose-300 bg-rose-950/60',
    },
  ];

  return (
    <div className="bg-[#020617] text-white px-4 py-2 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-50 text-xs shadow-md">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400" />
        <span className="font-bold tracking-tight text-white uppercase text-[11px]">
          HEALTHGUARD
        </span>
      </div>

      <nav className="flex items-center gap-1.5">
        {portals.map((p) => {
          const Icon = p.icon;
          return (
            <a
              key={p.id}
              href={p.localPort}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs transition-all border ${
                p.active
                  ? `${p.color} font-bold shadow-xs`
                  : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Icon className="w-3 h-3" />
              <span>{p.name}</span>
              <span className="text-[9px] font-mono px-1 rounded bg-slate-800 text-slate-300">
                :{p.badge}
              </span>
            </a>
          );
        })}
      </nav>
    </div>
  );
};
