'use client';
import React, { useState } from 'react';
import { Search, RefreshCw, Download, Shield, AlertTriangle, Info, CheckCircle, XCircle } from 'lucide-react';

type Severity = 'critical' | 'warning' | 'info' | 'success';

interface LogEntry {
  id: string;
  timestamp: string;
  severity: Severity;
  category: 'Auth' | 'Security' | 'AI' | 'System' | 'Workspace' | 'API';
  message: string;
  user?: string;
  workspace?: string;
  ip?: string;
  requestId: string;
}

const logs: LogEntry[] = [
  { id: 'log-001', timestamp: '2026-05-15 20:48:12', severity: 'critical', category: 'Security', message: 'Multiple failed login attempts detected — rate limit triggered', user: 'unknown@external.com', workspace: undefined, ip: '185.234.108.12', requestId: 'req-a7f3c1' },
  { id: 'log-002', timestamp: '2026-05-15 20:45:03', severity: 'warning', category: 'AI', message: 'Workspace AI quota at 92% — approaching monthly limit', user: undefined, workspace: 'Acme Corp', ip: undefined, requestId: 'req-b8d2e4' },
  { id: 'log-003', timestamp: '2026-05-15 20:41:55', severity: 'info', category: 'Auth', message: 'New user registered via Google OAuth', user: 'lena.hoffmann@engineering.ai', workspace: 'Engineering', ip: '92.45.12.88', requestId: 'req-c9f1a2' },
  { id: 'log-004', timestamp: '2026-05-15 20:38:22', severity: 'success', category: 'System', message: 'Database backup completed successfully — 14.3 GB archived', user: undefined, workspace: undefined, ip: undefined, requestId: 'req-d4e7b3' },
  { id: 'log-005', timestamp: '2026-05-15 20:34:47', severity: 'warning', category: 'API', message: 'OpenAI API response latency spike — p95 exceeded 3.2s', user: undefined, workspace: 'Design Studio', ip: undefined, requestId: 'req-e2c8f5' },
  { id: 'log-006', timestamp: '2026-05-15 20:31:09', severity: 'critical', category: 'Security', message: 'XSS injection attempt blocked — request sanitized and logged', user: 'tobias.grant@acmecorp.ai', workspace: 'Acme Corp', ip: '203.0.113.45', requestId: 'req-f6a1d9' },
  { id: 'log-007', timestamp: '2026-05-15 20:28:33', severity: 'info', category: 'Workspace', message: 'New workspace created — Marketing Hub (Pro plan)', user: 'amara.osei@acmecorp.ai', workspace: 'Marketing Hub', ip: '91.198.174.192', requestId: 'req-g3b5c7' },
  { id: 'log-008', timestamp: '2026-05-15 20:24:18', severity: 'success', category: 'AI', message: 'RAG pipeline re-indexed 892 documents successfully', user: undefined, workspace: 'Product Research', ip: undefined, requestId: 'req-h7d4e1' },
  { id: 'log-009', timestamp: '2026-05-15 20:19:44', severity: 'warning', category: 'Auth', message: 'Session token refresh failed — user forced to re-authenticate', user: 'carlos.mendez@acmecorp.ai', workspace: 'Acme Corp', ip: '172.16.254.1', requestId: 'req-i1f8g2' },
  { id: 'log-010', timestamp: '2026-05-15 20:15:02', severity: 'info', category: 'System', message: 'Compute auto-scaling triggered — 2 additional instances provisioned', user: undefined, workspace: undefined, ip: undefined, requestId: 'req-j9c3h6' },
  { id: 'log-011', timestamp: '2026-05-15 20:10:29', severity: 'success', category: 'Workspace', message: 'Workspace suspension lifted — Legacy Projects restored', user: 'marcus.alvarez@acmecorp.ai', workspace: 'Legacy Projects', ip: '198.51.100.23', requestId: 'req-k2a7f4' },
  { id: 'log-012', timestamp: '2026-05-15 20:06:51', severity: 'critical', category: 'Security', message: 'CSRF token mismatch — request rejected from unrecognized origin', user: undefined, workspace: undefined, ip: '45.132.245.187', requestId: 'req-l5b9d8' },
  { id: 'log-013', timestamp: '2026-05-15 19:58:14', severity: 'info', category: 'API', message: 'Webhook delivered to Slack integration — 200 OK', user: undefined, workspace: 'Engineering', ip: undefined, requestId: 'req-m8e1c3' },
  { id: 'log-014', timestamp: '2026-05-15 19:52:37', severity: 'warning', category: 'System', message: 'Memory usage at 78% — monitoring threshold exceeded', user: undefined, workspace: undefined, ip: undefined, requestId: 'req-n4f6a9' },
  { id: 'log-015', timestamp: '2026-05-15 19:45:09', severity: 'success', category: 'Auth', message: 'MFA enforcement policy applied to 3 workspaces', user: 'marcus.alvarez@acmecorp.ai', workspace: undefined, ip: '198.51.100.23', requestId: 'req-o7g2b5' },
];

const severityConfig: Record<Severity, { icon: React.ReactNode; badgeClass: string; label: string }> = {
  critical: { icon: <XCircle size={12} />, badgeClass: 'severity-critical', label: 'Critical' },
  warning: { icon: <AlertTriangle size={12} />, badgeClass: 'severity-warning', label: 'Warning' },
  info: { icon: <Info size={12} />, badgeClass: 'severity-info', label: 'Info' },
  success: { icon: <CheckCircle size={12} />, badgeClass: 'severity-success', label: 'Success' },
};

