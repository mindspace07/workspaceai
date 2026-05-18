'use client';
import React from 'react';
import { TrendingUp, TrendingDown, Minus, Bot, Users, FileText, CheckCircle, MessageSquare, Database, AlertTriangle } from 'lucide-react';

// Plan: 6 cards → grid-cols-4 → row 1: hero (spans 2) + 2 regular, row 2: 3 regular cards
// Hero: AI Tokens Used (most critical for cost) spans 2 cols

interface KpiCardProps {
  title: string;
  value: string;
  subValue?: string;
  trend?: number;
  trendLabel?: string;
  icon: React.ReactNode;
  accent: 'primary' | 'accent' | 'success' | 'warning' | 'danger';
  alert?: boolean;
  sparkData?: number[];
  hero?: boolean;
  extraContent?: React.ReactNode;
}

const accentMap = {
  primary: { bg: 'rgba(124,58,237,0.08)', icon: 'text-primary', border: 'rgba(124,58,237,0.2)' },
  accent: { bg: 'rgba(6,182,212,0.08)', icon: 'text-accent', border: 'rgba(6,182,212,0.2)' },
  success: { bg: 'rgba(16,185,129,0.08)', icon: 'text-success', border: 'rgba(16,185,129,0.2)' },
  warning: { bg: 'rgba(245,158,11,0.08)', icon: 'text-warning', border: 'rgba(245,158,11,0.2)' },
  danger: { bg: 'rgba(239,68,68,0.08)', icon: 'text-danger', border: 'rgba(239,68,68,0.2)' },
};

