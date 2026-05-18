'use client';
import React, { useState } from 'react';
import LoginForm from './LoginForm';
import SignUpForm from './SignUpForm';
import AppLogo from '@/components/ui/AppLogo';
import { Bot, FileText, Zap, Users, Shield, CheckCircle } from 'lucide-react';

const features = [
  { icon: Bot, label: 'AI Assistant', desc: 'GPT-powered chat, summarization & smart rewrites' },
  { icon: FileText, label: 'Live Collaboration', desc: 'Real-time document editing with cursor presence' },
  { icon: Zap, label: 'Instant Automation', desc: 'AI-generated tasks, meeting notes & suggestions' },
  { icon: Users, label: 'Team Workspaces', desc: 'Role-based access across unlimited workspaces' },
  { icon: Shield, label: 'Enterprise Security', desc: 'SOC 2 Type II, RBAC, CSRF & XSS protection' },
];

export default function AuthScreen() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left Panel — Brand */}
      <div className="hidden lg:flex lg:w-[55%] xl:w-[58%] relative flex-col justify-between p-10 xl:p-14 mesh-bg overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-accent/8 blur-3xl" />
          <div className="absolute top-[40%] left-[50%] w-[30%] h-[30%] rounded-full bg-primary/6 blur-2xl" />
        </div>

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <AppLogo size={36} />
          <span className="text-xl font-700 text-foreground tracking-tight">WorkspaceAI</span>
        </div>

        {/* Hero text */}
        <div className="relative z-10 flex-1 flex flex-col justify-center py-12">
          <div className="mb-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 w-fit">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-500 text-primary">Now in GA — 1,200+ teams onboarded</span>
          </div>
          <h1 className="text-4xl xl:text-5xl font-800 text-foreground leading-tight mt-4 mb-4 tracking-tight">
            Your team's
            <br />
            <span className="text-gradient-primary">AI-powered</span>
            <br />
            second brain
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed max-w-md">
            Docs, chat, tasks, and AI assistance — unified in one workspace that learns from your team's knowledge.
          </p>

          {/* Feature list */}
          <div className="mt-8 space-y-3">
            {features?.map((f) => (
              <div key={`feat-${f?.label}`} className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                  <f.icon size={13} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm font-600 text-foreground">{f?.label}</p>
                  <p className="text-xs text-muted-foreground">{f?.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Social proof */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 p-4 card-glass rounded-xl border border-border/50">
            <div className="flex -space-x-2">
              {['MA', 'PN', 'JK', 'SR', 'AW']?.map((init) => (
                <div key={`avatar-${init}`} className="w-7 h-7 rounded-full bg-gradient-brand border-2 border-background flex items-center justify-center text-white text-[9px] font-700">
                  {init}
                </div>
              ))}
            </div>
            <div>
              <p className="text-xs font-600 text-foreground">1,247 teams trust WorkspaceAI</p>
              <div className="flex items-center gap-1 mt-0.5">
                {[1,2,3,4,5]?.map((s) => (
                  <CheckCircle key={`star-${s}`} size={10} className="text-warning" />
                ))}
                <span className="text-[10px] text-muted-foreground ml-1">4.9/5 from 840 reviews</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Right Panel — Auth Form */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-10 overflow-y-auto">
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <AppLogo size={32} />
          <span className="text-lg font-700 text-foreground">WorkspaceAI</span>
        </div>

        <div className="w-full max-w-[400px]">
          {/* Mode tabs */}
          <div className="flex items-center gap-1 bg-muted rounded-xl p-1 mb-6">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-2 text-sm font-500 rounded-lg transition-all duration-150 ${
                mode === 'login' ? 'bg-card text-foreground shadow-card' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode('signup')}
              className={`flex-1 py-2 text-sm font-500 rounded-lg transition-all duration-150 ${
                mode === 'signup' ? 'bg-card text-foreground shadow-card' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Create Account
            </button>
          </div>

          {mode === 'login' ? (
            <LoginForm onSwitchMode={() => setMode('signup')} />
          ) : (
            <SignUpForm onSwitchMode={() => setMode('login')} />
          )}
        </div>
      </div>
    </div>
  );
}