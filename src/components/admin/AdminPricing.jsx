import { useEffect, useMemo, useState } from 'react';
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Coins,
  IndianRupee,
  Minus,
  MousePointerClick,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import {
  formatINR,
  getEffectivePriceForDate,
  getTodayIso,
  supabase,
} from '../../lib/supabase';
import {
  Badge,
  ConfirmDialog,
  Field,
  SectionCard,
  Spinner,
  cn,
} from './AdminUI';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const LABEL_PRESETS = ['Festive', 'Weekend', 'Puja Special', 'Holiday'];

const RANGE_PALETTE = [
  { bg: '#EAF2FF', border: '#A9C5F2', strong: '#1D4ED8', solid: '#2563EB' },
  { bg: '#EAF8EF', border: '#A7D9B8', strong: '#047857', solid: '#059669' },
  { bg: '#FFF5E6', border: '#F2CE94', strong: '#B45309', solid: '#D97706' },
  { bg: '#F4EDFF', border: '#CBB4F0', strong: '#6D28D9', solid: '#7C3AED' },
  { bg: '#FFEDF1', border: '#F0B3C1', strong: '#BE123C', solid: '#E11D48' },
  { bg: '#E9F7F6', border: '#A6DAD6', strong: '#0F766E', solid: '#0D9488' },
];

function colorForRule(rule) {
  const seed = String(rule?.id || rule?.start_date || 'range');
  let hash = 0;
  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) >>> 0;
  }
  return RANGE_PALETTE[hash % RANGE_PALETTE.length];
}

function prettyDate(iso, withYear = true) {
  if (!iso) return '';
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    ...(withYear ? { year: 'numeric' } : {}),
  });
}

function compactINR(value) {
  const amount = Number(value) || 0;
  if (amount <= 0) return '—';
  if (amount >= 1000) {
    const thousands = amount / 1000;
    return `₹${Number.isInteger(thousands) ? thousands : thousands.toFixed(1)}k`;
  }
  return `₹${amount}`;
}

function inclusiveDays(start, end) {
  if (!start || !end) return 0;
  const startTime = new Date(`${start}T00:00:00`).getTime();
  const endTime = new Date(`${end}T00:00:00`).getTime();
  if (Number.isNaN(startTime) || Number.isNaN(endTime) || endTime < startTime) {
    return 0;
  }
  return Math.round((endTime - startTime) / 86400000) + 1;
}

function getRuleStatus(rule, today) {
  if (today < rule.start_date) return { label: 'Upcoming', tone: 'amber' };
  if (today > rule.end_date) return { label: 'Ended', tone: 'slate' };
  return { label: 'Active now', tone: 'green' };
}

function findRuleForDate(rules, dateStr) {
  let match = null;
  rules.forEach((rule) => {
    if (dateStr >= rule.start_date && dateStr <= rule.end_date) match = rule;
  });
  return match;
}

