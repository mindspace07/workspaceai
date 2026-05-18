'use client';
import React, { useState } from 'react';
import { Bot, AlertTriangle, Save, Loader2, ChevronDown, ChevronUp } from 'lucide-react';
import { toast } from 'sonner';

interface QuotaEntry {
  id: string;
  workspace: string;
  initials: string;
  color: string;
  plan: string;
  tokensUsed: number;
  tokensQuota: number;
  ragQueries: number;
  streamingSessions: number;
  model: string;
  resetDate: string;
  overageEnabled: boolean;
}

const quotaData: QuotaEntry[] = [
  { id: 'quota-ws-001', workspace: 'Acme Corp', initials: 'AC', color: 'bg-primary', plan: 'Enterprise', tokensUsed: 1840000, tokensQuota: 2000000, ragQueries: 4521, streamingSessions: 1234, model: 'GPT-4o', resetDate: 'Jun 1, 2026', overageEnabled: true },
  { id: 'quota-ws-002', workspace: 'Design Studio', initials: 'DS', color: 'bg-accent', plan: 'Business', tokensUsed: 680000, tokensQuota: 800000, ragQueries: 1892, streamingSessions: 456, model: 'GPT-4o mini', resetDate: 'Jun 1, 2026', overageEnabled: false },
  { id: 'quota-ws-003', workspace: 'Engineering', initials: 'EG', color: 'bg-success', plan: 'Pro', tokensUsed: 312000, tokensQuota: 400000, ragQueries: 987, streamingSessions: 312, model: 'GPT-4o mini', resetDate: 'Jun 1, 2026', overageEnabled: false },
  { id: 'quota-ws-004', workspace: 'Marketing Hub', initials: 'MH', color: 'bg-warning', plan: 'Pro', tokensUsed: 89000, tokensQuota: 100000, ragQueries: 234, streamingSessions: 89, model: 'GPT-4o mini', resetDate: 'May 30, 2026', overageEnabled: false },
  { id: 'quota-ws-006', workspace: 'Product Research', initials: 'PR', color: 'bg-info', plan: 'Business', tokensUsed: 245000, tokensQuota: 400000, ragQueries: 1123, streamingSessions: 289, model: 'GPT-4o', resetDate: 'Jun 1, 2026', overageEnabled: true },
];

const models = ['GPT-4o', 'GPT-4o mini', 'GPT-3.5 Turbo', 'Claude 3.5 Sonnet'];

