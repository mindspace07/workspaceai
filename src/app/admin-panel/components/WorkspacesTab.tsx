'use client';
import React, { useState } from 'react';
import { Search, MoreHorizontal, Users, FileText, Bot, AlertTriangle, X, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface Workspace {
  id: string;
  name: string;
  initials: string;
  color: string;
  owner: string;
  plan: 'Free' | 'Pro' | 'Business' | 'Enterprise';
  status: 'Active' | 'Suspended' | 'Trial';
  members: number;
  docs: number;
  aiTokensUsed: number;
  aiTokensQuota: number;
  storageUsed: number;
  storageQuota: number;
  created: string;
  lastActivity: string;
}

const workspaces: Workspace[] = [
  { id: 'ws-001', name: 'Acme Corp', initials: 'AC', color: 'bg-primary', owner: 'Marcus Alvarez', plan: 'Enterprise', status: 'Active', members: 487, docs: 2341, aiTokensUsed: 1840000, aiTokensQuota: 2000000, storageUsed: 8.4, storageQuota: 20, created: 'Jan 12, 2025', lastActivity: 'Just now' },
  { id: 'ws-002', name: 'Design Studio', initials: 'DS', color: 'bg-accent', owner: 'Sofia Reyes', plan: 'Business', status: 'Active', members: 124, docs: 892, aiTokensUsed: 680000, aiTokensQuota: 800000, storageUsed: 3.2, storageQuota: 8, created: 'Feb 8, 2025', lastActivity: '1 hr ago' },
  { id: 'ws-003', name: 'Engineering', initials: 'EG', color: 'bg-success', owner: 'Aiden Walsh', plan: 'Pro', status: 'Active', members: 89, docs: 654, aiTokensUsed: 312000, aiTokensQuota: 400000, storageUsed: 2.1, storageQuota: 5, created: 'Mar 18, 2025', lastActivity: '15 min ago' },
  { id: 'ws-004', name: 'Marketing Hub', initials: 'MH', color: 'bg-warning', owner: 'Amara Osei', plan: 'Pro', status: 'Trial', members: 34, docs: 178, aiTokensUsed: 89000, aiTokensQuota: 100000, storageUsed: 0.8, storageQuota: 5, created: 'Apr 30, 2025', lastActivity: '3 hr ago' },
  { id: 'ws-005', name: 'Legacy Projects', initials: 'LP', color: 'bg-muted-foreground', owner: 'Carlos Mendez', plan: 'Free', status: 'Suspended', members: 12, docs: 89, aiTokensUsed: 0, aiTokensQuota: 50000, storageUsed: 0.3, storageQuota: 1, created: 'Dec 8, 2024', lastActivity: '3 weeks ago' },
  { id: 'ws-006', name: 'Product Research', initials: 'PR', color: 'bg-info', owner: 'Priya Nair', plan: 'Business', status: 'Active', members: 56, docs: 423, aiTokensUsed: 245000, aiTokensQuota: 400000, storageUsed: 1.9, storageQuota: 8, created: 'Mar 3, 2025', lastActivity: '2 hr ago' },
];

const planBadge = (plan: Workspace['plan']) => {
  const map: Record<Workspace['plan'], string> = {
    Free: 'bg-muted text-muted-foreground',
    Pro: 'bg-accent/10 text-accent border border-accent/20',
    Business: 'bg-primary/10 text-primary border border-primary/20',
    Enterprise: 'bg-gradient-brand text-white',
  };
  return map[plan];
};

function UsageBar({ used, total, danger }: { used: number; total: number; danger?: boolean }) {
  const pct = total > 0 ? Math.round((used / total) * 100) : 0;
  const color = pct > 90 ? 'var(--danger)' : pct > 70 ? 'var(--warning)' : 'var(--success)';
  return (
    <div className="w-full">
      <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
        <span className="tabular-nums">{pct}%</span>
        {pct > 85 && <AlertTriangle size={9} className="text-danger" />}
      </div>
      <div className="progress-bar-track h-1">
        <div className="progress-bar-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

export default function WorkspacesTab() {
  const [search, setSearch] = useState('');
  const [planFilter, setPlanFilter] = useState('all');
  const [actionMenu, setActionMenu] = useState<string | null>(null);
  const [suspendModal, setSuspendModal] = useState<string | null>(null);
  const [suspendLoading, setSuspendLoading] = useState(false);
  const [wsList, setWsList] = useState<Workspace[]>(workspaces);

  const filtered = wsList.filter(w =>
    w.name.toLowerCase().includes(search.toLowerCase()) &&
    (planFilter === 'all' || w.plan === planFilter)
  );

  const handleSuspend = async (id: string) => {
    setSuspendLoading(true);
    // BACKEND INTEGRATION: PATCH /api/admin/workspaces/:id/suspend
    await new Promise(r => setTimeout(r, 900));
    setWsList(prev => prev.map(w => w.id === id ? { ...w, status: 'Suspended' as const } : w));
    toast.warning('Workspace suspended — all members have been notified');
    setSuspendLoading(false);
    setSuspendModal(null);
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search workspaces..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 bg-input border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
        <select
          value={planFilter}
          onChange={e => setPlanFilter(e.target.value)}
          className="px-3 py-2 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
        >
          <option value="all">All Plans</option>
          <option value="Free">Free</option>
          <option value="Pro">Pro</option>
          <option value="Business">Business</option>
          <option value="Enterprise">Enterprise</option>
        </select>
      </div>

      <div className="card-elevated overflow-hidden">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                <th className="text-left px-4 py-3 text-muted-foreground font-500 whitespace-nowrap">Workspace</th>
                <th className="text-left px-3 py-3 text-muted-foreground font-500 whitespace-nowrap">Plan</th>
                <th className="text-left px-3 py-3 text-muted-foreground font-500 whitespace-nowrap">Status</th>
                <th className="text-left px-3 py-3 text-muted-foreground font-500 whitespace-nowrap">Owner</th>
                <th className="text-right px-3 py-3 text-muted-foreground font-500 whitespace-nowrap">Members</th>
                <th className="text-right px-3 py-3 text-muted-foreground font-500 whitespace-nowrap">Docs</th>
                <th className="text-left px-3 py-3 text-muted-foreground font-500 whitespace-nowrap min-w-[100px]">AI Quota</th>
                <th className="text-left px-3 py-3 text-muted-foreground font-500 whitespace-nowrap min-w-[80px]">Storage</th>
                <th className="text-left px-3 py-3 text-muted-foreground font-500 whitespace-nowrap">Last Activity</th>
                <th className="text-left px-3 py-3 text-muted-foreground font-500 whitespace-nowrap">Created</th>
                <th className="px-4 py-3 w-8" />
              </tr>
            </thead>
            <tbody>
              {filtered.map((ws) => (
                <tr key={ws.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors group">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className={`${ws.color} w-7 h-7 rounded-lg flex items-center justify-center text-white text-[10px] font-700 shrink-0`}>
                        {ws.initials}
                      </div>
                      <p className="font-500 text-foreground whitespace-nowrap">{ws.name}</p>
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <span className={`text-[10px] font-600 px-2 py-0.5 rounded-full ${planBadge(ws.plan)}`}>
                      {ws.plan}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <span className={`text-[10px] font-600 px-2 py-0.5 rounded-full ${
                      ws.status === 'Active' ? 'badge-active' :
                      ws.status === 'Suspended'? 'badge-suspended' : 'badge-invited'
                    }`}>
                      {ws.status}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{ws.owner}</td>
                  <td className="px-3 py-3 text-right tabular-nums text-foreground">
                    <div className="flex items-center justify-end gap-1">
                      <Users size={10} className="text-muted-foreground" />
                      {ws.members}
                    </div>
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums text-foreground">
                    <div className="flex items-center justify-end gap-1">
                      <FileText size={10} className="text-muted-foreground" />
                      {ws.docs.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <div className="flex items-center gap-1.5">
                      <Bot size={10} className="text-muted-foreground shrink-0" />
                      <UsageBar used={ws.aiTokensUsed} total={ws.aiTokensQuota} />
                    </div>
                  </td>
                  <td className="px-3 py-3">
                    <UsageBar used={ws.storageUsed} total={ws.storageQuota} />
                  </td>
                  <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{ws.lastActivity}</td>
                  <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{ws.created}</td>
                  <td className="px-4 py-3 relative">
                    <button
                      onClick={() => setActionMenu(actionMenu === ws.id ? null : ws.id)}
                      className="p-1 hover:bg-muted rounded transition-colors"
                    >
                      <MoreHorizontal size={14} className="text-muted-foreground" />
                    </button>
                    {actionMenu === ws.id && (
                      <div className="absolute right-4 top-8 z-20 card-elevated shadow-modal min-w-[160px] py-1 animate-scale-in">
                        <button className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-muted transition-colors text-foreground">
                          View Details
                        </button>
                        <button className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-muted transition-colors text-foreground">
                          Edit Quota
                        </button>
                        <div className="border-t border-border my-1" />
                        {ws.status !== 'Suspended' && (
                          <button
                            onClick={() => { setSuspendModal(ws.id); setActionMenu(null); }}
                            className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-muted transition-colors text-danger"
                          >
                            Suspend Workspace
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-border">
          <p className="text-xs text-muted-foreground">Showing {filtered.length} of {wsList.length} workspaces</p>
        </div>
      </div>

      {suspendModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setSuspendModal(null)} />
          <div className="relative card-elevated shadow-modal rounded-xl p-6 w-full max-w-sm animate-scale-in">
            <button onClick={() => setSuspendModal(null)} className="absolute top-4 right-4 p-1 hover:bg-muted rounded">
              <X size={14} className="text-muted-foreground" />
            </button>
            <h3 className="text-base font-600 text-foreground mb-2">Suspend workspace?</h3>
            <p className="text-sm text-muted-foreground mb-5">
              All workspace members will lose access immediately. The workspace data is preserved and can be restored.
            </p>
            <div className="flex gap-2">
              <button onClick={() => setSuspendModal(null)} className="flex-1 px-4 py-2 text-sm font-500 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-colors">Cancel</button>
              <button
                onClick={() => handleSuspend(suspendModal)}
                disabled={suspendLoading}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm font-600 bg-danger text-white rounded-lg hover:bg-danger/90 transition-colors disabled:opacity-60"
              >
                {suspendLoading ? <Loader2 size={13} className="animate-spin" /> : 'Suspend'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}