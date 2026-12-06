import { useState, useMemo } from 'react';
import {
  MessageCircle,
  Copy,
  Check,
  X,
  AlertCircle,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  BadgePercent,
  Clock,
  Building2,
  BedDouble,
  Users,
  User,
  Sparkles,
} from 'lucide-react';
import { PROPERTIES } from '../data/properties';

function formatDate(d) {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDefaultDates() {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const dayAfter = new Date(today);
  dayAfter.setDate(today.getDate() + 2);

  return {
    todayStr: formatDate(today),
    tomorrowStr: formatDate(tomorrow),
    dayAfterStr: formatDate(dayAfter),
  };
}

export default function BookingBar({
  selectedPropertyId,
  setSelectedPropertyId,
  selectedRoomName,
  setSelectedRoomName,
}) {
  const { todayStr, tomorrowStr, dayAfterStr } = useMemo(() => getDefaultDates(), []);

  const [checkIn, setCheckIn] = useState(tomorrowStr);
  const [checkOut, setCheckOut] = useState(dayAfterStr);
  const [guests, setGuests] = useState('2 Guests');
  const [guestName, setGuestName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const currentProperty = PROPERTIES[selectedPropertyId] || PROPERTIES.tarapith;
  const availableRooms = currentProperty.rooms;
  const isTarapith = selectedPropertyId === 'tarapith';

  const nightCount = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffMs = end.getTime() - start.getTime();
    return Math.round(diffMs / (1000 * 60 * 60 * 24));
  }, [checkIn, checkOut]);

  const applyQuickPreset = (daysFromToday, nights) => {
    const start = new Date();
    start.setDate(start.getDate() + daysFromToday);
    const end = new Date(start);
    end.setDate(start.getDate() + nights);
    setCheckIn(formatDate(start));
    setCheckOut(formatDate(end));
    setErrorMsg('');
  };

  const handlePropertyChange = (newPropId) => {
    setSelectedPropertyId(newPropId);
    const nextRooms = PROPERTIES[newPropId].rooms;
    setSelectedRoomName(nextRooms[0].name);
    setErrorMsg('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!checkIn || !checkOut || nightCount <= 0) {
      setErrorMsg('Check-out date must be at least 1 night after Check-in date.');
      return;
    }
    setErrorMsg('');
    setCopied(false);
    setModalOpen(true);
  };

  const inquiryMessage = useMemo(() => {
    const nightsText = nightCount === 1 ? '1 Night' : `${nightCount} Nights`;
    const nameLine = guestName.trim() ? `Guest Name: ${guestName.trim()}\n` : '';
    return (
      `Namaste Rudrik Stays Desk,\n` +
      `I would like to check room availability & direct booking tariff:\n\n` +
      `Property: ${currentProperty.fullName}\n` +
      `Stay Type: ${selectedRoomName}\n` +
      `Check-in: ${checkIn}\n` +
      `Check-out: ${checkOut} (${nightsText})\n` +
      `Guests: ${guests}\n` +
      nameLine +
      `\nPlease share availability and best direct rate. Thank you!`
    );
  }, [currentProperty.fullName, selectedRoomName, checkIn, checkOut, nightCount, guests, guestName]);

  const whatsappUrl = `https://wa.me/${currentProperty.phoneRaw}?text=${encodeURIComponent(
    inquiryMessage
  )}`;

  const handleCopyText = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(inquiryMessage);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = inquiryMessage;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="booking-bar"
      className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#EAD9C8]/55 border-y border-[#DFCBB9] scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="bg-[#FCF7F1] rounded-3xl border border-[#DFCBB9] shadow-2xl overflow-hidden"
        >
          {/* Top Rich Gradient Header Bar */}
          <div className="bg-gradient-to-r from-[#5E0B14] via-[#7A121D] to-[#4E0810] text-white px-5 py-3.5 sm:px-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                <CalendarCheck className="w-5 h-5 text-[#FDE68A]" />
              </div>
              <div>
                <h2 className="font-serif-display font-bold text-base sm:text-lg leading-tight">
                  Direct Property Reservation
                </h2>
                <p className="text-[11px] text-white/80">
                  Zero middlemen &bull; Direct desk confirmation on WhatsApp
                </p>
              </div>
            </div>

            {/* Visual Destination Switcher Pills */}
            <div className="inline-flex p-1 rounded-full bg-black/25 border border-white/15 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => handlePropertyChange('tarapith')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  isTarapith
                    ? 'bg-white text-[#7A121D] shadow-sm'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                Hotel Rudrik (Tarapith)
              </button>
              <button
                type="button"
                onClick={() => handlePropertyChange('purulia')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  !isTarapith
                    ? 'bg-[#15803D] text-white shadow-sm'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                Nature Camp (Purulia)
              </button>
            </div>
          </div>

          {/* Form Body */}
          <div className="p-4 sm:p-6 space-y-4">
            {/* Quick Date Presets + Live Night Summary */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E8D9CE]/70">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-[#5C4B45] mr-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#7A121D]" />
                  Quick dates:
                </span>
                <button
                  type="button"
                  onClick={() => applyQuickPreset(0, 1)}
                  className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#FDF8F3] hover:bg-[#F7EAE0] border border-[#E8D9CE] text-[#291D18] transition-colors cursor-pointer"
                >
                  Tonight (1N)
                </button>
                <button
                  type="button"
                  onClick={() => applyQuickPreset(1, 1)}
                  className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#FDF8F3] hover:bg-[#F7EAE0] border border-[#E8D9CE] text-[#291D18] transition-colors cursor-pointer"
                >
                  Tomorrow (1N)
                </button>
                <button
                  type="button"
                  onClick={() => applyQuickPreset(2, 2)}
                  className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#FDF8F3] hover:bg-[#F7EAE0] border border-[#E8D9CE] text-[#291D18] transition-colors cursor-pointer"
                >
                  Weekend (2N)
                </button>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7EAE0] text-xs font-bold text-[#7A121D]">
                <Sparkles className="w-3.5 h-3.5" />
                {nightCount > 0
                  ? `${nightCount} ${nightCount === 1 ? 'Night' : 'Nights'} Stay`
                  : 'Select valid dates'}
              </div>
            </div>

            {/* Clean Input Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-3 items-end">
              {/* Property */}
              <div className="col-span-2 lg:col-span-1">
                <label
                  htmlFor="booking-property"
                  className="flex items-center gap-1 text-[11px] font-bold text-[#5C4B45] mb-1.5"
                >
                  <Building2 className="w-3.5 h-3.5 text-[#7A121D]" />
                  Property
                </label>
                <select
                  id="booking-property"
                  value={selectedPropertyId}
                  onChange={(e) => handlePropertyChange(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-[#E8D9CE] bg-[#FDF8F3] px-3 py-2 text-xs sm:text-[13px] font-semibold text-[#291D18] focus:outline-none focus:ring-2 focus:ring-[#7A121D]"
                >
                  <option value="tarapith">Hotel Rudrik (Tarapith)</option>
                  <option value="purulia">Rudrik Nature Camp (Purulia)</option>
                </select>
              </div>

              {/* Room / Cottage */}
              <div className="col-span-2 lg:col-span-1">
                <label
                  htmlFor="booking-room"
                  className="flex items-center gap-1 text-[11px] font-bold text-[#5C4B45] mb-1.5"
                >
                  <BedDouble className="w-3.5 h-3.5 text-[#7A121D]" />
                  Room / Cottage
                </label>
                <select
                  id="booking-room"
                  value={selectedRoomName}
                  onChange={(e) => setSelectedRoomName(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-[#E8D9CE] bg-[#FDF8F3] px-3 py-2 text-xs sm:text-[13px] font-semibold text-[#291D18] focus:outline-none focus:ring-2 focus:ring-[#7A121D]"
                >
                  {availableRooms.map((room) => (
                    <option key={room.id} value={room.name}>
                      {room.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Check-in */}
              <div>
                <label
                  htmlFor="booking-checkin"
                  className="flex items-center gap-1 text-[11px] font-bold text-[#5C4B45] mb-1.5"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#7A121D]" />
                  Check-in
                </label>
                <input
                  id="booking-checkin"
                  type="date"
                  min={todayStr}
                  value={checkIn}
                  onChange={(e) => {
                    setCheckIn(e.target.value);
                    setErrorMsg('');
                  }}
                  className="w-full min-w-0 max-w-full min-h-[44px] rounded-xl border border-[#E8D9CE] bg-[#FDF8F3] px-2.5 py-2 text-xs sm:text-[13px] font-semibold text-[#291D18] focus:outline-none focus:ring-2 focus:ring-[#7A121D]"
                  required
                />
              </div>

              {/* Check-out */}
              <div>
                <label
                  htmlFor="booking-checkout"
                  className="flex items-center gap-1 text-[11px] font-bold text-[#5C4B45] mb-1.5"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#7A121D]" />
                  Check-out
                </label>
                <input
                  id="booking-checkout"
                  type="date"
                  min={checkIn || todayStr}
                  value={checkOut}
                  onChange={(e) => {
                    setCheckOut(e.target.value);
                    setErrorMsg('');
                  }}
                  className="w-full min-w-0 max-w-full min-h-[44px] rounded-xl border border-[#E8D9CE] bg-[#FDF8F3] px-2.5 py-2 text-xs sm:text-[13px] font-semibold text-[#291D18] focus:outline-none focus:ring-2 focus:ring-[#7A121D]"
                  required
                />
              </div>

              {/* Guests */}
              <div>
                <label
                  htmlFor="booking-guests"
                  className="flex items-center gap-1 text-[11px] font-bold text-[#5C4B45] mb-1.5"
                >
                  <Users className="w-3.5 h-3.5 text-[#7A121D]" />
                  Guests
                </label>
                <select
                  id="booking-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-[#E8D9CE] bg-[#FDF8F3] px-2.5 py-2 text-xs sm:text-[13px] font-semibold text-[#291D18] focus:outline-none focus:ring-2 focus:ring-[#7A121D]"
                >
                  <option value="1 Guest">1 Guest</option>
                  <option value="2 Guests">2 Guests</option>
                  <option value="3 Guests">3 Guests</option>
                  <option value="4 Guests">4 Guests</option>
                  <option value="5+ Guests">5+ Guests</option>
                </select>
              </div>

              {/* Guest Name */}
              <div>
                <label
                  htmlFor="booking-name"
                  className="flex items-center gap-1 text-[11px] font-bold text-[#5C4B45] mb-1.5"
                >
                  <User className="w-3.5 h-3.5 text-[#7A121D]" />
                  Your Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  placeholder="Optional"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-[#E8D9CE] bg-[#FDF8F3] px-3 py-2 text-xs sm:text-[13px] font-semibold text-[#291D18] placeholder:text-[#5C4B45]/60 focus:outline-none focus:ring-2 focus:ring-[#7A121D]"
                />
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="flex items-center gap-2 text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Action Footer */}
            <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#5C4B45]">
                <span className="inline-flex items-center gap-1 font-semibold text-[#15803D]">
                  <BadgePercent className="w-3.5 h-3.5" />
                  0% OTA Commission
                </span>
                <span className="inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#7A121D]" />
                  Direct Desk: <strong className="text-[#291D18]">{currentProperty.phoneDisplay}</strong>
                </span>
                {selectedPropertyId === 'purulia' ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-[#1B3B2B]">
                    Check-in {PROPERTIES.purulia.checkInTime} / Out {PROPERTIES.purulia.checkOutTime} &bull; Complimentary Breakfast
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-semibold text-[#7A121D]">
                    Check-in {PROPERTIES.tarapith.checkInTime} / Out {PROPERTIES.tarapith.checkOutTime}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-gradient-to-r from-[#15803D] to-[#166534] hover:from-[#166534] hover:to-[#14532D] text-white text-sm font-bold transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                <MessageCircle className="w-4 h-4" />
                Preview &amp; Book on WhatsApp
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Inquiry Preview Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="bg-white rounded-2xl border border-[#E8D9CE] max-w-lg w-full p-6 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close inquiry preview"
              className="absolute right-4 top-4 p-1.5 rounded-full text-[#5C4B45] hover:text-[#291D18] hover:bg-[#F6ECE2] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4 pr-8">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#ECFDF5] text-[#15803D] mb-2">
                Direct Desk Inquiry
              </span>
              <h3 id="modal-title" className="font-serif-display text-xl font-bold text-[#291D18]">
                Confirm Your WhatsApp Message
              </h3>
              <p className="text-sm text-[#5C4B45] mt-1">
                Sending to <span className="font-semibold text-[#291D18]">{currentProperty.fullName}</span>{' '}
                (<span className="font-semibold text-[#7A121D]">{currentProperty.phoneDisplay}</span>)
              </p>
            </div>

            <pre className="bg-[#FDF8F3] border border-[#E8D9CE] rounded-xl p-4 text-xs sm:text-sm text-[#291D18] whitespace-pre-wrap font-sans leading-relaxed mb-5">
              {inquiryMessage}
            </pre>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-bold transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Open WhatsApp
              </a>

              <button
                type="button"
                onClick={handleCopyText}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#E8D9CE] bg-[#FDF8F3] hover:bg-[#F6ECE2] text-sm font-semibold text-[#291D18] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#5C4B45]" />
                    Copy Text
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