const categoryColors: Record<LogEntry['category'], string> = {
  Auth: 'text-accent',
  Security: 'text-danger',
  AI: 'text-primary',
  System: 'text-muted-foreground',
  Workspace: 'text-success',
  API: 'text-warning',
};

export default function SystemLogsTab() {
  const [search, setSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    // BACKEND INTEGRATION: GET /api/admin/logs?limit=50&severity=... — real-time log fetch
    setTimeout(() => setRefreshing(false), 1000);
  };

  const filtered = logs.filter(log => {
    const matchSearch =
      log.message.toLowerCase().includes(search.toLowerCase()) ||
      (log.user?.toLowerCase().includes(search.toLowerCase()) ?? false) ||
      (log.workspace?.toLowerCase().includes(search.toLowerCase()) ?? false);
    const matchSeverity = severityFilter === 'all' || log.severity === severityFilter;
    const matchCategory = categoryFilter === 'all' || log.category === categoryFilter;
    return matchSearch && matchSeverity && matchCategory;
  });

  const criticalCount = logs.filter(l => l.severity === 'critical').length;
  const warningCount = logs.filter(l => l.severity === 'warning').length;

  return (
    <div>
      {/* Summary */}
      <div className="flex items-center gap-4 mb-4 flex-wrap">
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg severity-critical text-xs font-600">
          <XCircle size={12} />
          {criticalCount} Critical
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg severity-warning text-xs font-600">
          <AlertTriangle size={12} />
          {warningCount} Warnings
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg severity-info text-xs font-600">
          <Info size={12} />
          {logs.filter(l => l.severity === 'info').length} Info
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg severity-success text-xs font-600">
          <CheckCircle size={12} />
          {logs.filter(l => l.severity === 'success').length} Success
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
          Live stream active
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search logs by message, user, or workspace..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 bg-input border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
        <div className="flex items-center gap-2">
          <select
            value={severityFilter}
            onChange={e => setSeverityFilter(e.target.value)}
            className="px-3 py-2 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="warning">Warning</option>
            <option value="info">Info</option>
            <option value="success">Success</option>
          </select>
          <select
            value={categoryFilter}
            onChange={e => setCategoryFilter(e.target.value)}
            className="px-3 py-2 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          >
            <option value="all">All Categories</option>
            <option value="Auth">Auth</option>
            <option value="Security">Security</option>
            <option value="AI">AI</option>
            <option value="System">System</option>
            <option value="Workspace">Workspace</option>
            <option value="API">API</option>
          </select>
          <button
            onClick={handleRefresh}
            className="p-2 bg-card border border-border rounded-lg hover:bg-muted transition-colors"
          >
            <RefreshCw size={14} className={`text-muted-foreground ${refreshing ? 'animate-spin' : ''}`} />
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 text-sm text-muted-foreground bg-card border border-border rounded-lg hover:bg-muted transition-colors">
            <Download size={13} />
            Export
          </button>
        </div>
      </div>

      {/* Log Feed */}
      <div className="card-elevated overflow-hidden">
        <div className="border-b border-border px-4 py-2.5 flex items-center justify-between bg-muted/20">
          <p className="text-xs text-muted-foreground font-500">
            Showing {filtered.length} of {logs.length} entries · Last 24 hours
          </p>
          <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground font-mono">
            <Shield size={10} className="text-primary" />
            Audit log — immutable
          </div>
        </div>

        <div className="divide-y divide-border/50 max-h-[520px] overflow-y-auto scrollbar-thin">
          {filtered.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <p className="text-sm font-500 text-foreground mb-1">No log entries match your filters</p>
              <p className="text-xs text-muted-foreground">Try adjusting your search or severity filter</p>
            </div>
          ) : (
            filtered.map((log) => {
              const cfg = severityConfig[log.severity];
              return (
                <div
                  key={log.id}
                  className={`flex items-start gap-3 px-4 py-3 hover:bg-muted/20 transition-colors ${
                    log.severity === 'critical' ? 'bg-danger/3' : ''
                  }`}
                >
                  {/* Severity icon */}
                  <div className={`mt-0.5 shrink-0 flex items-center justify-center w-5 h-5 rounded ${cfg.badgeClass}`}>
                    {cfg.icon}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2 flex-wrap">
                      <p className="text-xs text-foreground leading-relaxed flex-1 min-w-0">{log.message}</p>
                      <span className={`text-[10px] font-600 shrink-0 ${categoryColors[log.category]}`}>
                        [{log.category}]
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-1 flex-wrap">
                      <span className="text-[10px] font-mono text-muted-foreground/60">{log.timestamp}</span>
                      {log.user && (
                        <span className="text-[10px] text-muted-foreground">
                          User: <span className="text-foreground font-500">{log.user}</span>
                        </span>
                      )}
                      {log.workspace && (
                        <span className="text-[10px] text-muted-foreground">
                          WS: <span className="text-foreground font-500">{log.workspace}</span>
                        </span>
                      )}
                      {log.ip && (
                        <span className="text-[10px] font-mono text-muted-foreground/60">{log.ip}</span>
                      )}
                      <span className="text-[10px] font-mono text-muted-foreground/40">{log.requestId}</span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}