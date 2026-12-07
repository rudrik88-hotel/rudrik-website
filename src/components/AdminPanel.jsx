import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BedDouble,
  Building2,
  CalendarDays,
  Camera,
  Check,
  ExternalLink,
  Images,
  IndianRupee,
  LogOut,
  MapPin,
  Search,
  Trees,
} from 'lucide-react';
import { ALL_ROOMS, PROPERTIES } from '../data/properties';
import { formatINR, getTodayIso, supabase } from '../lib/supabase';
import { getRoomGallery } from '../lib/roomGallery';
import AdminLogin from './admin/AdminLogin';
import AdminPricing from './admin/AdminPricing';
import AdminPhotos from './admin/AdminPhotos';
import AdminGallery from './admin/AdminGallery';
import { Badge, Spinner, ToastViewport, cn } from './admin/AdminUI';

const TABS = [
  { id: 'pricing', label: 'Prices & dates', icon: IndianRupee },
  { id: 'photos', label: 'Room photos', icon: Images },
  { id: 'gallery', label: 'Tour gallery', icon: Camera },
];

function friendlyLoginError(message) {
  if (!message) return 'Something went wrong. Please try again.';
  if (/invalid login credentials/i.test(message)) {
    return 'That email or password is incorrect. Please check and try again.';
  }
  if (/email not confirmed/i.test(message)) {
    return 'This account still needs email confirmation. Ask the developer to verify it.';
  }
  if (/failed to fetch|network/i.test(message)) {
    return 'Could not reach the server. Check your internet connection and try again.';
  }
  return message;
}

