import { useState, useMemo } from 'react';
import {
  MapPin,
  Calendar,
  Users,
  Search,
  MessageCircle,
  Copy,
  Check,
  X,
  AlertCircle,
  BedDouble,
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
      className="relative z-20 -mt-9 sm:-mt-10 px-4 sm:px-6 lg:px-8 scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto">
        <form
          onSubmit={handleSubmit}
          className="bg-[#FDF9F5] rounded-2xl lg:rounded-full border border-[#E5D6C7] shadow-2xl p-3 sm:p-2.5 lg:pl-6 flex flex-col lg:flex-row items-stretch lg:items-center gap-3 lg:gap-0"
        >
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-0 lg:divide-x divide-[#E5D6C7]">
            {/* Select Location */}
            <div className="sm:col-span-2 lg:col-span-1 lg:pr-4 flex items-center gap-2.5 min-w-0">
              <MapPin className="w-5 h-5 text-[#560B14] shrink-0" />
              <div className="min-w-0 flex-1">
                <label
                  htmlFor="booking-property"
                  className="block text-[11px] font-bold text-[#2B1618]"
                >
                  Select Location
                </label>
                <select
                  id="booking-property"
                  value={selectedPropertyId}
                  onChange={(e) => handlePropertyChange(e.target.value)}
                  className="w-full bg-transparent text-xs text-[#644A4D] font-medium focus:outline-none cursor-pointer truncate"
                >
                  <option value="tarapith">Tarapith (Hotel Rudrik)</option>
                  <option value="purulia">Purulia (Nature Camp)</option>
                </select>
              </div>
            </div>

            {/* Check In */}
            <div className="lg:px-4 flex items-center gap-2.5 min-w-0">
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#560B14] shrink-0" />
              <div className="min-w-0 flex-1">
                <label
                  htmlFor="booking-checkin"
                  className="block text-[11px] font-bold text-[#2B1618]"
                >
                  Check In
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
                  className="w-full min-w-0 bg-transparent text-xs text-[#644A4D] font-medium focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Check Out */}
            <div className="lg:px-4 flex items-center gap-2.5 min-w-0">
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#560B14] shrink-0" />
              <div className="min-w-0 flex-1">
                <label
                  htmlFor="booking-checkout"
                  className="block text-[11px] font-bold text-[#2B1618]"
                >
                  Check Out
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
                  className="w-full min-w-0 bg-transparent text-xs text-[#644A4D] font-medium focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Guests */}
            <div className="sm:col-span-2 lg:col-span-1 lg:px-4 flex items-center gap-2.5 min-w-0">
              <Users className="w-5 h-5 text-[#560B14] shrink-0" />
              <div className="min-w-0 flex-1">
                <label
                  htmlFor="booking-guests"
                  className="block text-[11px] font-bold text-[#2B1618]"
                >
                  Guests
                </label>
                <select
                  id="booking-guests"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full bg-transparent text-xs text-[#644A4D] font-medium focus:outline-none cursor-pointer"
                >
                  <option value="1 Guest">1 Guest</option>
                  <option value="2 Guests">2 Guests</option>
                  <option value="3 Guests">3 Guests</option>
                  <option value="4 Guests">4 Guests</option>
                  <option value="5+ Guests">5+ Guests</option>
                </select>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full lg:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl lg:rounded-full bg-[#560B14] hover:bg-[#3D080E] text-white text-xs sm:text-sm font-bold transition-colors shadow-md cursor-pointer whitespace-nowrap shrink-0"
          >
            <Search className="w-4 h-4 text-[#E5BD76]" />
            <span>Search Stays &rarr;</span>
          </button>
        </form>

        {errorMsg && (
          <div
            role="alert"
            className="mt-2.5 flex items-center justify-center gap-2 text-xs sm:text-sm text-red-700 bg-red-50 border border-red-200 rounded-full px-4 py-2 max-w-md mx-auto shadow-xs"
          >
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}
      </div>

      {/* Inquiry Preview & Room Selection Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div className="bg-[#FDF9F5] rounded-2xl border border-[#E5D6C7] max-w-lg w-full p-6 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              aria-label="Close inquiry preview"
              className="absolute right-4 top-4 p-1.5 rounded-full text-[#644A4D] hover:text-[#2B1618] hover:bg-[#F1E5D8] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4 pr-8">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#560B14] text-[#E5BD76] mb-2">
                Direct Desk Inquiry
              </span>
              <h3 id="modal-title" className="font-serif-display text-xl font-bold text-[#2B1618]">
                Complete Your WhatsApp Inquiry
              </h3>
              <p className="text-xs text-[#644A4D] mt-1">
                Sending to <span className="font-semibold text-[#2B1618]">{currentProperty.fullName}</span>{' '}
                (<span className="font-semibold text-[#560B14]">{currentProperty.phoneDisplay}</span>)
              </p>
            </div>

            {/* Room / Cottage & Guest Name selectors inside modal */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              <div>
                <label className="flex items-center gap-1 text-[11px] font-bold text-[#644A4D] mb-1">
                  <BedDouble className="w-3.5 h-3.5 text-[#560B14]" />
                  Room / Cottage
                </label>
                <select
                  value={selectedRoomName}
                  onChange={(e) => setSelectedRoomName(e.target.value)}
                  className="w-full rounded-xl border border-[#E5D6C7] bg-white px-3 py-2 text-xs font-semibold text-[#2B1618]"
                >
                  {availableRooms.map((r) => (
                    <option key={r.id} value={r.name}>
                      {r.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#644A4D] mb-1">
                  Your Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full rounded-xl border border-[#E5D6C7] bg-white px-3 py-2 text-xs font-semibold text-[#2B1618]"
                />
              </div>
            </div>

            <pre className="bg-white border border-[#E5D6C7] rounded-xl p-4 text-xs text-[#2B1618] whitespace-pre-wrap font-sans leading-relaxed mb-5">
              {inquiryMessage}
            </pre>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-sm font-bold transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                Open WhatsApp
              </a>

              <button
                type="button"
                onClick={handleCopyText}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-[#E5D6C7] bg-white hover:bg-[#F1E5D8] text-sm font-semibold text-[#2B1618] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-700" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#644A4D]" />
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
