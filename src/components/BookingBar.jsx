import { useState, useMemo } from 'react';
import {
  MessageCircle,
  Copy,
  Check,
  X,
  AlertCircle,
  Calendar,
  CalendarCheck,
  BadgePercent,
  Clock,
  BedDouble,
  Users,
  User,
  Sparkles,
  Phone,
  MapPin,
  Coffee,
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
      className="relative py-7 sm:py-14 px-3 sm:px-6 lg:px-8 scroll-mt-20 overflow-hidden bg-[#3D080E]"
    >
      {/* Rich Scenic Backdrop behind Reservation Section */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src={isTarapith ? '/images/tarapith-temple.jpg' : '/images/purulia-camp.jpg?v=3'}
          alt=""
          className="w-full h-full object-cover opacity-20 transition-opacity duration-500"
        />
        <div
          className="absolute inset-0"
          style={{
            background: isTarapith
              ? 'linear-gradient(125deg, rgba(61,8,14,0.95) 0%, rgba(122,18,29,0.88) 55%, rgba(41,29,24,0.94) 100%)'
              : 'linear-gradient(125deg, rgba(20,48,34,0.95) 0%, rgba(27,59,43,0.90) 55%, rgba(14,34,24,0.95) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-4 sm:mb-8 text-white">
          <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.24em] text-[#FDE68A] mb-1">
            Direct Reservation Desk
          </p>
          <h2 className="font-serif-display text-xl sm:text-4xl font-bold">
            Reserve Your Stay Directly
          </h2>
          <p className="hidden sm:block text-sm text-white/80 mt-1.5">
            Zero OTA commission &bull; Instant WhatsApp inquiry to our on-site reception
          </p>
        </div>

        {/* Two-Column Colorful Reservation Card */}
        <div className="bg-[#FCF7F1] rounded-2xl sm:rounded-3xl border border-[#E5BD76]/40 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Property Spotlight Panel (Compact strip on mobile, full card on lg+) */}
          <div
            className={`lg:col-span-4 p-3.5 sm:p-6 text-white flex flex-row lg:flex-col items-center lg:items-stretch justify-between gap-3 lg:gap-5 ${
              isTarapith
                ? 'bg-gradient-to-br from-[#7A121D] via-[#5E0B14] to-[#3D080E]'
                : 'bg-gradient-to-br from-[#1B3B2B] via-[#143022] to-[#0D2117]'
            }`}
          >
            <div className="flex flex-row lg:flex-col items-center lg:items-stretch gap-3 flex-1 min-w-0">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 lg:w-full lg:h-40 rounded-xl lg:rounded-2xl overflow-hidden border border-white/20 shadow-md bg-black/20 shrink-0">
                <img
                  src={currentProperty.image}
                  alt={currentProperty.fullName}
                  className={`w-full h-full ${
                    isTarapith
                      ? 'object-cover object-[50%_62%]'
                      : 'object-cover object-center'
                  }`}
                />
                <span className="hidden lg:inline-block absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-black/65 backdrop-blur-xs text-[10px] font-bold text-[#FDE68A]">
                  {currentProperty.category}
                </span>
              </div>

              <div className="min-w-0">
                <h3 className="font-serif-display text-sm sm:text-lg lg:text-xl font-bold leading-snug truncate">
                  {currentProperty.fullName}
                </h3>
                <p className="hidden lg:flex items-start gap-1.5 text-xs text-white/80 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#FDE68A] shrink-0 mt-0.5" />
                  <span>{currentProperty.address}</span>
                </p>
                <p className="lg:hidden text-[11px] text-[#FDE68A] font-medium truncate mt-0.5">
                  In: {currentProperty.checkInTime} &bull; Out: {currentProperty.checkOutTime}
                </p>
              </div>
            </div>

            <div className="hidden lg:block space-y-2 pt-3 border-t border-white/15 text-xs">
              <div className="flex items-center gap-2 text-[#FDE68A] font-semibold">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>
                  Check-in: {currentProperty.checkInTime} &bull; Check-out:{' '}
                  {currentProperty.checkOutTime}
                </span>
              </div>

              {!isTarapith && (
                <div className="flex items-center gap-2 text-emerald-200 font-semibold">
                  <Coffee className="w-3.5 h-3.5 shrink-0" />
                  <span>Complimentary Breakfast Included</span>
                </div>
              )}

              <div className="flex items-center gap-2 text-white/90">
                <BadgePercent className="w-3.5 h-3.5 text-[#FDE68A] shrink-0" />
                <span>Direct WhatsApp Desk &bull; Best Rate Guarantee</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-8 p-3.5 sm:p-7 flex flex-col justify-between gap-3 sm:gap-5"
          >
            {/* Destination Switcher Pills */}
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#5C4B45] mb-2">
                1. Choose Destination
              </span>
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => handlePropertyChange('tarapith')}
                  className={`p-2.5 sm:p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-1.5 ${
                    isTarapith
                      ? 'bg-[#FFF5F5] border-[#7A121D] ring-1 ring-[#7A121D] shadow-xs'
                      : 'bg-white border-[#DFCBB9] hover:border-[#7A121D]/40'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-serif-display text-xs sm:text-sm font-bold text-[#291D18] truncate">
                      Hotel Rudrik
                    </p>
                    <p className="text-[10px] sm:text-[11px] text-[#7A121D] font-medium truncate">
                      Tarapith &bull; 9 Rooms
                    </p>
                  </div>
                  <span
                    className={`w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border-2 shrink-0 ${
                      isTarapith
                        ? 'bg-[#7A121D] border-[#7A121D]'
                        : 'border-[#DFCBB9]'
                    }`}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => handlePropertyChange('purulia')}
                  className={`p-2.5 sm:p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-1.5 ${
                    !isTarapith
                      ? 'bg-[#F0FDF4] border-[#15803D] ring-1 ring-[#15803D] shadow-xs'
                      : 'bg-white border-[#DFCBB9] hover:border-[#15803D]/40'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-serif-display text-xs sm:text-sm font-bold text-[#291D18] truncate">
                      Nature Camp
                    </p>
                    <p className="text-[10px] sm:text-[11px] text-[#15803D] font-medium truncate">
                      Purulia &bull; Cottages
                    </p>
                  </div>
                  <span
                    className={`w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border-2 shrink-0 ${
                      !isTarapith
                        ? 'bg-[#15803D] border-[#15803D]'
                        : 'border-[#DFCBB9]'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Quick Dates & Stay Duration */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#DFCBB9]">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-bold text-[#5C4B45] mr-1">
                  Quick dates:
                </span>
                <button
                  type="button"
                  onClick={() => applyQuickPreset(0, 1)}
                  className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white hover:bg-[#F2E6D8] border border-[#DFCBB9] text-[#291D18] transition-colors cursor-pointer"
                >
                  Tonight (1N)
                </button>
                <button
                  type="button"
                  onClick={() => applyQuickPreset(1, 1)}
                  className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white hover:bg-[#F2E6D8] border border-[#DFCBB9] text-[#291D18] transition-colors cursor-pointer"
                >
                  Tomorrow (1N)
                </button>
                <button
                  type="button"
                  onClick={() => applyQuickPreset(2, 2)}
                  className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white hover:bg-[#F2E6D8] border border-[#DFCBB9] text-[#291D18] transition-colors cursor-pointer"
                >
                  Weekend (2N)
                </button>
              </div>

              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                  isTarapith
                    ? 'bg-[#7A121D]/10 text-[#7A121D]'
                    : 'bg-[#15803D]/15 text-[#15803D]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                {nightCount > 0
                  ? `${nightCount} ${nightCount === 1 ? 'Night' : 'Nights'} Stay`
                  : 'Select valid dates'}
              </span>
            </div>

            {/* Form Inputs */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
              {/* Room / Cottage */}
              <div className="col-span-2">
                <label
                  htmlFor="booking-room"
                  className="flex items-center gap-1.5 text-[11px] font-bold text-[#5C4B45] mb-1.5"
                >
                  <BedDouble className="w-3.5 h-3.5 text-[#7A121D]" />
                  2. Select Room / Cottage Type
                </label>
                <select
                  id="booking-room"
                  value={selectedRoomName}
                  onChange={(e) => setSelectedRoomName(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-[#DFCBB9] bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-[#291D18] focus:outline-none focus:ring-2 focus:ring-[#7A121D]"
                >
                  {availableRooms.map((room) => (
                    <option key={room.id} value={room.name}>
                      {room.name} ({room.capacityLabel})
                    </option>
                  ))}
                </select>
              </div>

              {/* Check-in */}
              <div>
                <label
                  htmlFor="booking-checkin"
                  className="flex items-center gap-1.5 text-[11px] font-bold text-[#5C4B45] mb-1.5"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#7A121D]" />
                  Check-in Date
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
                  className="w-full min-w-0 max-w-full min-h-[44px] rounded-xl border border-[#DFCBB9] bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-[#291D18] focus:outline-none focus:ring-2 focus:ring-[#7A121D]"
                  required
                />
              </div>

              {/* Check-out */}
              <div>
                <label
                  htmlFor="booking-checkout"
                  className="flex items-center gap-1.5 text-[11px] font-bold text-[#5C4B45] mb-1.5"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#7A121D]" />
                  Check-out Date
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
                  className="w-full min-w-0 max-w-full min-h-[44px] rounded-xl border border-[#DFCBB9] bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-[#291D18] focus:outline-none focus:ring-2 focus:ring-[#7A121D]"
                  required
                />
              </div>

              {/* Guests */}
              <div>
                <label
                  htmlFor="booking-guests"
                  className="flex items-center gap-1.5 text-[11px] font-bold text-[#5C4B45] mb-1.5"
                >
                  <Users className="w-3.5 h-3.5 text-[#7A121D]" />
                  Guests
                </label>
                <select
                  id="booking-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-[#DFCBB9] bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-[#291D18] focus:outline-none focus:ring-2 focus:ring-[#7A121D]"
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
                  className="flex items-center gap-1.5 text-[11px] font-bold text-[#5C4B45] mb-1.5"
                >
                  <User className="w-3.5 h-3.5 text-[#7A121D]" />
                  Your Name (Optional)
                </label>
                <input
                  id="booking-name"
                  type="text"
                  placeholder="Enter full name"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-[#DFCBB9] bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-[#291D18] placeholder:text-[#5C4B45]/50 focus:outline-none focus:ring-2 focus:ring-[#7A121D]"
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

            {/* Submit Actions */}
            <div className="pt-1 flex flex-row gap-2 sm:gap-3">
              <button
                type="submit"
                className="btn-sheen flex-1 min-h-[44px] sm:min-h-[48px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#15803D] to-[#25D366] hover:from-[#166534] hover:to-[#1EBE5D] text-white text-xs sm:text-sm font-bold transition-all shadow-lg cursor-pointer whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span className="sm:hidden">Book on WhatsApp</span>
                <span className="hidden sm:inline">Preview &amp; Book on WhatsApp</span>
              </button>

              <a
                href={currentProperty.telHref}
                className="min-h-[44px] sm:min-h-[48px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-xl border border-[#DFCBB9] bg-white hover:bg-[#F2E6D8] text-[#291D18] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#7A121D] shrink-0" />
                <span className="sm:hidden">Call</span>
                <span className="hidden sm:inline">Call {currentProperty.location}</span>
              </a>
            </div>
          </form>
        </div>
      </div>

      {/* Inquiry Preview Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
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
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-bold transition-colors shadow-sm"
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
