'use client';
import React, { useState } from 'react';
import { ChevronUp, ChevronDown, ArrowUpDown } from 'lucide-react';

interface Contributor {
  id: string;
  name: string;
  initials: string;
  role: 'Owner' | 'Admin' | 'Member' | 'Guest';
  workspace: string;
  docsCreated: number;
  docsEdited: number;
  aiRequests: number;
  tasksDone: number;
  messagesCount: number;
  lastActive: string;
  tokensUsed: number;
}

const contributors: Contributor[] = [
  { id: 'user-001', name: 'Marcus Alvarez', initials: 'MA', role: 'Owner', workspace: 'Acme Corp', docsCreated: 142, docsEdited: 891, aiRequests: 1240, tasksDone: 87, messagesCount: 2341, lastActive: 'Just now', tokensUsed: 412000 },
  { id: 'user-002', name: 'Priya Nair', initials: 'PN', role: 'Admin', workspace: 'Acme Corp', docsCreated: 98, docsEdited: 634, aiRequests: 987, tasksDone: 103, messagesCount: 1876, lastActive: '4 min ago', tokensUsed: 328000 },
  { id: 'user-003', name: 'Jordan Kim', initials: 'JK', role: 'Member', workspace: 'Engineering', docsCreated: 67, docsEdited: 412, aiRequests: 756, tasksDone: 134, messagesCount: 1203, lastActive: '12 min ago', tokensUsed: 245000 },
  { id: 'user-004', name: 'Sofia Reyes', initials: 'SR', role: 'Member', workspace: 'Design Studio', docsCreated: 89, docsEdited: 523, aiRequests: 612, tasksDone: 78, messagesCount: 987, lastActive: '1 hr ago', tokensUsed: 198000 },
  { id: 'user-005', name: 'Aiden Walsh', initials: 'AW', role: 'Admin', workspace: 'Engineering', docsCreated: 54, docsEdited: 387, aiRequests: 891, tasksDone: 112, messagesCount: 1432, lastActive: '2 hr ago', tokensUsed: 289000 },
  { id: 'user-006', name: 'Mei Lin', initials: 'ML', role: 'Member', workspace: 'Design Studio', docsCreated: 76, docsEdited: 298, aiRequests: 445, tasksDone: 56, messagesCount: 678, lastActive: 'Yesterday', tokensUsed: 143000 },
  { id: 'user-007', name: 'Tobias Grant', initials: 'TG', role: 'Guest', workspace: 'Acme Corp', docsCreated: 12, docsEdited: 89, aiRequests: 78, tasksDone: 14, messagesCount: 234, lastActive: '3 days ago', tokensUsed: 24000 },
  { id: 'user-008', name: 'Amara Osei', initials: 'AO', role: 'Member', workspace: 'Acme Corp', docsCreated: 61, docsEdited: 341, aiRequests: 534, tasksDone: 89, messagesCount: 1123, lastActive: '5 hr ago', tokensUsed: 167000 },
];

const roleBadge = (role: Contributor['role']) => {
  const map = {
    Owner: 'badge-owner',
    Admin: 'badge-admin',
    Member: 'badge-member',
    Guest: 'badge-guest',
  };
  return map[role];
};

type SortKey = keyof Pick<Contributor, 'docsCreated' | 'aiRequests' | 'tasksDone' | 'tokensUsed'>;

export default function ContributorTable() {
  const [sortKey, setSortKey] = useState<SortKey>('aiRequests');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

  const sorted = [...contributors].sort((a, b) => {
    return sortDir === 'desc' ? b[sortKey] - a[sortKey] : a[sortKey] - b[sortKey];
  });

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'desc' ? 'asc' : 'desc');
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const SortIcon = ({ col }: { col: SortKey }) => {
    if (sortKey !== col) return <ArrowUpDown size={11} className="text-muted-foreground/40" />;
    return sortDir === 'desc'
      ? <ChevronDown size={11} className="text-primary" />
      : <ChevronUp size={11} className="text-primary" />;
  };

  return (
    <div className="card-elevated">
      <div className="px-5 py-4 border-b border-border flex items-center justify-between">
        <div>
          <h3 className="text-sm font-600 text-foreground">Top Contributors</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Activity ranking — last 30 days</p>
        </div>
        <span className="text-xs text-muted-foreground">{contributors.length} members</span>
      </div>
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-4 py-3 text-muted-foreground font-500 whitespace-nowrap">Member</th>
              <th className="text-left px-3 py-3 text-muted-foreground font-500 whitespace-nowrap">Role</th>
              <th className="text-left px-3 py-3 text-muted-foreground font-500 whitespace-nowrap">Workspace</th>
              <th
                className="text-right px-3 py-3 text-muted-foreground font-500 whitespace-nowrap cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('docsCreated')}
              >
                <div className="flex items-center justify-end gap-1">
                  Docs <SortIcon col="docsCreated" />
                </div>
              </th>
              <th
                className="text-right px-3 py-3 text-muted-foreground font-500 whitespace-nowrap cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('aiRequests')}
              >
                <div className="flex items-center justify-end gap-1">
                  AI Reqs <SortIcon col="aiRequests" />
                </div>
              </th>
              <th
                className="text-right px-3 py-3 text-muted-foreground font-500 whitespace-nowrap cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('tasksDone')}
              >
                <div className="flex items-center justify-end gap-1">
                  Tasks <SortIcon col="tasksDone" />
                </div>
              </th>
              <th
                className="text-right px-3 py-3 text-muted-foreground font-500 whitespace-nowrap cursor-pointer hover:text-foreground transition-colors"
                onClick={() => handleSort('tokensUsed')}
              >
                <div className="flex items-center justify-end gap-1">
                  Tokens <SortIcon col="tokensUsed" />
                </div>
              </th>
              <th className="text-right px-4 py-3 text-muted-foreground font-500 whitespace-nowrap">Last Active</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((c, i) => (
              <tr
                key={c.id}
                className="border-b border-border/50 hover:bg-muted/30 transition-colors duration-100 group"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded-full bg-gradient-brand flex items-center justify-center text-white text-[10px] font-700 shrink-0">
                      {c.initials}
                    </div>
                    <div>
                      <p className="font-500 text-foreground">{c.name}</p>
                    </div>
                    {i === 0 && (
                      <span className="text-[9px] font-600 px-1.5 py-0.5 rounded bg-primary/20 text-primary ml-1">#1</span>
                    )}
                  </div>
                </td>
                <td className="px-3 py-3">
                  <span className={`text-[10px] font-600 px-2 py-0.5 rounded-full ${roleBadge(c.role)}`}>
                    {c.role}
                  </span>
                </td>
                <td className="px-3 py-3 text-muted-foreground">{c.workspace}</td>
                <td className="px-3 py-3 text-right tabular-nums text-foreground">{c.docsCreated}</td>
                <td className="px-3 py-3 text-right tabular-nums text-foreground">{c.aiRequests.toLocaleString()}</td>
                <td className="px-3 py-3 text-right tabular-nums text-foreground">{c.tasksDone}</td>
                <td className="px-3 py-3 text-right tabular-nums text-muted-foreground">
                  {(c.tokensUsed / 1000).toFixed(0)}K
                </td>
                <td className="px-4 py-3 text-right text-muted-foreground">{c.lastActive}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}