import React from 'react';
import { FileText, MessageSquare, Bot, CheckCircle, UserPlus, Database, AlertTriangle } from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


interface ActivityItem {
  id: string;
  type: 'doc' | 'message' | 'ai' | 'task' | 'user' | 'kb' | 'alert';
  user: string;
  initials: string;
  action: string;
  target: string;
  time: string;
  workspace: string;
}

const activities: ActivityItem[] = [
  { id: 'act-001', type: 'alert', user: 'System', initials: '!', action: 'AI quota 89% consumed', target: 'Acme Corp workspace', time: '2 min ago', workspace: 'Acme Corp' },
  { id: 'act-002', type: 'doc', user: 'Marcus Alvarez', initials: 'MA', action: 'created document', target: 'Q3 Product Roadmap', time: '8 min ago', workspace: 'Acme Corp' },
  { id: 'act-003', type: 'ai', user: 'Priya Nair', initials: 'PN', action: 'summarized document via AI', target: 'Engineering Spec v2.4', time: '14 min ago', workspace: 'Engineering' },
  { id: 'act-004', type: 'task', user: 'Jordan Kim', initials: 'JK', action: 'completed task', target: 'API Rate Limiter Implementation', time: '31 min ago', workspace: 'Engineering' },
  { id: 'act-005', type: 'kb', user: 'Sofia Reyes', initials: 'SR', action: 'uploaded to knowledge base', target: 'Brand Guidelines 2026.pdf', time: '45 min ago', workspace: 'Design Studio' },
  { id: 'act-006', type: 'user', user: 'Aiden Walsh', initials: 'AW', action: 'invited member', target: 'Tobias Grant as Guest', time: '1 hr ago', workspace: 'Acme Corp' },
  { id: 'act-007', type: 'message', user: 'Mei Lin', initials: 'ML', action: 'sent 47 messages in', target: '#design-feedback', time: '2 hr ago', workspace: 'Design Studio' },
  { id: 'act-008', type: 'doc', user: 'Amara Osei', initials: 'AO', action: 'shared document with team', target: 'Customer Onboarding Flow', time: '3 hr ago', workspace: 'Acme Corp' },
];

const typeConfig = {
  doc: { icon: FileText, color: 'text-primary', bg: 'bg-primary/10' },
  message: { icon: MessageSquare, color: 'text-accent', bg: 'bg-accent/10' },
  ai: { icon: Bot, color: 'text-primary', bg: 'bg-primary/10' },
  task: { icon: CheckCircle, color: 'text-success', bg: 'bg-success/10' },
  user: { icon: UserPlus, color: 'text-accent', bg: 'bg-accent/10' },
  kb: { icon: Database, color: 'text-warning', bg: 'bg-warning/10' },
  alert: { icon: AlertTriangle, color: 'text-danger', bg: 'bg-danger/10' },
};

export default function ActivityFeed() {
  return (
    <div className="card-elevated flex flex-col h-full">
      <div className="px-5 py-4 border-b border-border flex items-center justify-between shrink-0">
        <div>
          <h3 className="text-sm font-600 text-foreground">Activity Feed</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Live workspace events</p>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
          <span className="text-[10px] text-muted-foreground">Live</span>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-3">
        {activities.map((item) => {
          const config = typeConfig[item.type];
          const Icon = config.icon;
          const isAlert = item.type === 'alert';
          return (
            <div
              key={item.id}
              className={`flex items-start gap-3 p-2.5 rounded-lg transition-colors hover:bg-muted/30 ${isAlert ? 'bg-danger/5 border border-danger/20' : ''}`}
            >
              <div className={`w-7 h-7 rounded-full ${config.bg} flex items-center justify-center shrink-0 mt-0.5`}>
                <Icon size={12} className={config.color} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs leading-relaxed">
                  <span className={`font-600 ${isAlert ? 'text-danger' : 'text-foreground'}`}>
                    {item.user}
                  </span>{' '}
                  <span className="text-muted-foreground">{item.action}</span>{' '}
                  <span className="font-500 text-foreground truncate">{item.target}</span>
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] text-muted-foreground/60">{item.time}</span>
                  <span className="text-[10px] text-muted-foreground/40">·</span>
                  <span className="text-[10px] text-muted-foreground/60">{item.workspace}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}