import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { getLockoutStatus, verifyAdminCredentials } from '../../utils/adminAuth';

interface AdminLoginGateProps {
  onAuthenticated: () => void;
}

export function AdminLoginGate({ onAuthenticated }: AdminLoginGateProps) {
  const [accessId, setAccessId] = useState('');
  const [password, setPassword] = useState('');
  const [showAccessId, setShowAccessId] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [lockSeconds, setLockSeconds] = useState(() => {
    const status = getLockoutStatus();
    return status.locked ? Math.ceil(status.remainingMs / 1000) : 0;
  });

  useEffect(() => {
    if (lockSeconds <= 0) return;
    const timer = window.setInterval(() => {
      const status = getLockoutStatus();
      setLockSeconds(status.locked ? Math.ceil(status.remainingMs / 1000) : 0);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [lockSeconds]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const result = await verifyAdminCredentials(accessId, password);
      if (result.ok) {
        setAccessId('');
        setPassword('');
        onAuthenticated();
      } else {
        setError(result.error || 'Authentication failed.');
        if (result.lockedMs) {
          setLockSeconds(Math.ceil(result.lockedMs / 1000));
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#F8FAFC] via-[#EFF6FF] to-[#FDF2F8] px-4 py-10">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border-2 border-[#1E3A8A]/20 bg-white shadow-xl">
        <div className="rainbow-strip h-2 w-full" aria-hidden="true" />
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1E3A8A] text-white shadow-sm">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <span className="inline-block rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#1E3A8A]">
                Protected Portal
              </span>
              <h1 className="mt-0.5 font-display text-xl font-bold text-[#111827] sm:text-2xl">
                Kwality Publications Admin
              </h1>
            </div>
          </div>

          <p className="mt-3 text-xs font-medium leading-relaxed text-[#4B5563]">
            Authorized access only. Enter your protected Admin Access ID and Security Password to
            manage Series, Gallery, Bottom Contact details, and Leads.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" autoComplete="off">
            <div>
              <label
                htmlFor="admin-access-id"
                className="block text-xs font-extrabold uppercase tracking-wider text-[#1E293B]"
              >
                Admin Access ID
              </label>
              <div className="relative mt-1.5">
                <KeyRound
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                  aria-hidden="true"
                />
                <input
                  id="admin-access-id"
                  type={showAccessId ? 'text' : 'password'}
                  value={accessId}
                  onChange={(e) => setAccessId(e.target.value)}
                  disabled={lockSeconds > 0 || submitting}
                  required
                  placeholder="Enter Admin Access ID"
                  className="w-full rounded-xl border-2 border-[#CBD5E1] bg-[#F8FAFC] py-2.5 pl-10 pr-10 text-sm font-semibold text-[#0F172A] focus:border-[#1E3A8A] focus:bg-white focus:outline-none disabled:opacity-60"
                />
                <button
                  type="button"
                  onClick={() => setShowAccessId((prev) => !prev)}
                  aria-label={showAccessId ? 'Hide Admin Access ID' : 'Show Admin Access ID'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A]"
                >
                  {showAccessId ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-extrabold uppercase tracking-wider text-[#1E293B]"
              >
                Security Password
              </label>
              <div className="relative mt-1.5">
                <Lock
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                  aria-hidden="true"
                />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={lockSeconds > 0 || submitting}
                  required
                  placeholder="Enter Security Password"
                  className="w-full rounded-xl border-2 border-[#CBD5E1] bg-[#F8FAFC] py-2.5 pl-10 pr-10 text-sm font-semibold text-[#0F172A] focus:border-[#1E3A8A] focus:bg-white focus:outline-none disabled:opacity-60"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A]"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-bold text-[#991B1B]"
              >
                {error}
              </div>
            )}

            {lockSeconds > 0 && (
              <div className="rounded-xl border border-[#FCD34D] bg-[#FFFBEB] px-3.5 py-2.5 text-xs font-bold text-[#92400E]">
                Login temporarily locked for {lockSeconds}s due to repeated invalid attempts.
              </div>
            )}

            <button
              type="submit"
              disabled={lockSeconds > 0 || submitting}
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#1E3A8A] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition-colors hover:bg-[#BE185D] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>{submitting ? 'Verifying...' : 'Unlock Admin Panel'}</span>
            </button>
          </form>

          <div className="mt-6 border-t border-[#E2E8F0] pt-4 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1E3A8A] hover:underline"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Main Website</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
