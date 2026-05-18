import React from 'react';
import { Server, Cpu, Clock, AlertTriangle } from 'lucide-react';

const kpis = [
  {
    id: 'kpi-uptime',
    label: 'Platform Uptime',
    value: '99.97%',
    sub: 'Last 90 days',
    icon: Server,
    status: 'good',
  },
  {
    id: 'kpi-latency',
    label: 'Avg API Latency',
    value: '124ms',
    sub: 'p95: 380ms',
    icon: Clock,
    status: 'good',
  },
  {
    id: 'kpi-cpu',
    label: 'Compute Usage',
    value: '67%',
    sub: '12/18 cores active',
    icon: Cpu,
    status: 'warning',
  },
  {
    id: 'kpi-incidents',
    label: 'Open Incidents',
    value: '3',
    sub: '1 critical, 2 warning',
    icon: AlertTriangle,
    status: 'danger',
  },
];

const statusConfig = {
  good: { bg: 'rgba(16,185,129,0.06)', border: 'rgba(16,185,129,0.2)', icon: 'text-success', dot: 'bg-success' },
  warning: { bg: 'rgba(245,158,11,0.06)', border: 'rgba(245,158,11,0.2)', icon: 'text-warning', dot: 'bg-warning' },
  danger: { bg: 'rgba(239,68,68,0.06)', border: 'rgba(239,68,68,0.2)', icon: 'text-danger', dot: 'bg-danger' },
};

export default function AdminHealthKPIs() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {kpis.map((kpi) => {
        const cfg = statusConfig[kpi.status as keyof typeof statusConfig];
        return (
          <div
            key={kpi.id}
            className="rounded-xl p-4 border"
            style={{ background: cfg.bg, borderColor: cfg.border }}
          >
            <div className="flex items-center justify-between mb-3">
              <kpi.icon size={15} className={cfg.icon} />
              <div className={`w-2 h-2 rounded-full ${cfg.dot} ${kpi.status === 'danger' ? 'animate-pulse' : ''}`} />
            </div>
            <p className="text-[11px] font-600 uppercase tracking-wider text-muted-foreground mb-1">{kpi.label}</p>
            <p className="text-2xl font-700 tabular-nums text-foreground">{kpi.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{kpi.sub}</p>
          </div>
        );
      })}
    </div>
  );
}