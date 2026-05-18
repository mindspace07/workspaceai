'use client';
import React, { useState } from 'react';
import Link from 'next/link';

import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  CheckSquare,
  Bot,
  Database,
  Bell,
  Settings,
  ChevronLeft,
  ChevronRight,
  Shield,
  Users,
  Hash,
  Zap,
  LogOut,
  ChevronsUpDown,
} from 'lucide-react';

interface SidebarProps {
  activeRoute?: string;
}

const navGroups = [
  {
    label: 'Overview',
    items: [
      { icon: LayoutDashboard, label: 'Analytics', href: '/analytics-dashboard', badge: null },
    ],
  },
  {
    label: 'Workspace',
    items: [
      { icon: FileText, label: 'Documents', href: '#', badge: null },
      { icon: Hash, label: 'Channels', href: '#', badge: '3' },
      { icon: MessageSquare, label: 'Messages', href: '#', badge: '12' },
      { icon: CheckSquare, label: 'Tasks', href: '#', badge: null },
    ],
  },
  {
    label: 'AI Platform',
    items: [
      { icon: Bot, label: 'AI Assistant', href: '#', badge: null },
      { icon: Database, label: 'Knowledge Base', href: '#', badge: null },
      { icon: Zap, label: 'Automations', href: '#', badge: null },
    ],
  },
  {
    label: 'Admin',
    items: [
      { icon: Shield, label: 'Admin Panel', href: '/admin-panel', badge: '5' },
      { icon: Users, label: 'Team', href: '#', badge: null },
      { icon: Bell, label: 'Notifications', href: '#', badge: '8' },
      { icon: Settings, label: 'Settings', href: '#', badge: null },
    ],
  },
];

const workspaces = [
  { id: 'ws-1', name: 'Acme Corp', initials: 'AC', color: 'bg-primary' },
  { id: 'ws-2', name: 'Design Studio', initials: 'DS', color: 'bg-accent' },
  { id: 'ws-3', name: 'Engineering', initials: 'EG', color: 'bg-success' },
];

export default function Sidebar({ activeRoute }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [activeWorkspace, setActiveWorkspace] = useState(workspaces[0]);
  const [showWorkspacePicker, setShowWorkspacePicker] = useState(false);

  return (
    <aside
      className="relative flex flex-col h-screen border-r border-border transition-all duration-300 ease-in-out shrink-0"
      style={{ width: collapsed ? '64px' : '240px', background: 'var(--card)' }}
    >
      {/* Workspace Switcher */}
      <div className="relative p-3 border-b border-border">
        <button
          onClick={() => !collapsed && setShowWorkspacePicker(!showWorkspacePicker)}
          className="w-full flex items-center gap-2.5 rounded-lg px-2 py-2 hover:bg-muted transition-colors duration-150"
        >
          <div className={`${activeWorkspace.color} w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold shrink-0`}>
            {activeWorkspace.initials}
          </div>
          {!collapsed && (
            <>
              <span className="text-sm font-600 text-foreground truncate flex-1 text-left">
                {activeWorkspace.name}
              </span>
              <ChevronsUpDown size={14} className="text-muted-foreground shrink-0" />
            </>
          )}
        </button>

        {showWorkspacePicker && !collapsed && (
          <div className="absolute left-3 right-3 top-full mt-1 z-50 card-elevated shadow-modal animate-scale-in py-1">
            {workspaces.map((ws) => (
              <button
                key={ws.id}
                onClick={() => { setActiveWorkspace(ws); setShowWorkspacePicker(false); }}
                className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-muted transition-colors text-left"
              >
                <div className={`${ws.color} w-6 h-6 rounded-md flex items-center justify-center text-white text-xs font-bold`}>
                  {ws.initials}
                </div>
                <span className="text-sm text-foreground">{ws.name}</span>
                {ws.id === activeWorkspace.id && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
                )}
              </button>
            ))}
            <div className="border-t border-border mt-1 pt-1">
              <button className="w-full flex items-center gap-2.5 px-3 py-2 hover:bg-muted transition-colors text-sm text-muted-foreground">
                + New Workspace
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Nav Groups */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin py-2">
        {navGroups.map((group) => (
          <div key={`group-${group.label}`} className="mb-4">
            {!collapsed && (
              <p className="px-4 py-1 text-[10px] font-600 uppercase tracking-widest text-muted-foreground">
                {group.label}
              </p>
            )}
            {group.items.map((item) => {
              const isActive = activeRoute === item.href || (item.href === '/' && activeRoute === '/');
              return (
                <Link
                  key={`nav-${item.href}-${item.label}`}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  className={`relative flex items-center gap-3 mx-2 px-3 py-2 rounded-lg text-sm font-500 transition-all duration-150 group ${
                    isActive
                      ? 'sidebar-item-active' :'text-muted-foreground sidebar-item-hover'
                  }`}
                >
                  <item.icon size={16} className="shrink-0" />
                  {!collapsed && (
                    <span className="flex-1 truncate">{item.label}</span>
                  )}
                  {!collapsed && item.badge && (
                    <span className="px-1.5 py-0.5 text-[10px] font-600 rounded-full bg-primary/20 text-primary">
                      {item.badge}
                    </span>
                  )}
                  {collapsed && item.badge && (
                    <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-primary" />
                  )}
                  {collapsed && (
                    <div className="absolute left-full ml-2 px-2 py-1 bg-card border border-border rounded text-xs text-foreground whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
                      {item.label}
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User Footer */}
      <div className="border-t border-border p-3">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-full bg-gradient-brand flex items-center justify-center text-white text-xs font-bold shrink-0">
            MA
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-600 text-foreground truncate">Marcus Alvarez</p>
              <p className="text-[10px] text-muted-foreground truncate">Owner</p>
            </div>
          )}
          {!collapsed && (
            <button className="p-1 hover:bg-muted rounded transition-colors">
              <LogOut size={13} className="text-muted-foreground" />
            </button>
          )}
        </div>
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-card border border-border flex items-center justify-center hover:bg-muted transition-colors z-10 shadow-card"
      >
        {collapsed
          ? <ChevronRight size={12} className="text-muted-foreground" />
          : <ChevronLeft size={12} className="text-muted-foreground" />
        }
      </button>
    </aside>
  );
}