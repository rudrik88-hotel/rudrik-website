import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  IndianRupee,
  Lock,
  LogOut,
  Plus,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import { ALL_ROOMS, PROPERTIES } from '../data/properties';
import { formatINR, getEffectivePriceForDate, getTodayIso, supabase } from '../lib/supabase';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function AdminPanel({
  liveData,
  onDataUpdated,
  onExitAdmin,
}) {
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState('admin@rudrik.in');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [selectedProperty, setSelectedProperty] = useState('tarapith');
  const [selectedRoomId, setSelectedRoomId] = useState(ALL_ROOMS[0].id);
  const [activeTab, setActiveTab] = useState('pricing');

  // Base price state
  const [basePriceInput, setBasePriceInput] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [savingBase, setSavingBase] = useState(false);

  // Calendar rule form state
  const [startDate, setStartDate] = useState(getTodayIso());
  const [endDate, setEndDate] = useState(getTodayIso());
  const [rulePrice, setRulePrice] = useState('');
  const [ruleLabel, setRuleLabel] = useState('');
  const [savingRule, setSavingRule] = useState(false);

  // Calendar view month
  const [viewMonth, setViewMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });

  // Image upload state
  const [photoLabel, setPhotoLabel] = useState('Room Photo');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!supabase) return undefined;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => subscription.unsubscribe();
  }, []);

  const propertyRooms = ALL_ROOMS.filter((r) => r.propertyId === selectedProperty);
  const currentRoom =
    ALL_ROOMS.find((r) => r.id === selectedRoomId) || propertyRooms[0];

  const dbCategory = liveData.categoriesById?.[currentRoom.id];
  const currentBasePrice = dbCategory?.base_price ?? 0;
  const currentRules = liveData.rulesByRoom?.[currentRoom.id] || [];
  const currentDbImages = liveData.imagesByRoom?.[currentRoom.id] || [];

  useEffect(() => {
    setBasePriceInput(currentBasePrice ? String(currentBasePrice) : '');
  }, [currentRoom.id, currentBasePrice]);

  const handlePropertySwitch = (propId) => {
    setSelectedProperty(propId);
    const first = ALL_ROOMS.find((r) => r.propertyId === propId);
    if (first) setSelectedRoomId(first.id);
    setStatusMsg('');
    setErrorMsg('');
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!supabase) return;
    setAuthError('');
    setAuthLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setAuthLoading(false);
    if (error) setAuthError(error.message);
  };

  const handleLogout = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  const handleSaveBasePrice = async (e) => {
    e.preventDefault();
    setStatusMsg('');
    setErrorMsg('');
    const parsed = parseInt(basePriceInput, 10);
    if (!Number.isFinite(parsed) || parsed < 0) {
      setErrorMsg('Please enter a valid base price in ₹.');
      return;
    }

    setSavingBase(true);
    const { error } = await supabase.from('room_categories').upsert(
      {
        room_id: currentRoom.id,
        property_id: currentRoom.propertyId,
        room_name: currentRoom.name,
        tier: currentRoom.tier,
        base_price: parsed,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'room_id' }
    );
    setSavingBase(false);

    if (error) {
      setErrorMsg(error.message);
    } else {
      setStatusMsg(`Saved base rate ${formatINR(parsed)}/night for ${currentRoom.name}.`);
      onDataUpdated();
    }
  };

  const handleAddPriceRule = async (e) => {
    e.preventDefault();
    setStatusMsg('');
    setErrorMsg('');

    const parsed = parseInt(rulePrice, 10);
    if (!startDate || !endDate || endDate < startDate) {
      setErrorMsg('End date must be on or after start date.');
      return;
    }
    if (!Number.isFinite(parsed) || parsed <= 0) {
      setErrorMsg('Please enter a valid rate in ₹.');
      return;
    }

    setSavingRule(true);
    const { error } = await supabase.from('room_price_rules').insert({
      room_id: currentRoom.id,
      start_date: startDate,
      end_date: endDate,
      price: parsed,
      label: ruleLabel.trim() || 'Special Rate',
    });
    setSavingRule(false);

    if (error) {
      setErrorMsg(error.message);
    } else {
      setRulePrice('');
      setRuleLabel('');
      setStatusMsg(
        `Added calendar rate ${formatINR(parsed)}/night (${startDate} to ${endDate}).`
      );
      onDataUpdated();
    }
  };

  const handleDeleteRule = async (ruleId) => {
    setStatusMsg('');
    setErrorMsg('');
    const { error } = await supabase
      .from('room_price_rules')
      .delete()
      .eq('id', ruleId);
    if (error) {
      setErrorMsg(error.message);
    } else {
      setStatusMsg('Removed calendar price rule.');
      onDataUpdated();
    }
  };

  const handleResetCategory = async () => {
    setStatusMsg('');
    setErrorMsg('');
    const { error: ruleErr } = await supabase
      .from('room_price_rules')
      .delete()
      .eq('room_id', currentRoom.id);
    if (ruleErr) {
      setErrorMsg(ruleErr.message);
      return;
    }
    setStatusMsg(`Cleared all custom calendar rules for ${currentRoom.name}.`);
    onDataUpdated();
  };

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setStatusMsg('');
    setErrorMsg('');
    setUploading(true);

    try {
      for (const file of files) {
        const ext = file.name.split('.').pop() || 'jpg';
        const filePath = `${currentRoom.propertyId}/${currentRoom.id}/${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 7)}.${ext}`;

        const { error: upErr } = await supabase.storage
          .from('room-images')
          .upload(filePath, file, { upsert: true });
        if (upErr) throw upErr;

        const {
          data: { publicUrl },
        } = supabase.storage.from('room-images').getPublicUrl(filePath);

        const { error: dbErr } = await supabase.from('room_images').insert({
          room_id: currentRoom.id,
          property_id: currentRoom.propertyId,
          image_url: publicUrl,
          label: photoLabel.trim() || 'Room Photo',
          sort_order: currentDbImages.length,
        });
        if (dbErr) throw dbErr;
      }
      setStatusMsg(
        `Uploaded ${files.length} image(s) for ${currentRoom.name}. Live on website!`
      );
      onDataUpdated();
    } catch (err) {
      setErrorMsg(err.message || 'Image upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleDeleteImage = async (imgRow) => {
    setStatusMsg('');
    setErrorMsg('');
    const { error } = await supabase
      .from('room_images')
      .delete()
      .eq('id', imgRow.id);
    if (error) {
      setErrorMsg(error.message);
    } else {
      setStatusMsg('Removed uploaded image.');
      onDataUpdated();
    }
  };

  // Calendar grid days for viewMonth
  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const firstDayOffset = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthLabel = viewMonth.toLocaleString('en-IN', {
    month: 'long',
    year: 'numeric',
  });

  if (!supabase) {
    return (
      <div className="max-w-xl mx-auto my-12 p-6 rounded-2xl bg-white border border-red-200 text-center">
        <p className="font-bold text-[#7A121D]">Supabase environment variables not configured.</p>
      </div>
    );
  }

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#DFCBB9]">
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#7A121D] text-[#FDE68A] text-[10px] font-bold uppercase tracking-wider mb-1">
            Rudrik Stays CMS
          </span>
          <h1 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#291D18]">
            Admin Portal &mdash; Images &amp; Dynamic Pricing
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onExitAdmin}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#DFCBB9] bg-white hover:bg-[#FCF7F1] text-xs font-bold text-[#291D18] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#7A121D]" />
            <span>Back to Website</span>
          </button>

          {session && (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#291D18] text-white text-xs font-bold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          )}
        </div>
      </div>

      {!session ? (
        <form
          onSubmit={handleLogin}
          className="max-w-md mx-auto bg-white rounded-3xl border border-[#DFCBB9] p-6 sm:p-8 shadow-xl space-y-4"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#7A121D] to-[#B45309] text-white flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif-display text-xl font-bold text-[#291D18]">
                Admin Sign In
              </h2>
              <p className="text-xs text-[#5C4B45]">
                Manage Tarapith &amp; Purulia room photos and calendar rates
              </p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#5C4B45] mb-1">
              Admin Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl border border-[#DFCBB9] px-3.5 py-2.5 text-sm font-semibold text-[#291D18]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#5C4B45] mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              required
              className="w-full rounded-xl border border-[#DFCBB9] px-3.5 py-2.5 text-sm font-semibold text-[#291D18]"
            />
          </div>

          {authError && (
            <p className="text-xs font-semibold text-red-700 bg-red-50 border border-red-200 rounded-xl p-2.5">
              {authError}
            </p>
          )}

          <button
            type="submit"
            disabled={authLoading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#7A121D] to-[#B45309] text-white text-sm font-bold shadow-md cursor-pointer disabled:opacity-60"
          >
            {authLoading ? 'Signing In...' : 'Sign In to Admin Portal'}
          </button>
        </form>
      ) : (
        <div className="space-y-6">
          {/* Property & Room Category Selector */}
          <div className="bg-white rounded-3xl border border-[#DFCBB9] p-4 sm:p-6 shadow-md space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {['tarapith', 'purulia'].map((propId) => {
                const active = selectedProperty === propId;
                const prop = PROPERTIES[propId];
                return (
                  <button
                    key={propId}
                    type="button"
                    onClick={() => handlePropertySwitch(propId)}
                    className={`p-3 sm:p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      active
                        ? propId === 'tarapith'
                          ? 'bg-[#FFF5F5] border-[#7A121D] shadow-sm'
                          : 'bg-[#ECFDF5] border-[#15803D] shadow-sm'
                        : 'bg-[#FCF7F1] border-[#DFCBB9] opacity-80 hover:opacity-100'
                    }`}
                  >
                    <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#B45309]">
                      {prop.location}
                    </p>
                    <p className="font-serif-display text-sm sm:text-lg font-bold text-[#291D18]">
                      {prop.fullName}
                    </p>
                  </button>
                );
              })}
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#5C4B45] mb-2">
                Select Room / Cottage Category:
              </p>
              <div className="flex flex-wrap gap-2">
                {propertyRooms.map((room) => {
                  const active = room.id === currentRoom.id;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => setSelectedRoomId(room.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#7A121D] text-white border-[#7A121D] shadow-xs'
                          : 'bg-[#FCF7F1] text-[#291D18] border-[#DFCBB9] hover:border-[#7A121D]/50'
                      }`}
                    >
                      {room.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mode Tabs */}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('pricing')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
                activeTab === 'pricing'
                  ? 'bg-[#7A121D] text-white shadow-md'
                  : 'bg-white border border-[#DFCBB9] text-[#291D18]'
              }`}
            >
              <IndianRupee className="w-4 h-4" />
              <span>Prices &amp; Date Calendar</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('images')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${
                activeTab === 'images'
                  ? 'bg-[#15803D] text-white shadow-md'
                  : 'bg-white border border-[#DFCBB9] text-[#291D18]'
              }`}
            >
              <ImagePlus className="w-4 h-4" />
              <span>Upload Category Photos ({currentDbImages.length})</span>
            </button>
          </div>

          {statusMsg && (
            <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#15803D]/30 text-xs sm:text-sm font-semibold text-[#15803D]">
              {statusMsg}
            </div>
          )}
          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm font-semibold text-red-700">
              {errorMsg}
            </div>
          )}

          {activeTab === 'pricing' ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left: Base Price + Add Calendar Range Form */}
              <div className="lg:col-span-5 space-y-5">
                <form
                  onSubmit={handleSaveBasePrice}
                  className="bg-white rounded-2xl border border-[#DFCBB9] p-5 shadow-sm space-y-3"
                >
                  <h3 className="font-serif-display text-lg font-bold text-[#291D18]">
                    Default Nightly Rate &mdash; {currentRoom.name}
                  </h3>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min="0"
                      value={basePriceInput}
                      onChange={(e) => setBasePriceInput(e.target.value)}
                      placeholder="e.g. 1500"
                      className="flex-1 rounded-xl border border-[#DFCBB9] px-3.5 py-2.5 text-sm font-bold text-[#291D18]"
                      required
                    />
                    <button
                      type="submit"
                      disabled={savingBase}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#7A121D] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
                    >
                      <Save className="w-4 h-4" />
                      <span>{savingBase ? 'Saving...' : 'Save'}</span>
                    </button>
                  </div>
                </form>

                <form
                  onSubmit={handleAddPriceRule}
                  className="bg-white rounded-2xl border border-[#DFCBB9] p-5 shadow-sm space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#B45309]" />
                    <h3 className="font-serif-display text-lg font-bold text-[#291D18]">
                      Set Upcoming Date Range Price
                    </h3>
                  </div>
                  <p className="text-xs text-[#5C4B45]">
                    Example: 10th to 20th = ₹5,000, 20th to 30th = ₹10,000.
                  </p>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] font-bold text-[#5C4B45] mb-1">
                        From Date
                      </label>
                      <input
                        type="date"
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full rounded-xl border border-[#DFCBB9] px-2.5 py-2 text-xs font-semibold"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#5C4B45] mb-1">
                        To Date
                      </label>
                      <input
                        type="date"
                        value={endDate}
                        min={startDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className="w-full rounded-xl border border-[#DFCBB9] px-2.5 py-2 text-xs font-semibold"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[11px] font-bold text-[#5C4B45] mb-1">
                        Price (₹ / night)
                      </label>
                      <input
                        type="number"
                        min="1"
                        value={rulePrice}
                        onChange={(e) => setRulePrice(e.target.value)}
                        placeholder="e.g. 5000"
                        className="w-full rounded-xl border border-[#DFCBB9] px-3 py-2 text-xs font-bold"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-[#5C4B45] mb-1">
                        Label (Optional)
                      </label>
                      <input
                        type="text"
                        value={ruleLabel}
                        onChange={(e) => setRuleLabel(e.target.value)}
                        placeholder="e.g. Festive Rate"
                        className="w-full rounded-xl border border-[#DFCBB9] px-3 py-2 text-xs font-semibold"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={savingRule}
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-[#15803D] to-[#16A34A] text-white text-xs font-bold shadow-sm cursor-pointer disabled:opacity-60"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{savingRule ? 'Adding...' : 'Apply Calendar Price Rule'}</span>
                  </button>
                </form>

                {/* Active Date Rules List */}
                {currentRules.length > 0 && (
                  <div className="bg-white rounded-2xl border border-[#DFCBB9] p-4 shadow-sm space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#7A121D]">
                        Active Date Rules ({currentRules.length})
                      </h4>
                      <button
                        type="button"
                        onClick={handleResetCategory}
                        className="text-[11px] font-bold text-red-700 hover:underline cursor-pointer"
                      >
                        Reset All Rules
                      </button>
                    </div>
                    {currentRules.map((rule) => (
                      <div
                        key={rule.id}
                        className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#FCF7F1] border border-[#DFCBB9] text-xs"
                      >
                        <div>
                          <p className="font-bold text-[#291D18]">
                            {rule.start_date} &rarr; {rule.end_date}
                          </p>
                          <p className="text-[#15803D] font-bold">
                            {formatINR(rule.price)}/night &bull; {rule.label}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteRule(rule.id)}
                          aria-label="Delete price rule"
                          className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Visual Pricing Calendar */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-[#DFCBB9] p-5 shadow-sm">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="font-serif-display text-lg font-bold text-[#291D18]">
                    Rate Calendar &mdash; {monthLabel}
                  </h3>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setViewMonth(new Date(year, month - 1, 1))
                      }
                      className="p-1.5 rounded-lg border border-[#DFCBB9] hover:bg-[#FCF7F1] cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setViewMonth(new Date(year, month + 1, 1))
                      }
                      className="p-1.5 rounded-lg border border-[#DFCBB9] hover:bg-[#FCF7F1] cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] font-bold text-[#5C4B45] mb-1.5">
                  {WEEKDAYS.map((wd) => (
                    <div key={wd}>{wd}</div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1.5">
                  {Array.from({ length: firstDayOffset }).map((_, idx) => (
                    <div key={`empty-${idx}`} />
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, idx) => {
                    const dayNum = idx + 1;
                    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(
                      dayNum
                    ).padStart(2, '0')}`;
                    const info = getEffectivePriceForDate(
                      currentRoom.id,
                      currentBasePrice,
                      currentRules,
                      dateStr
                    );
                    return (
                      <div
                        key={dateStr}
                        className={`rounded-xl p-1.5 sm:p-2 border text-center ${
                          info.isCustomDateRate
                            ? 'bg-[#FFF5F5] border-[#7A121D]/45'
                            : 'bg-[#FCF7F1] border-[#DFCBB9]/80'
                        }`}
                      >
                        <p className="text-[10px] font-bold text-[#5C4B45]">
                          {dayNum}
                        </p>
                        <p
                          className={`text-[10px] sm:text-xs font-extrabold mt-0.5 truncate ${
                            info.isCustomDateRate
                              ? 'text-[#7A121D]'
                              : 'text-[#15803D]'
                          }`}
                        >
                          {info.price > 0 ? `₹${info.price.toLocaleString('en-IN')}` : '—'}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-[#DFCBB9] p-5 sm:p-6 shadow-sm space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-[#DFCBB9]">
                <div className="flex-1">
                  <label className="block text-xs font-bold text-[#5C4B45] mb-1">
                    Photo Label (e.g. Double Bed, Washroom, Balcony)
                  </label>
                  <input
                    type="text"
                    value={photoLabel}
                    onChange={(e) => setPhotoLabel(e.target.value)}
                    className="w-full sm:max-w-xs rounded-xl border border-[#DFCBB9] px-3.5 py-2 text-xs font-semibold"
                  />
                </div>

                <label className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#15803D] to-[#16A34A] text-white text-xs font-bold shadow-md cursor-pointer">
                  <Upload className="w-4 h-4" />
                  <span>{uploading ? 'Uploading...' : `Upload Images for ${currentRoom.name}`}</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    disabled={uploading}
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              {currentDbImages.length === 0 ? (
                <p className="text-xs sm:text-sm text-[#5C4B45] py-6 text-center">
                  No custom Supabase photos uploaded yet for <strong>{currentRoom.name}</strong>. Upload photos above to add them live to this category!
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {currentDbImages.map((imgRow) => (
                    <div
                      key={imgRow.id}
                      className="relative rounded-2xl overflow-hidden border border-[#DFCBB9] bg-[#FCF7F1]"
                    >
                      <img
                        src={imgRow.src}
                        alt={imgRow.label}
                        className="w-full h-36 object-cover"
                      />
                      <div className="p-2 flex items-center justify-between gap-1">
                        <span className="text-[11px] font-bold text-[#291D18] truncate">
                          {imgRow.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteImage(imgRow)}
                          aria-label="Delete uploaded image"
                          className="p-1 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
