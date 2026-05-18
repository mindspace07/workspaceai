'use client';
import React, { useState } from 'react';
import dynamic from 'next/dynamic';

const TokenBurnChart = dynamic(() => import('./charts/TokenBurnChart'), { ssr: false });
const DocVelocityChart = dynamic(() => import('./charts/DocVelocityChart'), { ssr: false });
const ActiveUsersChart = dynamic(() => import('./charts/ActiveUsersChart'), { ssr: false });
const AIFeaturesPieChart = dynamic(() => import('./charts/AIFeaturesPieChart'), { ssr: false });

export default function AnalyticsCharts() {
  const [activeTab, setActiveTab] = useState<'tokens' | 'docs' | 'users'>('tokens');

  const tabs = [
    { id: 'tokens' as const, label: 'AI Token Burn' },
    { id: 'docs' as const, label: 'Doc Velocity' },
    { id: 'users' as const, label: 'Active Users' },
  ];

  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 2xl:grid-cols-3 gap-6">
      {/* Primary chart — tabbed, spans 2 cols */}
      <div className="xl:col-span-2 2xl:col-span-2 card-elevated p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-600 text-foreground">Platform Trends</h3>
            <p className="text-xs text-muted-foreground mt-0.5">30-day rolling window</p>
          </div>
          <div className="flex items-center gap-1 bg-muted rounded-lg p-1">
            {tabs.map((tab) => (
              <button
                key={`chart-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-500 rounded-md transition-all duration-150 ${
                  activeTab === tab.id
                    ? 'bg-card text-foreground shadow-card'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
        <div className="h-[220px]">
          {activeTab === 'tokens' && <TokenBurnChart />}
          {activeTab === 'docs' && <DocVelocityChart />}
          {activeTab === 'users' && <ActiveUsersChart />}
        </div>
      </div>

      {/* AI Features breakdown */}
      <div className="card-elevated p-5">
        <div className="mb-4">
          <h3 className="text-sm font-600 text-foreground">AI Feature Usage</h3>
          <p className="text-xs text-muted-foreground mt-0.5">This month by request type</p>
        </div>
        <div className="h-[180px]">
          <AIFeaturesPieChart />
        </div>
        <div className="mt-3 space-y-2">
          {[
            { label: 'Chat Assistant', pct: 38, color: 'var(--primary)' },
            { label: 'Doc Summarize', pct: 24, color: 'var(--accent)' },
            { label: 'Smart Rewrite', pct: 18, color: 'var(--success)' },
            { label: 'Task Gen', pct: 12, color: 'var(--warning)' },
            { label: 'Knowledge Q&A', pct: 8, color: 'var(--muted-foreground)' },
          ].map((item) => (
            <div key={`feature-${item.label}`} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full shrink-0" style={{ background: item.color }} />
                <span className="text-muted-foreground">{item.label}</span>
              </div>
              <span className="font-600 tabular-nums text-foreground">{item.pct}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}