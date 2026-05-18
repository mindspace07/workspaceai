'use client';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, Loader2, Check, X } from 'lucide-react';
import { toast } from 'sonner';

interface SignUpValues {
  fullName: string;
  email: string;
  password: string;
  workspaceName: string;
  inviteCode: string;
  role: 'Owner' | 'Member';
  agreeTerms: boolean;
}

interface Props {
  onSwitchMode: () => void;
}

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    { label: 'At least 8 characters', pass: password.length >= 8 },
    { label: 'Contains uppercase', pass: /[A-Z]/.test(password) },
    { label: 'Contains number', pass: /[0-9]/.test(password) },
    { label: 'Contains symbol', pass: /[^A-Za-z0-9]/.test(password) },
  ];
  const score = checks.filter(c => c.pass).length;
  const colors = ['bg-danger', 'bg-warning', 'bg-warning', 'bg-success', 'bg-success'];
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];

  if (!password) return null;

  return (
    <div className="mt-2">
      <div className="flex items-center gap-1.5 mb-1.5">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={`strength-bar-${i}`}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
              i <= score ? colors[score] : 'bg-muted'
            }`}
          />
        ))}
        <span className="text-[10px] text-muted-foreground ml-1 w-10">{labels[score]}</span>
      </div>
      <div className="grid grid-cols-2 gap-1">
        {checks.map((c) => (
          <div key={`check-${c.label}`} className="flex items-center gap-1">
            {c.pass
              ? <Check size={9} className="text-success shrink-0" />
              : <X size={9} className="text-muted-foreground/40 shrink-0" />
            }
            <span className={`text-[10px] ${c.pass ? 'text-foreground' : 'text-muted-foreground/50'}`}>
              {c.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SignUpForm({ onSwitchMode }: Props) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, watch, formState: { errors } } = useForm<SignUpValues>({
    defaultValues: { fullName: '', email: '', password: '', workspaceName: '', inviteCode: '', role: 'Owner', agreeTerms: false },
  });

  const password = watch('password');
  const role = watch('role');

  const onSubmit = async (data: SignUpValues) => {
    setIsLoading(true);
    // BACKEND INTEGRATION: POST /api/auth/register — creates user, workspace, sends verification email
    await new Promise(r => setTimeout(r, 1800));
    toast.success('Account created! Check your email to verify your address.');
    setIsLoading(false);
  };

  return (
    <div className="animate-slide-up">
      <div className="mb-5">
        <h2 className="text-xl font-700 text-foreground">Create your account</h2>
        <p className="text-sm text-muted-foreground mt-1">Start your 14-day free trial — no credit card required</p>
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
        <span className="text-xs text-muted-foreground">or create with email</span>
        <div className="flex-1 h-px bg-border" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
        <div>
          <label className="block text-xs font-600 text-foreground mb-1.5">Full name</label>
          <input
            type="text"
            placeholder="Marcus Alvarez"
            className="w-full px-3 py-2.5 bg-input border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-colors"
            {...register('fullName', { required: 'Full name is required', minLength: { value: 2, message: 'Name must be at least 2 characters' } })}
          />
          {errors.fullName && <p className="text-danger text-xs mt-1">{errors.fullName.message}</p>}
        </div>

        <div>
          <label className="block text-xs font-600 text-foreground mb-1.5">Work email</label>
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
          <label className="block text-xs font-600 text-foreground mb-1.5">Password</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a strong password"
              className="w-full px-3 py-2.5 pr-10 bg-input border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-colors"
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 8, message: 'Minimum 8 characters' },
              })}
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
          <PasswordStrength password={password} />
        </div>

        {/* Role Selection */}
        <div>
          <label className="block text-xs font-600 text-foreground mb-1.5">
            Account type
            <span className="ml-1 text-muted-foreground font-400">— how will you use WorkspaceAI?</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['Owner', 'Member'] as const).map((r) => (
              <label
                key={`role-${r}`}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border cursor-pointer transition-all duration-150 ${
                  role === r
                    ? 'border-primary bg-primary/8' :'border-border hover:border-border/80 bg-input'
                }`}
              >
                <input
                  type="radio"
                  value={r}
                  className="sr-only"
                  {...register('role')}
                />
                <div className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  role === r ? 'border-primary' : 'border-muted-foreground'
                }`}>
                  {role === r && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                </div>
                <div>
                  <p className="text-xs font-600 text-foreground">{r}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {r === 'Owner' ? 'Create workspace' : 'Join with invite'}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </div>

        {role === 'Owner' ? (
          <div>
            <label className="block text-xs font-600 text-foreground mb-1.5">Workspace name</label>
            <p className="text-[11px] text-muted-foreground mb-1.5">This will be your team's primary workspace</p>
            <input
              type="text"
              placeholder="e.g. Acme Corp, Engineering Team"
              className="w-full px-3 py-2.5 bg-input border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-colors"
              {...register('workspaceName', {
                validate: (v) => role !== 'Owner' || v.length > 0 || 'Workspace name is required for Owners',
              })}
            />
            {errors.workspaceName && <p className="text-danger text-xs mt-1">{errors.workspaceName.message}</p>}
          </div>
        ) : (
          <div>
            <label className="block text-xs font-600 text-foreground mb-1.5">Invite code</label>
            <p className="text-[11px] text-muted-foreground mb-1.5">Ask your workspace admin for the invite code</p>
            <input
              type="text"
              placeholder="e.g. ACME-XK9T2"
              className="w-full px-3 py-2.5 bg-input border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-colors font-mono uppercase tracking-wider"
              {...register('inviteCode')}
            />
          </div>
        )}

        <div className="flex items-start gap-2 pt-1">
          <input
            type="checkbox"
            id="agreeTerms"
            className="w-3.5 h-3.5 rounded border-border accent-primary mt-0.5 shrink-0"
            {...register('agreeTerms', { required: 'You must agree to the terms' })}
          />
          <label htmlFor="agreeTerms" className="text-xs text-muted-foreground cursor-pointer leading-relaxed">
            I agree to WorkspaceAI's{' '}
            <span className="text-primary hover:underline cursor-pointer">Terms of Service</span>
            {' '}and{' '}
            <span className="text-primary hover:underline cursor-pointer">Privacy Policy</span>
          </label>
        </div>
        {errors.agreeTerms && <p className="text-danger text-xs">{errors.agreeTerms.message}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-primary text-primary-foreground text-sm font-600 rounded-xl hover:bg-primary/90 transition-colors active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
          style={{ minHeight: '42px' }}
        >
          {isLoading ? (
            <>
              <Loader2 size={14} className="animate-spin" />
              Creating your workspace...
            </>
          ) : 'Create Free Account'}
        </button>
      </form>

      <p className="text-center text-xs text-muted-foreground mt-4">
        Already have an account?{' '}
        <button onClick={onSwitchMode} className="text-primary hover:text-primary/80 font-500 transition-colors">
          Sign in
        </button>
      </p>
    </div>
  );
}