'use client';
import React, { useState } from 'react';
import { Calendar, Download, RefreshCw, ChevronDown } from 'lucide-react';

const dateRanges = [
  { id: 'range-7d', label: 'Last 7 days' },
  { id: 'range-30d', label: 'Last 30 days' },
  { id: 'range-90d', label: 'Last 90 days' },
  { id: 'range-custom', label: 'Custom range' },
];

const workspaces = [
  { id: 'ws-all', label: 'All Workspaces' },
  { id: 'ws-acme', label: 'Acme Corp' },
  { id: 'ws-design', label: 'Design Studio' },
  { id: 'ws-eng', label: 'Engineering' },
];

export default function AnalyticsHeader() {
  const [selectedRange, setSelectedRange] = useState(dateRanges?.[1]);
  const [selectedWorkspace, setSelectedWorkspace] = useState(workspaces?.[0]);
  const [showRangePicker, setShowRangePicker] = useState(false);
  const [showWsPicker, setShowWsPicker] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200);
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-700 text-foreground tracking-tight">Analytics</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Platform health, AI usage, and team productivity
          <span className="ml-2 text-xs text-muted-foreground/60">
            · Updated 2 min ago
          </span>
        </p>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        {/* Workspace Picker */}
        <div className="relative">
          <button
            onClick={() => { setShowWsPicker(!showWsPicker); setShowRangePicker(false); }}
            className="flex items-center gap-1.5 px-3 py-2 text-sm text-foreground bg-card border border-border rounded-lg hover:bg-muted transition-colors"
          >
            <span>{selectedWorkspace?.label}</span>
            <ChevronDown size={13} className="text-muted-foreground" />
          </button>
          {showWsPicker && (
            <div className="absolute right-0 top-full mt-1 z-50 card-elevated shadow-modal min-w-[160px] py-1 animate-scale-in">
              {workspaces?.map((ws) => (
                <button
                  key={ws?.id}
                  onClick={() => { setSelectedWorkspace(ws); setShowWsPicker(false); }}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-muted transition-colors text-foreground"
                >
                  {ws?.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Date Range Picker */}
        <div className="relative">
          <button
            onClick={() => { setShowRangePicker(!showRangePicker); setShowWsPicker(false); }}
            className="flex items-center gap-1.5 px-3 py-2 text-sm text-foreground bg-card border border-border rounded-lg hover:bg-muted transition-colors"
          >
            <Calendar size={13} className="text-muted-foreground" />
            <span>{selectedRange?.label}</span>
            <ChevronDown size={13} className="text-muted-foreground" />
          </button>
          {showRangePicker && (
            <div className="absolute right-0 top-full mt-1 z-50 card-elevated shadow-modal min-w-[160px] py-1 animate-scale-in">
              {dateRanges?.map((r) => (
                <button
                  key={r?.id}
                  onClick={() => { setSelectedRange(r); setShowRangePicker(false); }}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-muted transition-colors text-foreground"
                >
                  {r?.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={handleRefresh}
          className="p-2 bg-card border border-border rounded-lg hover:bg-muted transition-colors"
          title="Refresh data"
        >
          <RefreshCw size={14} className={`text-muted-foreground ${refreshing ? 'animate-spin' : ''}`} />
        </button>

        <button className="flex items-center gap-1.5 px-3 py-2 text-sm font-500 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors active:scale-95">
          <Download size={13} />
          Export
        </button>
      </div>
    </div>
  );
}