export default function AdminPricing({
  room,
  category,
  rules = [],
  onRefresh,
  notify,
}) {
  const savedBase = Number(category?.base_price) || 0;

  const [baseInput, setBaseInput] = useState(savedBase ? String(savedBase) : '');
  const [savingBase, setSavingBase] = useState(false);

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [anchorDate, setAnchorDate] = useState(null);
  const [hoverDate, setHoverDate] = useState(null);
  const [rulePrice, setRulePrice] = useState('');
  const [ruleLabel, setRuleLabel] = useState('');
  const [ruleError, setRuleError] = useState('');
  const [savingRule, setSavingRule] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [confirmState, setConfirmState] = useState(null);
  const [confirmBusy, setConfirmBusy] = useState(false);

  const [viewMonth, setViewMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  useEffect(() => {
    setBaseInput(savedBase ? String(savedBase) : '');
  }, [room.id, savedBase]);

  const today = getTodayIso();
  const baseDirty = baseInput !== (savedBase ? String(savedBase) : '');
  const parsedBase = Number.parseInt(baseInput, 10);
  const baseValid = Number.isFinite(parsedBase) && parsedBase >= 0;

  const parsedPrice = Number.parseInt(rulePrice, 10);
  const priceValid = Number.isFinite(parsedPrice) && parsedPrice > 0;
  const nights = inclusiveDays(startDate, endDate);
  const rangeValid = nights > 0;
  const totalForRange = priceValid && rangeValid ? parsedPrice * nights : 0;

  const editingRule = editingId
    ? rules.find((rule) => rule.id === editingId) || null
    : null;
  const editingColor = editingRule ? colorForRule(editingRule) : null;

  const { upcomingRules, pastRules } = useMemo(() => {
    const sorted = [...rules].sort((a, b) =>
      a.start_date.localeCompare(b.start_date)
    );
    return {
      upcomingRules: sorted.filter((rule) => rule.end_date >= today),
      pastRules: sorted.filter((rule) => rule.end_date < today).reverse(),
    };
  }, [rules, today]);

  const resetPlanner = () => {
    setStartDate('');
    setEndDate('');
    setAnchorDate(null);
    setHoverDate(null);
    setRulePrice('');
    setRuleLabel('');
    setEditingId(null);
    setRuleError('');
  };

  const startNewRange = () => {
    resetPlanner();
    if (typeof document !== 'undefined') {
      document
        .getElementById('range-editor')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const startEditing = (rule) => {
    setEditingId(rule.id);
    setStartDate(rule.start_date);
    setEndDate(rule.end_date);
    setRulePrice(String(rule.price));
    setRuleLabel(rule.label || '');
    setAnchorDate(null);
    setHoverDate(null);
    setRuleError('');
    if (typeof document !== 'undefined') {
      document
        .getElementById('range-editor')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleDayClick = (dateStr) => {
    setRuleError('');
    if (anchorDate) {
      const first = anchorDate <= dateStr ? anchorDate : dateStr;
      const last = anchorDate <= dateStr ? dateStr : anchorDate;
      setStartDate(first);
      setEndDate(last);
      setAnchorDate(null);
      setHoverDate(null);
      if (typeof document !== 'undefined') {
        document
          .getElementById('range-editor')
          ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      return;
    }
    setStartDate(dateStr);
    setEndDate(dateStr);
    setAnchorDate(dateStr);
    setHoverDate(null);
  };

  const handleStartChange = (value) => {
    setAnchorDate(null);
    setStartDate(value);
    if (!endDate || value > endDate) setEndDate(value);
  };

  const handleEndChange = (value) => {
    setAnchorDate(null);
    setEndDate(value);
    if (!startDate || value < startDate) setStartDate(value);
  };

  const adjustBase = (delta) => {
    const current = Number.isFinite(parsedBase) ? parsedBase : 0;
    const next = Math.max(0, current + delta);
    setBaseInput(String(next));
  };

  const handleSaveBase = async (event) => {
    event.preventDefault();
    if (!baseValid) {
      notify('error', 'Please enter a valid nightly rate in ₹.');
      return;
    }

    setSavingBase(true);
    const { error } = await supabase.from('room_categories').upsert(
      {
        room_id: room.id,
        property_id: room.propertyId,
        room_name: room.name,
        tier: room.tier,
        base_price: parsedBase,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'room_id' }
    );
    setSavingBase(false);

    if (error) {
      notify('error', `Could not save the rate: ${error.message}`);
      return;
    }

    notify(
      'success',
      `Default price saved — ${room.name} now shows ${formatINR(parsedBase)} per night.`
    );
    await onRefresh();
  };

  const handleSaveRange = async (event) => {
    event.preventDefault();
    setRuleError('');

    if (!rangeValid) {
      setRuleError('Choose a start date and an end date on the calendar first.');
      return;
    }
    if (!priceValid) {
      setRuleError('Enter the nightly price for these dates — for example ₹5,000.');
      return;
    }

    setSavingRule(true);
    const payload = {
      room_id: room.id,
      start_date: startDate,
      end_date: endDate,
      price: parsedPrice,
      label: ruleLabel.trim() || 'Special Rate',
    };

    const { error } = editingId
      ? await supabase.from('room_price_rules').update(payload).eq('id', editingId)
      : await supabase.from('room_price_rules').insert(payload);

    setSavingRule(false);

    if (error) {
      setRuleError(error.message);
      notify('error', `Could not save the date range: ${error.message}`);
      return;
    }

    notify(
      'success',
      editingId
        ? `Date range updated — ${prettyDate(startDate, false)} to ${prettyDate(
            endDate,
            false
          )} is now ${formatINR(parsedPrice)} per night.`
        : `Date range saved — ${prettyDate(startDate, false)} to ${prettyDate(
            endDate,
            false
          )} is now ${formatINR(parsedPrice)} per night.`
    );
    resetPlanner();
    await onRefresh();
  };

  const handleDeleteRange = async () => {
    if (confirmState?.kind !== 'range') return;
    setConfirmBusy(true);
    const { error } = await supabase
      .from('room_price_rules')
      .delete()
      .eq('id', confirmState.id);
    setConfirmBusy(false);

    if (error) {
      notify('error', `Could not remove the range: ${error.message}`);
      return;
    }

    if (editingId === confirmState.id) resetPlanner();
    notify('success', 'Date range removed. Those dates now use the default price.');
    setConfirmState(null);
    await onRefresh();
  };

  const handleClearRanges = async () => {
    if (confirmState?.kind !== 'clear') return;
    setConfirmBusy(true);
    const { error } = await supabase
      .from('room_price_rules')
      .delete()
      .eq('room_id', room.id);
    setConfirmBusy(false);

    if (error) {
      notify('error', `Could not clear the ranges: ${error.message}`);
      return;
    }

    resetPlanner();
    notify('success', `All date ranges cleared for ${room.name}.`);
    setConfirmState(null);
    await onRefresh();
  };

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const firstDayOffset = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthLabel = viewMonth.toLocaleString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  const previewStart = anchorDate && hoverDate
    ? anchorDate <= hoverDate
      ? anchorDate
      : hoverDate
    : startDate;
  const previewEnd = anchorDate && hoverDate
    ? anchorDate <= hoverDate
      ? hoverDate
      : anchorDate
    : endDate;

  const monthDays = Array.from({ length: daysInMonth }).map((_, index) => {
    const dayNumber = index + 1;
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(
      dayNumber
    ).padStart(2, '0')}`;
    const rule = findRuleForDate(rules, dateStr);
    const info = getEffectivePriceForDate(room.id, savedBase, rules, dateStr);
    return { dayNumber, dateStr, rule, info };
  });

  const overviewSegments = useMemo(() => {
    const counts = new Map();
    monthDays.forEach(({ rule }) => {
      const key = rule ? rule.id : '__base';
      if (!counts.has(key)) {
        counts.set(key, {
          key,
          rule,
          days: 0,
          color: rule ? colorForRule(rule) : null,
        });
      }
      counts.get(key).days += 1;
    });
    return Array.from(counts.values()).sort((a, b) => b.days - a.days);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rules, year, month, daysInMonth]);

  return (
    <div className="space-y-5">
      {/* Default price */}
      <section className="rounded-3xl border border-border-warm/80 bg-white p-4 shadow-[0_14px_36px_-28px_rgba(41,29,24,0.5)] sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-crimson/10 text-crimson">
              <IndianRupee className="h-5 w-5" />
            </span>
            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-crimson/80">
                Default price
              </p>
              <div className="mt-0.5 flex flex-wrap items-baseline gap-x-2">
                <p className="font-serif-display text-3xl font-bold leading-none text-espresso">
                  {savedBase > 0 ? formatINR(savedBase) : 'Not set'}
                </p>
                <span className="text-xs font-semibold text-mocha">per night</span>
                {savedBase > 0 ? (
                  <Badge tone="green">
                    <Check className="h-3 w-3" /> Live
                  </Badge>
                ) : (
                  <Badge tone="amber">Not set</Badge>
                )}
              </div>
              <p className="mt-1 max-w-md text-[11px] leading-relaxed text-mocha">
                Used on every date without a special range. Set{' '}
                <strong className="text-espresso">0</strong> to show “Rate on WhatsApp”.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSaveBase}
            className="flex flex-wrap items-center gap-2 lg:justify-end"
          >
            <div className="flex items-stretch overflow-hidden rounded-xl border border-border-warm bg-cream/30 focus-within:border-crimson focus-within:bg-white focus-within:ring-2 focus-within:ring-crimson/15">
              <span className="flex items-center px-3 text-sm font-bold text-mocha">₹</span>
              <input
                id="base-price"
                type="text"
                inputMode="numeric"
                value={baseInput}
                onChange={(event) =>
                  setBaseInput(event.target.value.replace(/[^\d]/g, ''))
                }
                placeholder="e.g. 1500"
                aria-label="Default nightly price"
                className="w-28 bg-transparent py-2.5 pr-2 text-sm font-extrabold text-espresso outline-none placeholder:font-normal placeholder:text-mocha/50"
              />
              <div className="flex border-l border-border-warm">
                <button
                  type="button"
                  onClick={() => adjustBase(-100)}
                  aria-label="Decrease by 100 rupees"
                  className="px-2.5 text-mocha transition hover:bg-cream hover:text-espresso cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => adjustBase(100)}
                  aria-label="Increase by 100 rupees"
                  className="border-l border-border-warm px-2.5 text-mocha transition hover:bg-cream hover:text-espresso cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={!baseDirty || !baseValid || savingBase}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7A121D] to-[#B45309] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              {savingBase ? <Spinner className="h-3.5 w-3.5" /> : <Save className="h-3.5 w-3.5" />}
              {savingBase ? 'Saving…' : 'Save default'}
            </button>

            {baseDirty && (
              <button
                type="button"
                onClick={() => setBaseInput(savedBase ? String(savedBase) : '')}
                className="inline-flex items-center gap-1 px-2 py-2 text-xs font-bold text-mocha transition hover:text-crimson cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Undo
              </button>
            )}
          </form>
        </div>
      </section>

      {/* Quick steps */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-2xl border border-crimson/15 bg-gradient-to-r from-[#FFF7F2] via-white to-[#F4FBF6] px-3 py-2.5 sm:px-4">
        <span className="mr-0.5 inline-flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-[0.12em] text-crimson sm:text-[10px]">
          <Sparkles className="h-3 w-3" />
          Quick steps
        </span>
        {['Tap start date', 'Tap end date', 'Enter price & save'].map(
          (step, index) => (
            <span
              key={step}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-2 py-1 text-[9px] font-bold text-espresso ring-1 ring-border-warm/70 sm:text-[10px]"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-crimson text-[8px] font-extrabold text-white">
                {index + 1}
              </span>
              {step}
            </span>
          )
        )}
        <span className="w-full text-[9px] font-semibold text-mocha/75 sm:ml-auto sm:w-auto sm:text-[10px]">
          e.g. 10 Dec → 20 Dec at ₹5,000 = 11 nights
        </span>
      </div>

      {/* Planner */}
      <div id="range-planner" className="grid gap-5 xl:grid-cols-[1.12fr_1fr]">
        {/* Calendar */}
        <SectionCard
          icon={CalendarDays}
          eyebrow="Step 1 · pick dates"
          title={`Calendar · ${monthLabel}`}
          description={
            anchorDate
              ? `Start date: ${prettyDate(anchorDate, false)} — now tap the last date.`
              : 'Tap one date, then another, to select a range.'
          }
          action={
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setViewMonth(new Date(year, month - 1, 1))}
                aria-label="Previous month"
                className="rounded-lg border border-border-warm p-1.5 text-mocha transition hover:bg-cream hover:text-espresso cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setViewMonth(new Date(new Date().getFullYear(), new Date().getMonth(), 1))
                }
                className="rounded-lg border border-border-warm px-2 py-1.5 text-[10px] font-bold text-mocha transition hover:bg-cream hover:text-espresso cursor-pointer"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => setViewMonth(new Date(year, month + 1, 1))}
                aria-label="Next month"
                className="rounded-lg border border-border-warm p-1.5 text-mocha transition hover:bg-cream hover:text-espresso cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          }
        >
          {/* Month overview bar */}
          <div className="mb-4 rounded-2xl border border-border-warm/60 bg-cream/30 p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-mocha">
                This month
              </p>
              <p className="text-[10px] font-semibold text-mocha/80">
                {daysInMonth} days
              </p>
            </div>
            <div className="mt-2 flex h-2.5 w-full overflow-hidden rounded-full bg-[#EFE1D3]">
              {overviewSegments.map((segment) => (
                <span
                  key={segment.key}
                  title={`${
                    segment.rule
                      ? `${prettyDate(segment.rule.start_date, false)} – ${prettyDate(
                          segment.rule.end_date,
                          false
                        )} · ${formatINR(segment.rule.price)}/night`
                      : 'Default price'
                  } — ${segment.days} day${segment.days === 1 ? '' : 's'}`}
                  style={{
                    width: `${(segment.days / daysInMonth) * 100}%`,
                    backgroundColor: segment.color ? segment.color.solid : '#D9C4B1',
                  }}
                />
              ))}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
              {overviewSegments.map((segment) => (
                <span
                  key={segment.key}
                  className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-mocha"
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{
                      backgroundColor: segment.color ? segment.color.solid : '#D9C4B1',
                    }}
                  />
                  {segment.rule
                    ? `${prettyDate(segment.rule.start_date, false)} – ${prettyDate(
                        segment.rule.end_date,
                        false
                      )} · ${formatINR(segment.rule.price)}`
                    : `Default ${savedBase > 0 ? formatINR(savedBase) : ''}`}
                  <span className="text-mocha/60">({segment.days}d)</span>
                </span>
              ))}
            </div>
          </div>

          <div className="mb-1.5 grid grid-cols-7 gap-1 text-center text-[10px] font-extrabold uppercase tracking-wide text-mocha/70 sm:gap-1.5">
            {WEEKDAYS.map((day) => (
              <div key={day} className="truncate">
                {day}
              </div>
            ))}
          </div>

          <div
            className="grid grid-cols-7 gap-1 sm:gap-1.5"
            onMouseLeave={() => setHoverDate(null)}
          >
            {Array.from({ length: firstDayOffset }).map((_, index) => (
              <div key={`empty-${index}`} aria-hidden="true" />
            ))}
            {monthDays.map(({ dayNumber, dateStr, rule, info }) => {
              const color = rule ? colorForRule(rule) : null;
              const isToday = dateStr === today;
              const inSelection =
                Boolean(previewStart && previewEnd) &&
                dateStr >= previewStart &&
                dateStr <= previewEnd;
              const isEdge = dateStr === previewStart || dateStr === previewEnd;

              return (
                <button
                  key={dateStr}
                  type="button"
                  onClick={() => handleDayClick(dateStr)}
                  onMouseEnter={() => {
                    if (anchorDate) setHoverDate(dateStr);
                  }}
                  aria-pressed={inSelection}
                  aria-label={`${prettyDate(dateStr)} — ${
                    info.price > 0 ? formatINR(info.price) : 'No price'
                  }${rule ? `, special range ${rule.label}` : ', default price'}`}
                  className={cn(
                    'group relative flex h-12 flex-col items-center justify-center rounded-xl border px-0.5 text-center transition sm:h-16 sm:px-1',
                    color
                      ? 'hover:brightness-[0.97]'
                      : 'border-border-warm/60 bg-cream/40 hover:border-crimson/40 hover:bg-cream',
                    inSelection && 'ring-2 ring-crimson/70 ring-offset-1',
                    isEdge && 'ring-crimson'
                  )}
                  style={
                    color
                      ? { backgroundColor: color.bg, borderColor: color.border }
                      : undefined
                  }
                >
                  <span
                    className={cn(
                      'text-[10px] font-bold leading-none sm:text-[11px]',
                      color ? '' : 'text-espresso'
                    )}
                    style={color ? { color: color.strong } : undefined}
                  >
                    {dayNumber}
                  </span>
                  <span
                    className={cn(
                      'mt-1 w-full truncate text-[8px] font-extrabold leading-none sm:block sm:text-[10px]',
                      color ? 'block' : 'hidden',
                      !color && (info.price > 0 ? 'text-emerald-700' : 'text-mocha/50')
                    )}
                    style={color ? { color: color.strong } : undefined}
                  >
                    {info.price > 0 ? compactINR(info.price) : '—'}
                  </span>
                  {rule && (
                    <span
                      className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: color.solid }}
                    />
                  )}
                  {isToday && (
                    <span className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-crimson" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border-warm/60 pt-3">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[10px] font-semibold text-mocha">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[3px] border border-border-warm bg-cream/60" />
                Default price
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[3px] bg-[#EAF2FF] ring-1 ring-[#A9C5F2]" />
                Special range
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[3px] bg-white ring-2 ring-crimson/70" />
                Selected
              </span>
            </div>
            {(startDate || editingId) && (
              <button
                type="button"
                onClick={resetPlanner}
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold text-mocha transition hover:bg-cream hover:text-crimson cursor-pointer"
              >
                <X className="h-3 w-3" />
                Clear selection
              </button>
            )}
          </div>

          {rules.length > 0 && (
            <p className="mt-2 text-[10px] leading-snug text-mocha/75">
              Coloured dates already have a special price. To change one, use{' '}
              <strong className="font-bold text-espresso">Edit</strong> in the saved
              ranges below — tapping a coloured date starts a new range.
            </p>
          )}
        </SectionCard>

        {/* Range form */}
        <SectionCard
          id="range-editor"
          icon={editingId ? Pencil : Plus}
          eyebrow={editingId ? 'Editing existing range' : 'Step 2 · set the price'}
          title={editingId ? 'Edit date range' : 'New date range'}
          description={
            editingId
              ? 'Adjust the dates, price or label, then save.'
              : 'The selected dates are filled in for you.'
          }
          accent={
            editingId && editingColor
              ? 'bg-amber-50 text-amber-700'
              : 'bg-emerald-50 text-emerald-700'
          }
          className="scroll-mt-24 xl:sticky xl:top-20 xl:self-start"
        >
          <form onSubmit={handleSaveRange} className="space-y-4">
            {/* Summary */}
            <div className="rounded-2xl border border-border-warm/70 bg-gradient-to-br from-cream/70 to-white p-3.5">
              {rangeValid ? (
                <>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-mocha">
                    Selected dates
                  </p>
                  <p className="mt-1 flex flex-wrap items-center gap-1.5 font-serif-display text-lg font-bold leading-tight text-espresso">
                    {prettyDate(startDate, false)}
                    <span className="text-crimson">→</span>
                    {prettyDate(endDate, false)}
                    <span className="rounded-full bg-crimson/10 px-2 py-0.5 text-[10px] font-extrabold text-crimson">
                      {nights} night{nights === 1 ? '' : 's'}
                    </span>
                  </p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-mocha">
                    {priceValid ? (
                      <>
                        Each night costs{' '}
                        <strong className="text-espresso">{formatINR(parsedPrice)}</strong>{' '}
                        · estimated total{' '}
                        <strong className="text-espresso">{formatINR(totalForRange)}</strong>{' '}
                        for {nights} night{nights === 1 ? '' : 's'}.
                      </>
                    ) : (
                      'Now enter the nightly price below.'
                    )}
                  </p>
                </>
              ) : (
                <div className="flex items-start gap-2">
                  <MousePointerClick className="mt-0.5 h-4 w-4 shrink-0 text-crimson" />
                  <p className="text-xs leading-relaxed text-mocha">
                    <strong className="text-espresso">Pick the dates on the calendar.</strong>{' '}
                    Tap the first day, then the last day of your price range. You can also
                    type the dates below.
                  </p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Field label="From date" htmlFor="range-start">
                <input
                  id="range-start"
                  type="date"
                  value={startDate}
                  onChange={(event) => handleStartChange(event.target.value)}
                  className="w-full rounded-xl border border-border-warm bg-cream/30 px-3 py-2.5 text-xs font-semibold text-espresso outline-none transition focus:border-crimson focus:bg-white focus:ring-2 focus:ring-crimson/15"
                />
              </Field>
              <Field label="To date" htmlFor="range-end">
                <input
                  id="range-end"
                  type="date"
                  min={startDate || undefined}
                  value={endDate}
                  onChange={(event) => handleEndChange(event.target.value)}
                  className="w-full rounded-xl border border-border-warm bg-cream/30 px-3 py-2.5 text-xs font-semibold text-espresso outline-none transition focus:border-crimson focus:bg-white focus:ring-2 focus:ring-crimson/15"
                />
              </Field>
            </div>

            <Field
              label="Price per night (₹)"
              htmlFor="range-price"
              hint="This price replaces the default for every night in the range."
            >
              <div className="flex items-stretch overflow-hidden rounded-xl border border-border-warm bg-cream/30 focus-within:border-crimson focus-within:bg-white focus-within:ring-2 focus-within:ring-crimson/15">
                <span className="flex items-center px-3 text-sm font-bold text-mocha">₹</span>
                <input
                  id="range-price"
                  type="text"
                  inputMode="numeric"
                  value={rulePrice}
                  onChange={(event) =>
                    setRulePrice(event.target.value.replace(/[^\d]/g, ''))
                  }
                  placeholder="e.g. 5000"
                  className="w-full bg-transparent py-2.5 pr-3 text-sm font-extrabold text-espresso outline-none placeholder:font-normal placeholder:text-mocha/50"
                />
                <span className="flex items-center pr-3 text-[11px] font-semibold text-mocha">
                  / night
                </span>
              </div>
            </Field>

            <Field label="Label (optional)" htmlFor="range-label">
              <input
                id="range-label"
                type="text"
                value={ruleLabel}
                onChange={(event) => setRuleLabel(event.target.value)}
                placeholder="e.g. Puja week, Long weekend"
                className="w-full rounded-xl border border-border-warm bg-cream/30 px-3 py-2.5 text-xs font-semibold text-espresso outline-none transition placeholder:font-normal placeholder:text-mocha/50 focus:border-crimson focus:bg-white focus:ring-2 focus:ring-crimson/15"
              />
            </Field>

            <div className="flex flex-wrap gap-1.5">
              {LABEL_PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setRuleLabel(preset)}
                  className={cn(
                    'rounded-full border px-2.5 py-1 text-[10px] font-bold transition cursor-pointer',
                    ruleLabel === preset
                      ? 'border-crimson bg-crimson text-white'
                      : 'border-border-warm bg-white text-mocha hover:border-crimson/40 hover:text-crimson'
                  )}
                >
                  {preset}
                </button>
              ))}
            </div>

            {ruleError && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-[11px] font-semibold leading-relaxed text-red-700"
              >
                {ruleError}
              </p>
            )}

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={savingRule}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#15803D] to-[#16A34A] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                {savingRule ? <Spinner className="h-3.5 w-3.5" /> : <Save className="h-3.5 w-3.5" />}
                {savingRule
                  ? 'Saving…'
                  : editingId
                  ? 'Update date range'
                  : 'Save date range'}
              </button>
              <button
                type="button"
                onClick={resetPlanner}
                className="rounded-xl border border-border-warm bg-white px-4 py-2.5 text-xs font-bold text-espresso transition hover:bg-cream cursor-pointer"
              >
                {editingId ? 'Cancel' : 'Clear'}
              </button>
            </div>
          </form>
        </SectionCard>
      </div>

      {/* Saved ranges */}
      <SectionCard
        icon={Coins}
        eyebrow="Saved date ranges"
        title={`${rules.length} date range${rules.length === 1 ? '' : 's'} for ${room.name}`}
        description="Tap Edit to change dates or price. All other dates use the default price."
        action={
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={startNewRange}
              className="inline-flex items-center gap-1 rounded-xl border border-crimson/25 bg-crimson/5 px-2.5 py-1.5 text-[11px] font-bold text-crimson transition hover:bg-crimson/10 cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              New range
            </button>
            {rules.length > 0 && (
              <button
                type="button"
                onClick={() => setConfirmState({ kind: 'clear' })}
                className="text-[11px] font-bold text-red-700 transition hover:underline cursor-pointer"
              >
                Clear all
              </button>
            )}
          </div>
        }
      >
        {rules.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border-warm bg-cream/40 px-4 py-8 text-center">
            <CalendarDays className="mx-auto h-8 w-8 text-crimson/40" />
            <p className="mt-2 text-sm font-bold text-espresso">No date ranges yet</p>
            <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-mocha">
              Every night uses the default price of {formatINR(savedBase)}. Pick dates on
              the calendar above to add your first special range — for example 10 Dec →
              20 Dec at ₹5,000.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {upcomingRules.length > 0 && (
              <div className="grid gap-2.5 sm:grid-cols-2">
                {upcomingRules.map((rule) => (
                  <RangeCard
                    key={rule.id}
                    rule={rule}
                    today={today}
                    basePrice={savedBase}
                    editing={editingId === rule.id}
                    onEdit={() => startEditing(rule)}
                    onDelete={() =>
                      setConfirmState({
                        kind: 'range',
                        id: rule.id,
                        label: `${prettyDate(rule.start_date, false)} → ${prettyDate(
                          rule.end_date,
                          false
                        )}`,
                      })
                    }
                  />
                ))}
              </div>
            )}

            {pastRules.length > 0 && (
              <details className="group">
                <summary className="cursor-pointer list-none text-[10px] font-extrabold uppercase tracking-[0.14em] text-mocha transition hover:text-espresso">
                  Past ranges ({pastRules.length})
                  <span className="ml-1 inline-block transition group-open:rotate-90">›</span>
                </summary>
                <div className="mt-2 grid gap-2.5 opacity-80 sm:grid-cols-2">
                  {pastRules.map((rule) => (
                    <RangeCard
                      key={rule.id}
                      rule={rule}
                      today={today}
                      basePrice={savedBase}
                      editing={editingId === rule.id}
                      onEdit={() => startEditing(rule)}
                      onDelete={() =>
                        setConfirmState({
                          kind: 'range',
                          id: rule.id,
                          label: `${prettyDate(rule.start_date, false)} → ${prettyDate(
                            rule.end_date,
                            false
                          )}`,
                        })
                      }
                    />
                  ))}
                </div>
              </details>
            )}
          </div>
        )}
      </SectionCard>

      <ConfirmDialog
        open={confirmState?.kind === 'range'}
        title="Remove this date range?"
        description={`${confirmState?.label || 'These dates'} will go back to the default price of ${formatINR(
          savedBase
        )} per night. This cannot be undone.`}
        confirmLabel="Remove range"
        busy={confirmBusy}
        onCancel={() => setConfirmState(null)}
        onConfirm={handleDeleteRange}
      />

      <ConfirmDialog
        open={confirmState?.kind === 'clear'}
        title="Clear all date ranges?"
        description={`All ${rules.length} special ranges for ${room.name} will be deleted and every night will use the default price.`}
        confirmLabel="Clear all"
        busy={confirmBusy}
        onCancel={() => setConfirmState(null)}
        onConfirm={handleClearRanges}
      />
    </div>
  );
}

function RangeCard({ rule, today, basePrice, editing, onEdit, onDelete }) {
  const color = colorForRule(rule);
  const nights = inclusiveDays(rule.start_date, rule.end_date);
  const status = getRuleStatus(rule, today);

  return (
    <article
      className={cn(
        'relative overflow-hidden rounded-2xl border bg-white p-3.5 transition',
        editing ? 'ring-2 ring-crimson/50' : 'hover:shadow-sm'
      )}
      style={{ borderColor: color.border }}
    >
      <span
        className="absolute inset-y-0 left-0 w-1.5"
        style={{ backgroundColor: color.solid }}
        aria-hidden="true"
      />
      <div className="pl-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="flex items-center gap-1.5 text-xs font-extrabold text-espresso sm:text-[13px]">
            {prettyDate(rule.start_date, false)}
            <span className="text-mocha/50">→</span>
            {prettyDate(rule.end_date, false)}
          </p>
          <Badge tone={status.tone}>{status.label}</Badge>
        </div>

        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <p className="font-serif-display text-xl font-bold" style={{ color: color.strong }}>
            {formatINR(rule.price)}
          </p>
          <span className="text-[10px] font-semibold text-mocha">/ night</span>
          <span className="text-[10px] font-semibold text-mocha/70">
            · {nights} night{nights === 1 ? '' : 's'} · {formatINR(rule.price * nights)} total
          </span>
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-1.5 text-[10px] font-semibold text-mocha">
            <Tag className="h-3 w-3 shrink-0" />
            <span className="truncate">{rule.label || 'Special pricing'}</span>
            {basePrice > 0 && rule.price !== basePrice && (
              <span
                className={cn(
                  'shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-extrabold',
                  rule.price > basePrice
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'bg-amber-50 text-amber-700'
                )}
              >
                {rule.price > basePrice ? '+' : '−'}
                {formatINR(Math.abs(rule.price - basePrice))}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={onEdit}
              className="inline-flex items-center gap-1 rounded-lg border border-border-warm bg-white px-2 py-1 text-[10px] font-bold text-espresso transition hover:border-crimson/40 hover:text-crimson cursor-pointer"
            >
              <Pencil className="h-3 w-3" />
              Edit
            </button>
            <button
              type="button"
              onClick={onDelete}
              aria-label={`Delete range ${prettyDate(rule.start_date)} to ${prettyDate(rule.end_date)}`}
              className="rounded-lg border border-transparent p-1 text-red-600 transition hover:border-red-200 hover:bg-red-50 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
