'use client';
import React, { useState } from 'react';
import { Search, Trash2, UserX, UserCheck, MoreHorizontal, ChevronUp, ChevronDown, ArrowUpDown, X, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface User {
  id: string;
  name: string;
  initials: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Member' | 'Guest';
  status: 'Active' | 'Suspended' | 'Deactivated' | 'Invited';
  workspace: string;
  workspaceCount: number;
  lastActive: string;
  joined: string;
  aiTokens: number;
  docsCount: number;
  mfaEnabled: boolean;
}

const users: User[] = [
  { id: 'usr-001', name: 'Marcus Alvarez', initials: 'MA', email: 'marcus.alvarez@acmecorp.ai', role: 'Owner', status: 'Active', workspace: 'Acme Corp', workspaceCount: 3, lastActive: 'Just now', joined: 'Jan 12, 2025', aiTokens: 412000, docsCount: 142, mfaEnabled: true },
  { id: 'usr-002', name: 'Priya Nair', initials: 'PN', email: 'priya.nair@acmecorp.ai', role: 'Admin', status: 'Active', workspace: 'Acme Corp', workspaceCount: 2, lastActive: '4 min ago', joined: 'Feb 3, 2025', aiTokens: 328000, docsCount: 98, mfaEnabled: true },
  { id: 'usr-003', name: 'Jordan Kim', initials: 'JK', email: 'jordan.kim@acmecorp.ai', role: 'Member', status: 'Active', workspace: 'Engineering', workspaceCount: 1, lastActive: '12 min ago', joined: 'Mar 18, 2025', aiTokens: 245000, docsCount: 67, mfaEnabled: false },
  { id: 'usr-004', name: 'Sofia Reyes', initials: 'SR', email: 'sofia.reyes@designstudio.ai', role: 'Member', status: 'Active', workspace: 'Design Studio', workspaceCount: 1, lastActive: '1 hr ago', joined: 'Mar 22, 2025', aiTokens: 198000, docsCount: 89, mfaEnabled: true },
  { id: 'usr-005', name: 'Aiden Walsh', initials: 'AW', email: 'aiden.walsh@acmecorp.ai', role: 'Admin', status: 'Active', workspace: 'Engineering', workspaceCount: 2, lastActive: '2 hr ago', joined: 'Jan 30, 2025', aiTokens: 289000, docsCount: 54, mfaEnabled: true },
  { id: 'usr-006', name: 'Mei Lin', initials: 'ML', email: 'mei.lin@designstudio.ai', role: 'Member', status: 'Suspended', workspace: 'Design Studio', workspaceCount: 1, lastActive: '3 days ago', joined: 'Apr 5, 2025', aiTokens: 143000, docsCount: 76, mfaEnabled: false },
  { id: 'usr-007', name: 'Tobias Grant', initials: 'TG', email: 'tobias.grant@acmecorp.ai', role: 'Guest', status: 'Invited', workspace: 'Acme Corp', workspaceCount: 1, lastActive: 'Never', joined: 'May 10, 2025', aiTokens: 0, docsCount: 0, mfaEnabled: false },
  { id: 'usr-008', name: 'Amara Osei', initials: 'AO', email: 'amara.osei@acmecorp.ai', role: 'Member', status: 'Active', workspace: 'Acme Corp', workspaceCount: 1, lastActive: '5 hr ago', joined: 'Feb 14, 2025', aiTokens: 167000, docsCount: 61, mfaEnabled: true },
  { id: 'usr-009', name: 'Lena Hoffmann', initials: 'LH', email: 'lena.hoffmann@engineering.ai', role: 'Member', status: 'Active', workspace: 'Engineering', workspaceCount: 1, lastActive: '1 day ago', joined: 'Apr 20, 2025', aiTokens: 89000, docsCount: 34, mfaEnabled: false },
  { id: 'usr-010', name: 'Carlos Mendez', initials: 'CM', email: 'carlos.mendez@acmecorp.ai', role: 'Member', status: 'Deactivated', workspace: 'Acme Corp', workspaceCount: 0, lastActive: '2 weeks ago', joined: 'Dec 8, 2024', aiTokens: 56000, docsCount: 23, mfaEnabled: false },
];

type SortKey = 'name' | 'lastActive' | 'aiTokens' | 'docsCount';

const roleBadge = (role: User['role']) => {
  const map: Record<User['role'], string> = { Owner: 'badge-owner', Admin: 'badge-admin', Member: 'badge-member', Guest: 'badge-guest' };
  return map[role];
};

const statusBadge = (status: User['status']) => {
  const map: Record<User['status'], string> = { Active: 'badge-active', Suspended: 'badge-suspended', Deactivated: 'badge-deactivated', Invited: 'badge-invited' };
  return map[status];
};

interface ConfirmModalProps {
  title: string;
  message: string;
  confirmLabel: string;
  confirmClass: string;
  onConfirm: () => void;
  onCancel: () => void;
  loading: boolean;
}

function ConfirmModal({ title, message, confirmLabel, confirmClass, onConfirm, onCancel, loading }: ConfirmModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative card-elevated shadow-modal rounded-xl p-6 w-full max-w-sm animate-scale-in">
        <button onClick={onCancel} className="absolute top-4 right-4 p-1 hover:bg-muted rounded transition-colors">
          <X size={14} className="text-muted-foreground" />
        </button>
        <h3 className="text-base font-600 text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{message}</p>
        <div className="flex gap-2">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2 text-sm font-500 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 text-sm font-600 rounded-lg transition-colors disabled:opacity-60 ${confirmClass}`}
          >
            {loading ? <Loader2 size={13} className="animate-spin" /> : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function UsersTab() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selected, setSelected] = useState<string[]>([]);
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [actionMenuOpen, setActionMenuOpen] = useState<string | null>(null);
  const [confirmModal, setConfirmModal] = useState<{
    type: 'suspend' | 'delete' | 'activate' | 'bulk-delete';
    userId?: string;
  } | null>(null);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [userList, setUserList] = useState<User[]>(users);

  const filtered = userList.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    const matchStatus = statusFilter === 'all' || u.status === statusFilter;
    return matchSearch && matchRole && matchStatus;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortKey === 'name') return sortDir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
    if (sortKey === 'aiTokens') return sortDir === 'desc' ? b.aiTokens - a.aiTokens : a.aiTokens - b.aiTokens;
    if (sortKey === 'docsCount') return sortDir === 'desc' ? b.docsCount - a.docsCount : a.docsCount - b.docsCount;
    return 0;
  });

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('asc'); }
  };

  const toggleSelect = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const toggleAll = () => {
    setSelected(prev => prev.length === sorted.length ? [] : sorted.map(u => u.id));
  };

  const handleConfirm = async () => {
    setConfirmLoading(true);
    // BACKEND INTEGRATION: PATCH/DELETE /api/admin/users/:id — user status management
    await new Promise(r => setTimeout(r, 1000));
    if (confirmModal?.type === 'suspend' && confirmModal.userId) {
      setUserList(prev => prev.map(u => u.id === confirmModal.userId ? { ...u, status: 'Suspended' as const } : u));
      toast.warning('User suspended — they will be notified by email');
    } else if (confirmModal?.type === 'activate' && confirmModal.userId) {
      setUserList(prev => prev.map(u => u.id === confirmModal.userId ? { ...u, status: 'Active' as const } : u));
      toast.success('User reactivated successfully');
    } else if (confirmModal?.type === 'delete' && confirmModal.userId) {
      setUserList(prev => prev.filter(u => u.id !== confirmModal.userId));
      toast.success('User permanently deleted');
    } else if (confirmModal?.type === 'bulk-delete') {
      setUserList(prev => prev.filter(u => !selected.includes(u.id)));
      toast.success(`${selected.length} users deleted`);
      setSelected([]);
    }
    setConfirmLoading(false);
    setConfirmModal(null);
  };

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ArrowUpDown size={11} className="text-muted-foreground/40" />;
    return sortDir === 'desc'
      ? <ChevronDown size={11} className="text-primary" />
      : <ChevronUp size={11} className="text-primary" />;
  };

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search users by name or email..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-2 bg-input border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <select
            value={roleFilter}
            onChange={e => setRoleFilter(e.target.value)}
            className="px-3 py-2 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          >
            <option value="all">All Roles</option>
            <option value="Owner">Owner</option>
            <option value="Admin">Admin</option>
            <option value="Member">Member</option>
            <option value="Guest">Guest</option>
          </select>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-input border border-border rounded-lg text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          >
            <option value="all">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Suspended">Suspended</option>
            <option value="Deactivated">Deactivated</option>
            <option value="Invited">Invited</option>
          </select>
          <button className="flex items-center gap-1.5 px-3 py-2 text-sm bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors active:scale-95">
            + Invite User
          </button>
        </div>
      </div>

      {/* Bulk Action Bar */}
      {selected.length > 0 && (
        <div className="flex items-center gap-3 px-4 py-2.5 mb-3 bg-primary/8 border border-primary/20 rounded-lg animate-slide-up">
          <span className="text-sm font-500 text-primary">{selected.length} selected</span>
          <div className="flex-1" />
          <button
            onClick={() => setConfirmModal({ type: 'bulk-delete' })}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-500 bg-danger/10 text-danger border border-danger/20 rounded-lg hover:bg-danger/20 transition-colors"
          >
            <Trash2 size={12} />
            Delete Selected
          </button>
          <button
            onClick={() => setSelected([])}
            className="p-1 hover:bg-muted rounded transition-colors"
          >
            <X size={13} className="text-muted-foreground" />
          </button>
        </div>
      )}

      {/* Table */}
      <div className="card-elevated overflow-hidden">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/20">
                <th className="px-4 py-3 w-8">
                  <input
                    type="checkbox"
                    checked={selected.length === sorted.length && sorted.length > 0}
                    onChange={toggleAll}
                    className="w-3.5 h-3.5 rounded border-border accent-primary"
                  />
                </th>
                <th
                  className="text-left px-3 py-3 text-muted-foreground font-500 whitespace-nowrap cursor-pointer hover:text-foreground transition-colors"
                  onClick={() => handleSort('name')}
                >
                  <div className="flex items-center gap-1">User <SortIcon col="name" /></div>
                </th>
                <th className="text-left px-3 py-3 text-muted-foreground font-500 whitespace-nowrap">Role</th>
                <th className="text-left px-3 py-3 text-muted-foreground font-500 whitespace-nowrap">Status</th>
                <th className="text-left px-3 py-3 text-muted-foreground font-500 whitespace-nowrap">Workspace</th>
                <th className="text-center px-3 py-3 text-muted-foreground font-500 whitespace-nowrap">Workspaces</th>
                <th
                  className="text-right px-3 py-3 text-muted-foreground font-500 whitespace-nowrap cursor-pointer hover:text-foreground transition-colors"
                  onClick={() => handleSort('aiTokens')}
                >
                  <div className="flex items-center justify-end gap-1">AI Tokens <SortIcon col="aiTokens" /></div>
                </th>
                <th
                  className="text-right px-3 py-3 text-muted-foreground font-500 whitespace-nowrap cursor-pointer hover:text-foreground transition-colors"
                  onClick={() => handleSort('docsCount')}
                >
                  <div className="flex items-center justify-end gap-1">Docs <SortIcon col="docsCount" /></div>
                </th>
                <th className="text-center px-3 py-3 text-muted-foreground font-500 whitespace-nowrap">MFA</th>
                <th className="text-left px-3 py-3 text-muted-foreground font-500 whitespace-nowrap">Last Active</th>
                <th className="text-left px-3 py-3 text-muted-foreground font-500 whitespace-nowrap">Joined</th>
                <th className="px-4 py-3 w-8" />
              </tr>
            </thead>
            <tbody>
              {sorted.length === 0 ? (
                <tr>
                  <td colSpan={12} className="px-4 py-12 text-center">
                    <p className="text-sm font-500 text-foreground mb-1">No users found</p>
                    <p className="text-xs text-muted-foreground">Try adjusting your search or filter criteria</p>
                  </td>
                </tr>
              ) : (
                sorted.map((user) => (
                  <tr
                    key={user.id}
                    className={`border-b border-border/50 hover:bg-muted/20 transition-colors duration-100 ${
                      selected.includes(user.id) ? 'bg-primary/5' : ''
                    }`}
                  >
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={selected.includes(user.id)}
                        onChange={() => toggleSelect(user.id)}
                        className="w-3.5 h-3.5 rounded border-border accent-primary"
                      />
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-gradient-brand flex items-center justify-center text-white text-[10px] font-700 shrink-0">
                          {user.initials}
                        </div>
                        <div>
                          <p className="font-500 text-foreground whitespace-nowrap">{user.name}</p>
                          <p className="text-muted-foreground/70 text-[10px]">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <span className={`text-[10px] font-600 px-2 py-0.5 rounded-full ${roleBadge(user.role)}`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <span className={`text-[10px] font-600 px-2 py-0.5 rounded-full ${statusBadge(user.status)}`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{user.workspace}</td>
                    <td className="px-3 py-3 text-center tabular-nums text-foreground">{user.workspaceCount}</td>
                    <td className="px-3 py-3 text-right tabular-nums text-muted-foreground">
                      {user.aiTokens > 0 ? `${(user.aiTokens / 1000).toFixed(0)}K` : '—'}
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums text-foreground">{user.docsCount || '—'}</td>
                    <td className="px-3 py-3 text-center">
                      {user.mfaEnabled ? (
                        <span className="text-[10px] font-600 px-1.5 py-0.5 rounded-full bg-success/10 text-success border border-success/20">On</span>
                      ) : (
                        <span className="text-[10px] font-600 px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground">Off</span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{user.lastActive}</td>
                    <td className="px-3 py-3 text-muted-foreground whitespace-nowrap">{user.joined}</td>
                    <td className="px-4 py-3 relative">
                      <button
                        onClick={() => setActionMenuOpen(actionMenuOpen === user.id ? null : user.id)}
                        className="p-1 hover:bg-muted rounded transition-colors"
                      >
                        <MoreHorizontal size={14} className="text-muted-foreground" />
                      </button>
                      {actionMenuOpen === user.id && (
                        <div className="absolute right-4 top-8 z-20 card-elevated shadow-modal min-w-[160px] py-1 animate-scale-in">
                          {user.status !== 'Suspended' ? (
                            <button
                              onClick={() => { setConfirmModal({ type: 'suspend', userId: user.id }); setActionMenuOpen(null); }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-muted transition-colors text-warning"
                            >
                              <UserX size={12} />
                              Suspend User
                            </button>
                          ) : (
                            <button
                              onClick={() => { setConfirmModal({ type: 'activate', userId: user.id }); setActionMenuOpen(null); }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-muted transition-colors text-success"
                            >
                              <UserCheck size={12} />
                              Reactivate User
                            </button>
                          )}
                          <div className="border-t border-border my-1" />
                          <button
                            onClick={() => { setConfirmModal({ type: 'delete', userId: user.id }); setActionMenuOpen(null); }}
                            className="w-full flex items-center gap-2 px-3 py-2 text-xs hover:bg-muted transition-colors text-danger"
                          >
                            <Trash2 size={12} />
                            Delete Permanently
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-border flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Showing {sorted.length} of {userList.length} users
          </p>
          <div className="flex items-center gap-1">
            {['1', '2', '3', '...', '12'].map((p) => (
              <button
                key={`page-${p}`}
                className={`w-7 h-7 text-xs rounded transition-colors ${
                  p === '1' ?'bg-primary text-primary-foreground font-600' :'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
          <select className="px-2 py-1 bg-input border border-border rounded text-xs text-foreground focus:outline-none">
            <option>10 / page</option>
            <option>25 / page</option>
            <option>50 / page</option>
          </select>
        </div>
      </div>

      {/* Confirm Modal */}
      {confirmModal && (
        <ConfirmModal
          title={
            confirmModal.type === 'suspend' ? 'Suspend this user?' :
            confirmModal.type === 'activate' ? 'Reactivate this user?' :
            confirmModal.type === 'bulk-delete' ? `Delete ${selected.length} users?` :
            'Permanently delete user?'
          }
          message={
            confirmModal.type === 'suspend' ?'The user will lose access to all workspaces immediately. They can be reactivated later.'
              : confirmModal.type === 'activate' ?'The user will regain access to their workspaces and receive a notification.'
              : confirmModal.type === 'bulk-delete'
              ? `This will permanently delete ${selected.length} user accounts and all their data. This cannot be undone.`
              : 'This will permanently delete the user account and all associated data. This cannot be undone.'
          }
          confirmLabel={
            confirmModal.type === 'suspend' ? 'Suspend User' :
            confirmModal.type === 'activate'? 'Reactivate' : 'Delete Permanently'
          }
          confirmClass={
            confirmModal.type === 'activate' ?'bg-success text-white hover:bg-success/90' :'bg-danger text-white hover:bg-danger/90'
          }
          onConfirm={handleConfirm}
          onCancel={() => setConfirmModal(null)}
          loading={confirmLoading}
        />
      )}
    </div>
  );
}