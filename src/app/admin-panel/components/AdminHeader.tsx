import React from 'react';
import { Shield, Download, Settings } from 'lucide-react';

export default function AdminHeader() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
          <Shield size={16} className="text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-700 text-foreground tracking-tight">Admin Panel</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Platform administration — WorkspaceAI Enterprise
            <span className="ml-2 text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-600">SUPERADMIN</span>
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button className="flex items-center gap-1.5 px-3 py-2 text-sm text-muted-foreground bg-card border border-border rounded-lg hover:bg-muted transition-colors">
          <Download size={13} />
          Export Logs
        </button>
        <button className="flex items-center gap-1.5 px-3 py-2 text-sm text-muted-foreground bg-card border border-border rounded-lg hover:bg-muted transition-colors">
          <Settings size={13} />
          Platform Settings
        </button>
      </div>
    </div>
  );
}