function QuotaRow({ entry }: { entry: QuotaEntry }) {
  const [quota, setQuota] = useState(entry.tokensQuota);
  const [model, setModel] = useState(entry.model);
  const [overage, setOverage] = useState(entry.overageEnabled);
  const [saving, setSaving] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [dirty, setDirty] = useState(false);

  const pct = Math.round((entry.tokensUsed / quota) * 100);
  const isAlert = pct >= 85;

  const handleSave = async () => {
    setSaving(true);
    // BACKEND INTEGRATION: PATCH /api/admin/quotas/:workspaceId — update token quota, model, overage
    await new Promise(r => setTimeout(r, 800));
    setSaving(false);
    setDirty(false);
    toast.success(`Quota updated for ${entry.workspace}`);
  };

  return (
    <div className={`card-elevated mb-3 overflow-hidden transition-all duration-200 ${isAlert ? 'border-danger/30' : ''}`}
      style={isAlert ? { background: 'rgba(239,68,68,0.03)' } : {}}>
      <div className="flex items-center gap-4 p-4">
        <div className={`${entry.color} w-8 h-8 rounded-lg flex items-center justify-center text-white text-[11px] font-700 shrink-0`}>
          {entry.initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <p className="text-sm font-600 text-foreground">{entry.workspace}</p>
            <span className="text-[10px] font-600 px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground">{entry.plan}</span>
            {isAlert && (
              <span className="flex items-center gap-1 text-[10px] font-600 text-danger">
                <AlertTriangle size={9} />
                {pct}% used
              </span>
            )}
          </div>
          <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
            <span className="tabular-nums">{entry.tokensUsed.toLocaleString()} / {quota.toLocaleString()} tokens</span>
            <span>{entry.ragQueries.toLocaleString()} RAG queries</span>
            <span>{entry.streamingSessions.toLocaleString()} streams</span>
          </div>
          <div className="progress-bar-track h-1.5 mt-2 w-full max-w-xs">
            <div
              className="progress-bar-fill"
              style={{
                width: `${Math.min(pct, 100)}%`,
                background: pct > 90 ? 'var(--danger)' : pct > 70 ? 'var(--warning)' : 'var(--success)',
              }}
            />
          </div>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="p-2 hover:bg-muted rounded-lg transition-colors ml-2"
        >
          {expanded ? <ChevronUp size={14} className="text-muted-foreground" /> : <ChevronDown size={14} className="text-muted-foreground" />}
        </button>
      </div>

      {expanded && (
        <div className="border-t border-border px-4 pb-4 pt-4 animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-600 text-foreground mb-1.5">
                Monthly Token Quota
                <span className="ml-1 text-muted-foreground font-400">— resets {entry.resetDate}</span>
              </label>
              <input
                type="number"
                value={quota}
                onChange={e => { setQuota(Number(e.target.value)); setDirty(true); }}
                className="w-full px-3 py-2 bg-input border border-border rounded-lg text-sm text-foreground tabular-nums focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
            <div>
              <label className="block text-xs font-600 text-foreground mb-1.5">AI Model</label>
              <select
                value={model}
                onChange={e => { setModel(e.target.value); setDirty(true); }}
                className="w-full px-3 py-2 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
              >
                {models.map(m => (
                  <option key={`model-${m}`} value={m}>{m}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-600 text-foreground mb-1.5">Overage Allowed</label>
              <p className="text-[11px] text-muted-foreground mb-2">Allow usage beyond quota limit (billed separately)</p>
              <button
                onClick={() => { setOverage(!overage); setDirty(true); }}
                className={`relative w-10 h-5 rounded-full transition-colors duration-200 ${overage ? 'bg-primary' : 'bg-muted'}`}
              >
                <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 ${overage ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </button>
            </div>
          </div>
          {dirty && (
            <div className="flex items-center gap-2 mt-4">
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-600 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-60"
              >
                {saving ? <Loader2 size={11} className="animate-spin" /> : <Save size={11} />}
                Save Changes
              </button>
              <button
                onClick={() => { setQuota(entry.tokensQuota); setModel(entry.model); setOverage(entry.overageEnabled); setDirty(false); }}
                className="px-3 py-2 text-xs font-500 text-muted-foreground hover:text-foreground transition-colors"
              >
                Discard
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function AIQuotasTab() {
  const totalUsed = quotaData.reduce((s, q) => s + q.tokensUsed, 0);
  const totalQuota = quotaData.reduce((s, q) => s + q.tokensQuota, 0);
  const alertCount = quotaData.filter(q => (q.tokensUsed / q.tokensQuota) >= 0.85).length;

  return (
    <div>
      {/* Summary row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="card-elevated p-4">
          <div className="flex items-center gap-2 mb-2">
            <Bot size={14} className="text-primary" />
            <p className="text-xs font-600 text-muted-foreground uppercase tracking-wider">Total Platform Usage</p>
          </div>
          <p className="text-xl font-700 tabular-nums text-foreground">{(totalUsed / 1000000).toFixed(2)}M</p>
          <p className="text-xs text-muted-foreground mt-1">of {(totalQuota / 1000000).toFixed(1)}M allocated tokens</p>
          <div className="progress-bar-track h-1.5 mt-2">
            <div className="progress-bar-fill" style={{ width: `${Math.round((totalUsed / totalQuota) * 100)}%`, background: 'var(--primary)' }} />
          </div>
        </div>
        <div className="card-elevated p-4" style={{ background: 'rgba(239,68,68,0.04)', borderColor: 'rgba(239,68,68,0.2)' }}>
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle size={14} className="text-danger" />
            <p className="text-xs font-600 text-muted-foreground uppercase tracking-wider">Quota Alerts</p>
          </div>
          <p className="text-xl font-700 tabular-nums text-danger">{alertCount}</p>
          <p className="text-xs text-muted-foreground mt-1">workspaces above 85% quota</p>
        </div>
        <div className="card-elevated p-4">
          <div className="flex items-center gap-2 mb-2">
            <Bot size={14} className="text-accent" />
            <p className="text-xs font-600 text-muted-foreground uppercase tracking-wider">Avg Token Cost</p>
          </div>
          <p className="text-xl font-700 tabular-nums text-foreground">$0.0024</p>
          <p className="text-xs text-muted-foreground mt-1">per 1K tokens · this month</p>
        </div>
      </div>

      {/* Quota rows */}
      <div>
        {quotaData.map(entry => (
          <QuotaRow key={entry.id} entry={entry} />
        ))}
      </div>
    </div>
  );
}