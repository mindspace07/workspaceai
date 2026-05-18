'use client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Loader2, Copy, Check } from 'lucide-react';
import { toast } from 'sonner';

interface LoginValues {
  email: string;
  password: string;
  rememberMe: boolean;
}

const demoAccounts = [
  { role: 'Owner', email: 'marcus.alvarez@acmecorp.ai', password: 'Demo@WorkspaceAI2026' },
  { role: 'Admin', email: 'priya.nair@acmecorp.ai', password: 'Admin@WorkspaceAI2026' },
  { role: 'Member', email: 'jordan.kim@acmecorp.ai', password: 'Member@WorkspaceAI2026' },
  { role: 'Guest', email: 'tobias.grant@acmecorp.ai', password: 'Guest@WorkspaceAI2026' },
];

interface Props {
  onSwitchMode: () => void;
}

export default function LoginForm({ onSwitchMode }: Props) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<LoginValues>({
    defaultValues: { email: '', password: '', rememberMe: false },
  });

  const onSubmit = async (data: LoginValues) => {
    setIsLoading(true);
    // BACKEND INTEGRATION: POST /api/auth/login — JWT + refresh token response
    await new Promise(r => setTimeout(r, 1500));
    const validEmails = demoAccounts.map(d => d.email);
    const validPwds = demoAccounts.map(d => d.password);
    if (!validEmails.includes(data.email) || !validPwds.includes(data.password)) {
      setIsLoading(false);
      toast.error('Invalid credentials — use the demo accounts below to sign in');
      return;
    }
    toast.success('Signed in successfully — redirecting...');
    setIsLoading(false);
    setTimeout(() => { window.location.href = '/'; }, 800);
  };

  const autofill = (acc: typeof demoAccounts[0]) => {
    setValue('email', acc.email);
    setValue('password', acc.password);
    toast.success(`Autofilled ${acc.role} credentials`);
  };

  const copyToClipboard = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1500);
  };

  return (
    <div className="animate-slide-up">
      <div className="mb-6">
        <h2 className="text-xl font-700 text-foreground">Welcome back</h2>
        <p className="text-sm text-muted-foreground mt-1">Sign in to your WorkspaceAI account</p>
      </div>

      {/* Google OAuth */}
      <button
        type="button"
        className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 bg-card border border-border rounded-xl text-sm font-500 text-foreground hover:bg-muted transition-colors mb-4"
      >
        <svg width="16" height="16" viewBox="0 0 24 24">
          <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
          <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
          <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
        </svg>
        Continue with Google
      </button>

      <div className="flex items-center gap-3 mb-4">
        <div className="flex-1 h-px bg-border" />
        <span className="text-xs text-muted-foreground">or sign in with email</span>
        <div className="flex-1 h-px bg-border" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-xs font-600 text-foreground mb-1.5">
            Email address
          </label>
          <input
            type="email"
            placeholder="you@company.com"
            className="w-full px-3 py-2.5 bg-input border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-colors"
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' },
            })}
          />
          {errors.email && <p className="text-danger text-xs mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-600 text-foreground">Password</label>
            <button type="button" className="text-xs text-primary hover:text-primary/80 transition-colors">
              Forgot password?
            </button>
          </div>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              className="w-full px-3 py-2.5 pr-10 bg-input border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-colors"
              {...register('password', { required: 'Password is required' })}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
            </button>
          </div>
          {errors.password && <p className="text-danger text-xs mt-1">{errors.password.message}</p>}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="rememberMe"
            className="w-3.5 h-3.5 rounded border-border accent-primary"
            {...register('rememberMe')}
          />
          <label htmlFor="rememberMe" className="text-xs text-muted-foreground cursor-pointer">
            Keep me signed in for 30 days
          </label>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-primary text-primary-foreground text-sm font-600 rounded-xl hover:bg-primary/90 transition-colors active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
          style={{ minHeight: '42px' }}
        >
          {isLoading ? (
            <>
              <Loader2 size={14} className="animate-spin" />
              Signing in...
            </>
          ) : 'Sign In'}
        </button>
      </form>

      <p className="text-center text-xs text-muted-foreground mt-4">
        Don't have an account?{' '}
        <button onClick={onSwitchMode} className="text-primary hover:text-primary/80 font-500 transition-colors">
          Create one free
        </button>
      </p>

      {/* Demo Credentials */}
      <div className="mt-5 p-4 rounded-xl bg-muted/40 border border-border/60">
        <p className="text-[11px] font-600 text-muted-foreground uppercase tracking-wider mb-3">
          Demo Accounts — Click to autofill
        </p>
        <div className="space-y-1.5">
          {demoAccounts.map((acc) => (
            <div key={`demo-${acc.role}`} className="flex items-center gap-2">
              <span
                className={`text-[10px] font-600 px-1.5 py-0.5 rounded-full shrink-0 ${
                  acc.role === 'Owner' ? 'badge-owner' :
                  acc.role === 'Admin' ? 'badge-admin' :
                  acc.role === 'Member' ? 'badge-member' : 'badge-guest'
                }`}
              >
                {acc.role}
              </span>
              <button
                onClick={() => autofill(acc)}
                className="flex-1 text-left text-[11px] text-muted-foreground hover:text-foreground transition-colors font-mono truncate"
              >
                {acc.email}
              </button>
              <button
                onClick={() => copyToClipboard(acc.email, `email-${acc.role}`)}
                className="shrink-0 p-1 hover:bg-muted rounded transition-colors"
              >
                {copiedField === `email-${acc.role}`
                  ? <Check size={11} className="text-success" />
                  : <Copy size={11} className="text-muted-foreground" />
                }
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}