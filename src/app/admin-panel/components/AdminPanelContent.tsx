'use client';
import React, { useState } from 'react';
import AdminHeader from './AdminHeader';
import AdminHealthKPIs from './AdminHealthKPIs';
import UsersTab from './UsersTab';
import WorkspacesTab from './WorkspacesTab';
import AIQuotasTab from './AIQuotasTab';
import SystemLogsTab from './SystemLogsTab';

type TabId = 'users' | 'workspaces' | 'quotas' | 'logs';

const tabs: { id: TabId; label: string; badge?: string }[] = [
  { id: 'users', label: 'Users', badge: '1,247' },
  { id: 'workspaces', label: 'Workspaces', badge: '89' },
  { id: 'quotas', label: 'AI Quotas', badge: '3 alerts' },
  { id: 'logs', label: 'System Logs' },
];

export default function AdminPanelContent() {
  const [activeTab, setActiveTab] = useState<TabId>('users');

  return (
    <div className="min-h-screen p-6 xl:p-8 2xl:p-10 max-w-screen-2xl mx-auto">
      <AdminHeader />
      <AdminHealthKPIs />

      {/* Tab Nav */}
      <div className="flex items-center gap-1 border-b border-border mb-6 overflow-x-auto scrollbar-thin">
        {tabs.map((tab) => (
          <button
            key={`admin-tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-500 whitespace-nowrap border-b-2 transition-all duration-150 ${
              activeTab === tab.id
                ? 'border-primary text-foreground'
                : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.label}
            {tab.badge && (
              <span className={`text-[10px] font-600 px-1.5 py-0.5 rounded-full ${
                tab.badge.includes('alert')
                  ? 'bg-danger/15 text-danger' :'bg-muted text-muted-foreground'
              }`}>
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === 'users' && <UsersTab />}
        {activeTab === 'workspaces' && <WorkspacesTab />}
        {activeTab === 'quotas' && <AIQuotasTab />}
        {activeTab === 'logs' && <SystemLogsTab />}
      </div>
    </div>
  );
}