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
      className="relative z-20 mt-2 lg:-mt-14 px-4 sm:px-6 lg:px-8 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border-2 border-[#E8D9CE] shadow-2xl overflow-hidden flex flex-col lg:flex-row items-stretch"
        >
          {/* Left Maroon Cap */}
          <div className="bg-gradient-to-br from-[#7A121D] to-[#5E0B14] text-white px-5 py-4 lg:py-5 flex items-center justify-between lg:flex-col lg:items-start lg:justify-center gap-3 lg:w-52 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                <CalendarCheck className="w-5 h-5 text-[#FDE68A]" />
              </div>
              <div>
                <p className="font-serif-display font-bold text-sm sm:text-base leading-tight">
                  Plan Your Stay
                </p>
                <p className="text-[11px] text-white/85 mt-0.5">Book Directly</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-semibold text-[#FDE68A]">
              <BadgePercent className="w-3 h-3" />
              0% OTA Fee
            </span>
          </div>

          {/* Middle Form Fields */}
          <div className="flex-1 p-4 sm:p-5 flex flex-col justify-center">
            {/* Quick 1-Tap Date Presets */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold text-[#5C4B45] mr-1 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#7A121D]" />
                  Quick dates:
                </span>
                <button
                  type="button"
                  onClick={() => applyQuickPreset(0, 1)}
                  className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#FDF8F3] hover:bg-[#F7EAE0] border border-[#E8D9CE] text-[#291D18] transition-colors cursor-pointer"
                >
                  Tonight (1N)
                </button>
                <button
                  type="button"
                  onClick={() => applyQuickPreset(1, 1)}
                  className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#FDF8F3] hover:bg-[#F7EAE0] border border-[#E8D9CE] text-[#291D18] transition-colors cursor-pointer"
                >
                  Tomorrow (1N)
                </button>
                <button
                  type="button"
                  onClick={() => applyQuickPreset(2, 2)}
                  className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#FDF8F3] hover:bg-[#F7EAE0] border border-[#E8D9CE] text-[#291D18] transition-colors cursor-pointer"
                >
                  2-Night Getaway
                </button>
              </div>

              <span className="text-xs font-bold text-[#7A121D]">
                {nightCount > 0
                  ? `${nightCount} ${nightCount === 1 ? 'Night' : 'Nights'} Selected`
                  : 'Select valid dates'}
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-6 gap-2.5 sm:gap-3 items-end">
              {/* Property */}
              <div className="col-span-2 lg:col-span-1">
                <label
                  htmlFor="booking-property"
                  className="block text-[11px] font-semibold text-[#5C4B45] mb-1"
                >
                  Property
                </label>
                <select
                  id="booking-property"
                  value={selectedPropertyId}
                  onChange={(e) => handlePropertyChange(e.target.value)}
                  className="w-full min-h-[42px] rounded-lg border border-[#E8D9CE] bg-[#FDF8F3] px-2.5 py-2 text-xs sm:text-[13px] font-medium text-[#291D18] focus:outline-none focus:ring-2 focus:ring-[#7A121D]"
                >
                  <option value="tarapith">Hotel Rudrik (Tarapith)</option>
                  <option value="purulia">Rudrik Nature Camp (Purulia)</option>
                </select>
              </div>

              {/* Room / Cottage */}
              <div className="col-span-2 lg:col-span-1">
                <label
                  htmlFor="booking-room"
                  className="block text-[11px] font-semibold text-[#5C4B45] mb-1"
                >
                  Room / Cottage
                </label>
                <select
                  id="booking-room"
                  value={selectedRoomName}
                  onChange={(e) => setSelectedRoomName(e.target.value)}
                  className="w-full min-h-[42px] rounded-lg border border-[#E8D9CE] bg-[#FDF8F3] px-2.5 py-2 text-xs sm:text-[13px] font-medium text-[#291D18] focus:outline-none focus:ring-2 focus:ring-[#7A121D]"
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
                  className="block text-[11px] font-semibold text-[#5C4B45] mb-1"
                >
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
                  className="w-full min-w-0 max-w-full min-h-[42px] rounded-lg border border-[#E8D9CE] bg-[#FDF8F3] px-2.5 py-2 text-xs sm:text-[13px] font-medium text-[#291D18] focus:outline-none focus:ring-2 focus:ring-[#7A121D]"
                  required
                />
              </div>

              {/* Check-out */}
              <div>
                <label
                  htmlFor="booking-checkout"
                  className="block text-[11px] font-semibold text-[#5C4B45] mb-1"
                >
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
                  className="w-full min-w-0 max-w-full min-h-[42px] rounded-lg border border-[#E8D9CE] bg-[#FDF8F3] px-2.5 py-2 text-xs sm:text-[13px] font-medium text-[#291D18] focus:outline-none focus:ring-2 focus:ring-[#7A121D]"
                  required
                />
              </div>

              {/* Guests */}
              <div>
                <label
                  htmlFor="booking-guests"
                  className="block text-[11px] font-semibold text-[#5C4B45] mb-1"
                >
                  Guests
                </label>
                <select
                  id="booking-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full min-h-[42px] rounded-lg border border-[#E8D9CE] bg-[#FDF8F3] px-2.5 py-2 text-xs sm:text-[13px] font-medium text-[#291D18] focus:outline-none focus:ring-2 focus:ring-[#7A121D]"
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
                  className="block text-[11px] font-semibold text-[#5C4B45] mb-1"
                >
                  Guest Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  placeholder="Optional"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full min-h-[42px] rounded-lg border border-[#E8D9CE] bg-[#FDF8F3] px-2.5 py-2 text-xs sm:text-[13px] font-medium text-[#291D18] placeholder:text-[#5C4B45]/60 focus:outline-none focus:ring-2 focus:ring-[#7A121D]"
                />
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="mt-3 flex items-center gap-2 text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          {/* Right Submit CTA */}
          <div className="px-4 pb-4 lg:p-4 lg:pl-0 flex items-center justify-center shrink-0">
            <button
              type="submit"
              className="w-full lg:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#7A121D] hover:bg-[#5E0B14] text-white text-xs sm:text-sm font-bold transition-colors shadow-md cursor-pointer whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              Check Availability
            </button>
          </div>
        </form>

        {/* Bottom Micro-confirmation strip */}
        <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#5C4B45]">
          <span className="inline-flex items-center gap-1.5 text-[#291D18]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#7A121D]" />
            Instant WhatsApp Confirmation
          </span>
          <span className="text-[#E8D9CE]">&bull;</span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-[#7A121D]" />
            Best Direct Tariff Guaranteed
          </span>
          <span className="text-[#E8D9CE] hidden sm:inline">&bull;</span>
          <span className="hidden sm:inline">
            Desk: <strong className="text-[#7A121D]">{currentProperty.phoneDisplay}</strong>
          </span>
        </div>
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
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F7EAE0] text-[#7A121D] mb-2">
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
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#7A121D] hover:bg-[#5E0B14] text-white text-sm font-semibold transition-colors shadow-sm"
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