function MiniSparkline({ data, accent }: { data: number[]; accent: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const h = 32;
  const w = 80;
  const step = w / (data.length - 1);
  const points = data.map((v, i) => `${i * step},${h - ((v - min) / range) * h}`).join(' ');
  const colorMap: Record<string, string> = {
    primary: 'var(--primary)',
    accent: 'var(--accent)',
    success: 'var(--success)',
    warning: 'var(--warning)',
    danger: 'var(--danger)',
  };
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="opacity-70">
      <polyline points={points} fill="none" stroke={colorMap[accent] || 'var(--primary)'} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

function KpiCard({ title, value, subValue, trend, trendLabel, icon, accent, alert, sparkData, hero, extraContent }: KpiCardProps) {
  const colors = accentMap[accent];
  return (
    <div
      className={`relative rounded-xl p-5 border transition-all duration-200 hover:shadow-card-hover group ${hero ? 'row-span-1' : ''}`}
      style={{
        background: alert ? 'rgba(239,68,68,0.06)' : colors.bg,
        borderColor: alert ? 'rgba(239,68,68,0.3)' : colors.border,
      }}
    >
      {alert && (
        <div className="absolute top-3 right-3">
          <AlertTriangle size={14} className="text-danger" />
        </div>
      )}
      <div className="flex items-start justify-between mb-3">
        <div
          className={`p-2 rounded-lg ${colors.icon}`}
          style={{ background: 'rgba(255,255,255,0.05)' }}
        >
          {icon}
        </div>
        {sparkData && <MiniSparkline data={sparkData} accent={accent} />}
      </div>
      <p className="text-[11px] font-600 uppercase tracking-wider text-muted-foreground mb-1">{title}</p>
      <p className={`tabular-nums font-700 text-foreground ${hero ? 'text-metric' : 'text-metric-sm'} leading-none`}>
        {value}
      </p>
      {subValue && <p className="text-xs text-muted-foreground mt-1">{subValue}</p>}
      {(trend !== undefined || trendLabel) && (
        <div className="flex items-center gap-1 mt-2">
          {trend !== undefined && (
            <>
              {trend > 0 ? (
                <TrendingUp size={12} className="text-success" />
              ) : trend < 0 ? (
                <TrendingDown size={12} className="text-danger" />
              ) : (
                <Minus size={12} className="text-muted-foreground" />
              )}
              <span className={`text-xs font-600 tabular-nums ${trend > 0 ? 'text-success' : trend < 0 ? 'text-danger' : 'text-muted-foreground'}`}>
                {trend > 0 ? '+' : ''}{trend}%
              </span>
            </>
          )}
          {trendLabel && <span className="text-xs text-muted-foreground">{trendLabel}</span>}
        </div>
      )}
      {extraContent}
    </div>
  );
}

// Token usage progress bar
function TokenUsageBar({ used, total }: { used: number; total: number }) {
  const pct = Math.round((used / total) * 100);
  const color = pct > 85 ? 'var(--danger)' : pct > 65 ? 'var(--warning)' : 'var(--primary)';
  return (
    <div className="mt-3">
      <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
        <span>{used.toLocaleString()} tokens used</span>
        <span className={pct > 85 ? 'text-danger font-600' : ''}>{pct}% of quota</span>
      </div>
      <div className="progress-bar-track h-1.5">
        <div className="progress-bar-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

const kpiData = [
  {
    id: 'kpi-ai-tokens',
    title: 'AI Tokens Used',
    value: '2.84M',
    subValue: 'of 3.2M monthly quota',
    trend: 14,
    trendLabel: 'vs last month',
    icon: <Bot size={16} />,
    accent: 'warning' as const,
    alert: true,
    sparkData: [120, 180, 145, 210, 195, 280, 310, 270, 320, 350, 390, 420],
    hero: true,
    extraContent: <TokenUsageBar used={2840000} total={3200000} />,
  },
  {
    id: 'kpi-active-users',
    title: 'Monthly Active Users',
    value: '1,247',
    subValue: '89 online now',
    trend: 8,
    trendLabel: 'vs last month',
    icon: <Users size={16} />,
    accent: 'accent' as const,
    sparkData: [900, 950, 1020, 980, 1100, 1050, 1180, 1220, 1190, 1247],
  },
  {
    id: 'kpi-docs',
    title: 'Documents Created',
    value: '3,891',
    subValue: '+127 this week',
    trend: 22,
    trendLabel: 'vs last month',
    icon: <FileText size={16} />,
    accent: 'primary' as const,
    sparkData: [280, 310, 295, 340, 360, 320, 380, 410, 395, 430],
  },
  {
    id: 'kpi-tasks',
    title: 'Task Completion Rate',
    value: '73.4%',
    subValue: '1,204 of 1,641 tasks',
    trend: -4,
    trendLabel: 'vs last month',
    icon: <CheckCircle size={16} />,
    accent: 'danger' as const,
    alert: false,
    sparkData: [82, 79, 81, 76, 74, 77, 73, 71, 74, 73],
  },
  {
    id: 'kpi-messages',
    title: 'Messages Sent',
    value: '48.2K',
    subValue: 'across 24 channels',
    trend: 5,
    trendLabel: 'vs last month',
    icon: <MessageSquare size={16} />,
    accent: 'success' as const,
    sparkData: [3200, 3800, 3500, 4100, 4400, 3900, 4600, 4800, 4500, 5100],
  },
  {
    id: 'kpi-kb',
    title: 'Knowledge Base',
    value: '892 docs',
    subValue: '14.3 GB indexed',
    trend: 31,
    trendLabel: 'vs last month',
    icon: <Database size={16} />,
    accent: 'accent' as const,
    sparkData: [410, 490, 530, 580, 640, 680, 720, 770, 830, 892],
  },
];

export default function AnalyticsBentoGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4 gap-4 mb-6">
      {/* Row 1: Hero (spans 2 cols) + 2 regular */}
      <div className="lg:col-span-2 2xl:col-span-2">
        <KpiCard {...kpiData[0]} />
      </div>
      <KpiCard {...kpiData[1]} />
      <KpiCard {...kpiData[2]} />
      {/* Row 2: 3 regular cards — last one spans 2 to fill row */}
      <KpiCard {...kpiData[3]} />
      <KpiCard {...kpiData[4]} />
      <div className="lg:col-span-2 2xl:col-span-2">
        <KpiCard {...kpiData[5]} />
      </div>
    </div>
  );
}