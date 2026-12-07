import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatINR(amount) {
  const num = Number(amount);
  if (!Number.isFinite(num) || num <= 0) return 'Rate on WhatsApp';
  return `₹${num.toLocaleString('en-IN')}`;
}

export function getEffectivePriceForDate(
  roomId,
  basePrice,
  priceRules = [],
  targetDate = getTodayIso()
) {
  const matching = priceRules.filter(
    (r) =>
      r.room_id === roomId &&
      targetDate >= r.start_date &&
      targetDate <= r.end_date
  );

  if (matching.length > 0) {
    // Prefer the most recently added rule when ranges overlap
    const latest = matching[matching.length - 1];
    return {
      price: Number(latest.price),
      label: latest.label || 'Seasonal Rate',
      isCustomDateRate: true,
    };
  }

  return {
    price: Number(basePrice) || 0,
    label: 'Standard Nightly Rate',
    isCustomDateRate: false,
  };
}

export async function fetchLiveRoomData() {
  if (!supabase) {
    return {
      categoriesById: {},
      rulesByRoom: {},
      imagesByRoom: {},
      galleryImages: [],
    };
  }

  const [catRes, ruleRes, imgRes, galRes] = await Promise.all([
    supabase.from('room_categories').select('*'),
    supabase
      .from('room_price_rules')
      .select('*')
      .order('created_at', { ascending: true }),
    supabase
      .from('room_images')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true }),
    supabase
      .from('gallery_images')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true }),
  ]);

  const categoriesById = {};
  (catRes.data || []).forEach((row) => {
    categoriesById[row.room_id] = row;
  });

  const rulesByRoom = {};
  (ruleRes.data || []).forEach((row) => {
    if (!rulesByRoom[row.room_id]) rulesByRoom[row.room_id] = [];
    rulesByRoom[row.room_id].push(row);
  });

  const imagesByRoom = {};
  (imgRes.data || []).forEach((row) => {
    if (!imagesByRoom[row.room_id]) imagesByRoom[row.room_id] = [];
    imagesByRoom[row.room_id].push({
      id: row.id,
      src: row.image_url,
      label: row.label || 'Room Photo',
    });
  });

  const galleryImages = (galRes.data || []).map((row) => ({
    id: row.id,
    src: row.image_url,
    title: row.title || 'Property Photo',
    location: row.property_id === 'purulia' ? 'Purulia' : 'Tarapith',
    propertyId: row.property_id,
    categoryLabel: row.category_label || 'Property Tour',
    isPortrait: row.image_url?.includes('tarapith-hotel.jpg'),
    roomName:
      row.property_id === 'purulia'
        ? 'Decorated Nature Cottage'
        : 'Deluxe Room',
  }));

  return { categoriesById, rulesByRoom, imagesByRoom, galleryImages };
}
