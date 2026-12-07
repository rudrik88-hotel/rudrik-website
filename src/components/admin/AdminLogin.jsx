import { useState } from 'react';
import {
  ArrowLeft,
  BedDouble,
  CalendarDays,
  Eye,
  EyeOff,
  ImagePlus,
  IndianRupee,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { Spinner } from './AdminUI';

const PERKS = [
  {
    icon: IndianRupee,
    title: 'Live room rates',
    text: 'Change a nightly price and it appears on the website instantly.',
  },
  {
    icon: CalendarDays,
    title: 'Special-date pricing',
    text: 'Set festive or weekend rates for any date range.',
  },
  {
    icon: ImagePlus,
    title: 'Photo galleries',
    text: 'Upload real room photos, pick a cover and remove old ones.',
  },
];

export default function AdminLogin({
  onLogin,
  loading,
  error,
  onExit,
  configured = true,
}) {
  const [email, setEmail] = useState('admin@rudrik.in');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    onLogin({ email: email.trim(), password });
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8 sm:py-12">
      <div className="w-full max-w-4xl">
        <div className="grid overflow-hidden rounded-[2rem] border border-border-warm bg-white shadow-[0_30px_70px_-30px_rgba(41,29,24,0.5)] lg:grid-cols-[1.05fr_1fr]">
          {/* Brand panel */}
          <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#42070D] via-[#7A121D] to-[#B45309] p-9 text-white lg:flex">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#FDE68A]/15 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-black/20 blur-3xl"
            />

            <div className="relative">
              <div className="flex items-center gap-2.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
                  <BedDouble className="h-5 w-5 text-[#FDE68A]" />
                </span>
                <div>
                  <p className="font-serif-display text-lg font-bold leading-none">
                    Rudrik Stays
                  </p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#FDE68A]/85">
                    Staff Console
                  </p>
                </div>
              </div>

              <h2 className="mt-9 font-serif-display text-2xl font-bold leading-snug">
                Two destinations,
                <br />
                one simple control room.
              </h2>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/75">
                Everything you change here goes live on the public website right away.
                No code, no waiting.
              </p>

              <ul className="mt-7 space-y-4">
                {PERKS.map((perk) => (
                  <li key={perk.title} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/15">
                      <perk.icon className="h-4 w-4 text-[#FDE68A]" />
                    </span>
                    <div>
                      <p className="text-sm font-bold">{perk.title}</p>
                      <p className="text-[11px] leading-snug text-white/65">{perk.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <p className="relative mt-10 flex items-center gap-2 text-[11px] font-semibold text-white/60">
              <ShieldCheck className="h-3.5 w-3.5" />
              Secure sign-in for authorised Rudrik staff only
            </p>
          </div>

          {/* Form panel */}
          <div className="p-6 sm:p-9">
            <div className="mb-6 flex items-center gap-2.5 lg:hidden">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7A121D] to-[#B45309] text-white">
                <BedDouble className="h-5 w-5" />
              </span>
              <div>
                <p className="font-serif-display text-base font-bold leading-none text-espresso">
                  Rudrik Stays
                </p>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-crimson/80">
                  Staff Console
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-crimson/10 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-crimson">
              <Lock className="h-3 w-3" />
              Admin access
            </span>
            <h1 className="mt-3 font-serif-display text-2xl font-bold text-espresso sm:text-[28px]">
              Welcome back
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-mocha sm:text-sm">
              Sign in to manage prices, special dates and room photos.
            </p>

            {!configured ? (
              <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-xs font-semibold leading-relaxed text-red-700">
                Supabase is not configured. Add <code>VITE_SUPABASE_URL</code> and{' '}
                <code>VITE_SUPABASE_ANON_KEY</code> to your environment, then rebuild
                the site.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="admin-email"
                    className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.12em] text-mocha"
                  >
                    Email address
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    autoComplete="username"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                    className="w-full rounded-xl border border-border-warm bg-cream/30 px-3.5 py-2.5 text-sm font-semibold text-espresso outline-none transition placeholder:font-normal placeholder:text-mocha/50 focus:border-crimson focus:bg-white focus:ring-2 focus:ring-crimson/15"
                    placeholder="you@rudrik.in"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-password"
                    className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.12em] text-mocha"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="admin-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      required
                      className="w-full rounded-xl border border-border-warm bg-cream/30 py-2.5 pl-3.5 pr-11 text-sm font-semibold text-espresso outline-none transition placeholder:font-normal placeholder:text-mocha/50 focus:border-crimson focus:bg-white focus:ring-2 focus:ring-crimson/15"
                      placeholder="Enter your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      aria-pressed={showPassword}
                      className="absolute inset-y-0 right-1 my-auto flex h-8 w-8 items-center justify-center rounded-lg text-mocha transition hover:bg-cream hover:text-espresso cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="animate-hero-fade rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold leading-relaxed text-red-700"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-sheen inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7A121D] to-[#B45309] px-4 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                >
                  {loading && <Spinner className="h-4 w-4" />}
                  {loading ? 'Signing in…' : 'Sign in to dashboard'}
                </button>
              </form>
            )}

            <button
              type="button"
              onClick={onExit}
              className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-mocha transition hover:text-crimson cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to website
            </button>
          </div>
        </div>

        <p className="mt-4 text-center text-[11px] text-mocha/70">
          Trouble signing in? Contact the site developer to reset your password.
        </p>
      </div>
    </div>
  );
}