function shortDate(iso) {
  if (!iso) return '—';
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export default function AdminPanel({ liveData, onDataUpdated, onExitAdmin }) {
  const [checking, setChecking] = useState(true);
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState('pricing');
  const [propertyId, setPropertyId] = useState('tarapith');
  const [roomId, setRoomId] = useState(ALL_ROOMS[0].id);
  const [search, setSearch] = useState('');

  const [toasts, setToasts] = useState([]);
  const toastTimers = useRef([]);

  const notify = useCallback((type, message) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((previous) => [...previous.slice(-2), { id, type, message }]);
    const timer = window.setTimeout(() => {
      setToasts((previous) => previous.filter((toast) => toast.id !== id));
    }, 5200);
    toastTimers.current.push(timer);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((previous) => previous.filter((toast) => toast.id !== id));
  }, []);

  useEffect(() => {
    const timers = toastTimers.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  useEffect(() => {
    if (!supabase) {
      setChecking(false);
      return undefined;
    }

    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session);
      setChecking(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleLogin = async ({ email, password }) => {
    if (!supabase) return;
    setAuthError('');
    setAuthLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setAuthLoading(false);
    if (error) setAuthError(friendlyLoginError(error.message));
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  const handlePropertyChange = (nextPropertyId) => {
    setPropertyId(nextPropertyId);
    const firstRoom = ALL_ROOMS.find((room) => room.propertyId === nextPropertyId);
    if (firstRoom) setRoomId(firstRoom.id);
    setSearch('');
  };

  const propertyRooms = useMemo(
    () => ALL_ROOMS.filter((room) => room.propertyId === propertyId),
    [propertyId]
  );

  const visibleRooms = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return propertyRooms;
    return propertyRooms.filter(
      (room) =>
        room.name.toLowerCase().includes(query) ||
        room.tier.toLowerCase().includes(query)
    );
  }, [propertyRooms, search]);

  const currentRoom =
    ALL_ROOMS.find((room) => room.id === roomId) || propertyRooms[0] || ALL_ROOMS[0];

  const category = liveData.categoriesById?.[currentRoom.id];
  const rules = liveData.rulesByRoom?.[currentRoom.id] || [];
  const images = liveData.imagesByRoom?.[currentRoom.id] || [];
  const hiddenImages = Array.isArray(category?.hidden_images)
    ? category.hidden_images
    : [];
  const visiblePhotoCount = getRoomGallery(
    currentRoom,
    images,
    hiddenImages
  ).length;

  const roomCards = useMemo(
    () =>
      visibleRooms.map((room) => {
        const roomCategory = liveData.categoriesById?.[room.id];
        const uploaded = liveData.imagesByRoom?.[room.id] || [];
        const hidden = Array.isArray(roomCategory?.hidden_images)
          ? roomCategory.hidden_images
          : [];
        const gallery = getRoomGallery(room, uploaded, hidden);
        return {
          room,
          price: Number(roomCategory?.base_price) || 0,
          ruleCount: (liveData.rulesByRoom?.[room.id] || []).length,
          photoCount: gallery.length,
          cover: gallery[0]?.src || room.image,
        };
      }),
    [visibleRooms, liveData]
  );

  const allRules = useMemo(
    () => Object.values(liveData.rulesByRoom || {}).flat(),
    [liveData.rulesByRoom]
  );
  const allImages = useMemo(
    () => Object.values(liveData.imagesByRoom || {}).flat(),
    [liveData.imagesByRoom]
  );

  const today = getTodayIso();
  const upcomingRules = useMemo(
    () =>
      allRules
        .filter((rule) => rule.end_date >= today)
        .sort((a, b) => a.start_date.localeCompare(b.start_date)),
    [allRules, today]
  );
  const nextRule = upcomingRules[0];

  const handleRefresh = async () => {
    if (typeof onDataUpdated === 'function') {
      await onDataUpdated();
    }
  };

  if (checking) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-cream">
        <span className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-[#7A121D] to-[#B45309] text-white shadow-lg">
          <BedDouble className="h-6 w-6" />
        </span>
        <div className="flex items-center gap-2 text-xs font-bold text-mocha">
          <Spinner className="h-4 w-4 text-crimson" />
          Opening the control room…
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <>
        <AdminLogin
          onLogin={handleLogin}
          loading={authLoading}
          error={authError}
          onExit={onExitAdmin}
          configured={Boolean(supabase)}
        />
        <ToastViewport toasts={toasts} onDismiss={dismissToast} />
      </>
    );
  }

  const currentPrice = Number(category?.base_price) || 0;
  const property = PROPERTIES[propertyId];

  return (
    <div className="min-h-screen bg-[#F7F1EA] text-espresso">
      <header className="border-b border-border-warm/60 bg-[#F7F1EA]">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5B0F18] via-[#7A121D] to-[#B45309] text-white shadow-md">
              <BedDouble className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate font-serif-display text-base font-bold leading-none text-espresso">
                Rudrik
              </p>
              <p className="mt-1 text-[9px] font-extrabold uppercase tracking-[0.2em] text-crimson/70">
                Room control
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={onExitAdmin}
              className="inline-flex items-center gap-1.5 rounded-xl border border-border-warm bg-white px-2.5 py-2 text-[11px] font-bold text-espresso transition hover:border-crimson/40 hover:text-crimson cursor-pointer sm:px-3"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">View website</span>
              <span className="sm:hidden">Site</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              title="Sign out"
              aria-label="Sign out"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border-warm bg-white text-espresso transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pb-24 pt-3 sm:px-6 sm:pt-5">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#2C090E] via-[#5B0F18] to-[#8A3B12] p-5 text-white shadow-lg sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-14 h-44 w-44 rounded-full bg-[#F3C98B]/20 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-[#B45309]/25 blur-2xl"
          />
          <div className="relative">
            <p className="text-[9px] font-extrabold uppercase tracking-[0.24em] text-[#F3C98B]/80">
              Live website control
            </p>
            <h1 className="mt-1 font-serif-display text-[26px] font-bold leading-tight sm:text-3xl">
              Manage your rooms
            </h1>
            <p className="mt-1 max-w-md text-[11px] leading-relaxed text-white/70 sm:text-xs">
              Change prices, add date ranges and update photos. Everything saves
              instantly to the live site.
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5 text-[10px] font-bold">
              <span className="rounded-full bg-white/10 px-2.5 py-1 ring-1 ring-white/15">
                {ALL_ROOMS.length} rooms
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-1 ring-1 ring-white/15">
                {upcomingRules.length} special rate{upcomingRules.length === 1 ? '' : 's'}
              </span>
              <span className="rounded-full bg-white/10 px-2.5 py-1 ring-1 ring-white/15">
                {allImages.length} uploaded photo{allImages.length === 1 ? '' : 's'}
              </span>
              {nextRule && (
                <span className="rounded-full bg-[#F3C98B]/15 px-2.5 py-1 text-[#FCE3B8] ring-1 ring-[#F3C98B]/30">
                  Next · {shortDate(nextRule.start_date)} · {formatINR(nextRule.price)}
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Property picker */}
        <section className="mt-4">
          <div className="flex items-center justify-between px-0.5">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-mocha">
              Choose property
            </p>
            <p className="text-[10px] font-semibold text-mocha/60">
              {propertyRooms.length} rooms
            </p>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {Object.values(PROPERTIES).map((propertyItem) => {
              const active = propertyId === propertyItem.id;
              const Icon = propertyItem.id === 'tarapith' ? Building2 : Trees;
              const accent =
                propertyItem.id === 'tarapith' ? 'text-crimson' : 'text-emerald-700';
              return (
                <button
                  key={propertyItem.id}
                  type="button"
                  onClick={() => handlePropertyChange(propertyItem.id)}
                  aria-pressed={active}
                  className={cn(
                    'relative flex items-center gap-2.5 rounded-2xl border p-2.5 text-left transition cursor-pointer sm:p-3',
                    active
                      ? 'border-crimson/50 bg-white shadow-md ring-1 ring-crimson/10'
                      : 'border-border-warm/70 bg-white/60 hover:border-crimson/30 hover:bg-white'
                  )}
                >
                  <span
                    className={cn(
                      'flex h-9 w-9 shrink-0 items-center justify-center rounded-xl sm:h-10 sm:w-10',
                      active
                        ? propertyItem.id === 'tarapith'
                          ? 'bg-crimson text-white'
                          : 'bg-emerald-600 text-white'
                        : 'bg-cream text-mocha ring-1 ring-border-warm'
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-extrabold leading-tight text-espresso sm:text-[13px]">
                      {propertyItem.name}
                    </span>
                    <span className="mt-0.5 flex items-center gap-0.5 truncate text-[9px] font-semibold text-mocha">
                      <MapPin className="h-2.5 w-2.5 shrink-0" />
                      {propertyItem.location}
                    </span>
                  </span>
                  {active && (
                    <span className={cn('shrink-0', accent)}>
                      <Check className="h-4 w-4" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Room picker */}
        <section className="mt-4">
          <div className="flex items-center justify-between gap-2 px-0.5">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-mocha">
              Choose a room
            </p>
            <div className="relative w-36 sm:w-52">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-mocha/60" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search rooms"
                aria-label="Search rooms"
                className="w-full rounded-xl border border-border-warm bg-white py-1.5 pl-7 pr-2.5 text-[11px] font-semibold text-espresso outline-none transition placeholder:font-normal placeholder:text-mocha/55 focus:border-crimson focus:ring-2 focus:ring-crimson/15"
              />
            </div>
          </div>

          {roomCards.length === 0 ? (
            <p className="mt-2 rounded-2xl border border-dashed border-border-warm bg-white/60 px-3 py-5 text-center text-[11px] font-semibold text-mocha">
              No rooms match “{search}”.
            </p>
          ) : (
            <div className="mt-2 -mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:-mx-6 sm:px-6 [&::-webkit-scrollbar]:hidden">
              {roomCards.map(({ room, price, ruleCount, photoCount, cover }) => {
                const active = room.id === currentRoom.id;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => setRoomId(room.id)}
                    aria-pressed={active}
                    className={cn(
                      'group w-[210px] shrink-0 snap-start overflow-hidden rounded-2xl border bg-white text-left shadow-sm transition cursor-pointer sm:w-[232px]',
                      active
                        ? 'border-crimson ring-2 ring-crimson/20'
                        : 'border-border-warm/80 hover:-translate-y-0.5 hover:border-crimson/30 hover:shadow-md'
                    )}
                  >
                    <div className="relative h-20 w-full overflow-hidden bg-cream sm:h-24">
                      <img
                        src={cover}
                        alt={room.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
                      <p className="absolute inset-x-2 bottom-1.5 truncate text-[11px] font-extrabold text-white">
                        {room.name}
                      </p>
                      {active && (
                        <span className="absolute right-1.5 top-1.5 rounded-full bg-white/95 px-1.5 py-0.5 text-[8px] font-extrabold uppercase tracking-wide text-crimson">
                          Editing
                        </span>
                      )}
                    </div>
                    <div className="px-2.5 pb-2.5 pt-2">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="truncate text-[9px] font-bold uppercase tracking-wide text-mocha">
                          {room.tier}
                        </span>
                        <span
                          className={cn(
                            'shrink-0 text-[11px] font-extrabold',
                            price > 0 ? 'text-espresso' : 'text-amber-700'
                          )}
                        >
                          {price > 0 ? formatINR(price) : 'No rate'}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center gap-1.5 text-[9px] font-semibold text-mocha/70">
                        {ruleCount > 0 && (
                          <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-emerald-700">
                            {ruleCount} special
                          </span>
                        )}
                        <span className="inline-flex items-center gap-0.5">
                          <Camera className="h-2.5 w-2.5" />
                          {photoCount}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* Sticky tabs */}
        <div className="sticky top-0 z-30 -mx-4 mt-4 border-y border-border-warm/60 bg-[#F7F1EA]/95 px-4 py-2 backdrop-blur sm:-mx-6 sm:px-6">
          <div
            className="grid grid-cols-3 gap-1 rounded-2xl border border-border-warm/80 bg-white p-1 shadow-sm"
            role="tablist"
            aria-label="Admin sections"
          >
            {TABS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              const propertyGalleryCount = (liveData.galleryImages || []).filter(
                (g) => g.propertyId === propertyId
              ).length;
              const count =
                item.id === 'pricing'
                  ? rules.length
                  : item.id === 'photos'
                  ? visiblePhotoCount
                  : propertyGalleryCount;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={cn(
                    'flex items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-[11px] font-extrabold transition cursor-pointer sm:text-xs',
                    active
                      ? 'bg-gradient-to-r from-[#7A121D] to-[#B45309] text-white shadow-sm'
                      : 'text-mocha hover:bg-cream hover:text-espresso'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                  <span
                    className={cn(
                      'rounded-full px-1.5 py-0.5 text-[9px] font-extrabold',
                      active ? 'bg-white/20 text-white' : 'bg-cream text-mocha'
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Workspace */}
        <section id="room-workspace" className="mt-4">
          <div className="mb-3 flex items-end justify-between gap-2 px-0.5">
            <div className="min-w-0">
              <p className="flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-[0.16em] text-crimson/70">
                <MapPin className="h-2.5 w-2.5" />
                {property.name}
              </p>
              <h2 className="mt-0.5 truncate font-serif-display text-xl font-bold leading-tight text-espresso sm:text-2xl">
                {currentRoom.name}
              </h2>
            </div>
            <div className="flex shrink-0 flex-wrap justify-end gap-1.5">
              <Badge tone="crimson">{currentRoom.tier}</Badge>
              {currentPrice > 0 ? (
                <Badge tone="green">{formatINR(currentPrice)} / night</Badge>
              ) : (
                <Badge tone="amber">No base rate</Badge>
              )}
            </div>
          </div>

          <div className="min-w-0">
            {tab === 'pricing' ? (
              <AdminPricing
                room={currentRoom}
                category={category}
                rules={rules}
                notify={notify}
                onRefresh={handleRefresh}
              />
            ) : tab === 'photos' ? (
              <AdminPhotos
                room={currentRoom}
                category={category}
                images={images}
                notify={notify}
                onRefresh={handleRefresh}
              />
            ) : (
              <AdminGallery
                propertyId={propertyId}
                galleryImages={liveData.galleryImages || []}
                notify={notify}
                onRefresh={handleRefresh}
              />
            )}
          </div>
        </section>

        <p className="mt-6 flex items-center justify-center gap-1.5 text-[10px] font-semibold text-mocha/50">
          <CalendarDays className="h-3 w-3" />
          Changes are live the moment you save.
        </p>
      </main>

      <ToastViewport toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
