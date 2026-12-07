import { useEffect } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Loader2,
  X,
} from 'lucide-react';

export function cn(...parts) {
  return parts.filter(Boolean).join(' ');
}

export function Spinner({ className = 'h-4 w-4' }) {
  return <Loader2 className={cn('animate-spin', className)} aria-hidden="true" />;
}

const TOAST_TONES = {
  success: {
    accent: 'bg-emerald-500',
    icon: CheckCircle2,
    iconClass: 'text-emerald-600',
  },
  error: {
    accent: 'bg-red-500',
    icon: AlertTriangle,
    iconClass: 'text-red-600',
  },
  info: {
    accent: 'bg-sky-500',
    icon: Info,
    iconClass: 'text-sky-600',
  },
};

export function ToastViewport({ toasts, onDismiss }) {
  if (!toasts.length) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-4 bottom-4 z-[90] flex flex-col items-stretch gap-2 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[380px]"
      aria-live="polite"
      aria-atomic="false"
    >
      {toasts.map((toast) => {
        const tone = TOAST_TONES[toast.type] || TOAST_TONES.info;
        const Icon = tone.icon;
        return (
          <div
            key={toast.id}
            className="animate-hero-fade pointer-events-auto relative flex items-start gap-3 overflow-hidden rounded-2xl border border-border-warm bg-white p-3.5 pr-10 shadow-[0_18px_40px_-18px_rgba(41,29,24,0.45)]"
            role="status"
          >
            <span className={cn('absolute inset-y-0 left-0 w-1', tone.accent)} />
            <Icon className={cn('mt-0.5 h-5 w-5 shrink-0', tone.iconClass)} />
            <p className="text-xs font-semibold leading-relaxed text-espresso sm:text-[13px]">
              {toast.message}
            </p>
            <button
              type="button"
              onClick={() => onDismiss(toast.id)}
              aria-label="Dismiss notification"
              className="absolute right-2 top-2 rounded-lg p-1 text-mocha/70 transition hover:bg-cream hover:text-espresso cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
  busy = false,
  onCancel,
  onConfirm,
}) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape' && !busy) onCancel();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, busy, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-espresso/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
      onClick={() => {
        if (!busy) onCancel();
      }}
    >
      <div
        className="animate-hero-fade w-full max-w-sm rounded-3xl border border-border-warm bg-white p-5 shadow-2xl sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <AlertTriangle className="h-5 w-5" />
          </span>
          <div>
            <h3
              id="confirm-dialog-title"
              className="font-serif-display text-lg font-bold text-espresso"
            >
              {title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-mocha">{description}</p>
          </div>
        </div>

        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={busy}
            className="flex-1 rounded-xl border border-border-warm bg-white px-4 py-2.5 text-xs font-bold text-espresso transition hover:bg-cream disabled:opacity-50 cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-red-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-red-700 disabled:opacity-60 cursor-pointer"
          >
            {busy && <Spinner className="h-3.5 w-3.5" />}
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Field({ label, htmlFor, hint, children, className }) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.12em] text-mocha"
      >
        {label}
      </label>
      {children}
      {hint && <p className="mt-1.5 text-[11px] leading-snug text-mocha/80">{hint}</p>}
    </div>
  );
}

export function SectionCard({
  id,
  icon: Icon,
  eyebrow,
  title,
  description,
  action,
  accent = 'bg-crimson/10 text-crimson',
  children,
  className,
}) {
  return (
    <section
      id={id}
      className={cn(
        'overflow-hidden rounded-3xl border border-border-warm/80 bg-white shadow-[0_14px_36px_-24px_rgba(41,29,24,0.5)]',
        className
      )}
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border-warm/60 px-4 py-3.5 sm:px-6 sm:py-4">
        <div className="flex min-w-0 items-start gap-2.5 sm:gap-3">
          {Icon && (
            <span
              className={cn(
                'flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl sm:h-10 sm:w-10',
                accent
              )}
            >
              <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
          )}
          <div className="min-w-0">
            {eyebrow && (
              <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-crimson/80 sm:text-[10px]">
                {eyebrow}
              </p>
            )}
            <h2 className="font-serif-display text-base font-bold leading-tight text-espresso sm:text-xl">
              {title}
            </h2>
            {description && (
              <p className="mt-0.5 text-[11px] leading-relaxed text-mocha sm:text-xs">
                {description}
              </p>
            )}
          </div>
        </div>
        {action}
      </header>
      <div className="px-4 py-4 sm:px-6 sm:py-5">{children}</div>
    </section>
  );
}

const BADGE_TONES = {
  neutral: 'bg-cream text-mocha border-border-warm',
  crimson: 'bg-crimson/10 text-crimson border-crimson/20',
  green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  amber: 'bg-amber-50 text-amber-700 border-amber-200',
  slate: 'bg-slate-100 text-slate-600 border-slate-200',
};

export function Badge({ tone = 'neutral', className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide',
        BADGE_TONES[tone] || BADGE_TONES.neutral,
        className
      )}
    >
      {children}
    </span>
  );
}
