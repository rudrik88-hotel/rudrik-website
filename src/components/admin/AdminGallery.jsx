import { useState } from 'react';
import { Camera, Trash2, Upload } from 'lucide-react';
import { PROPERTIES } from '../../data/properties';
import { supabase } from '../../lib/supabase';

const SPACE_CATEGORIES = [
  'Exterior & Reception',
  'Rooms & Suites',
  'Washrooms',
  'Dining & Surroundings',
  'Hilltop Views',
];

export default function AdminGallery({
  propertyId,
  galleryImages = [],
  notify,
  onRefresh,
}) {
  const [title, setTitle] = useState('');
  const [categoryLabel, setCategoryLabel] = useState(SPACE_CATEGORIES[0]);
  const [uploading, setUploading] = useState(false);

  const property = PROPERTIES[propertyId];
  const propertyGallery = galleryImages.filter(
    (img) => img.propertyId === propertyId
  );

  const handleUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length || !supabase) return;

    setUploading(true);
    try {
      for (const file of files) {
        const ext = file.name.split('.').pop() || 'jpg';
        const filePath = `gallery/${propertyId}/${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 7)}.${ext}`;

        const { error: upErr } = await supabase.storage
          .from('room-images')
          .upload(filePath, file, { upsert: true });
        if (upErr) throw upErr;

        const {
          data: { publicUrl },
        } = supabase.storage.from('room-images').getPublicUrl(filePath);

        const caption =
          title.trim() || `${property.location} — ${categoryLabel}`;
        const { error: dbErr } = await supabase.from('gallery_images').insert({
          property_id: propertyId,
          category_label: categoryLabel,
          title: caption,
          image_url: publicUrl,
          sort_order: propertyGallery.length,
        });
        if (dbErr) throw dbErr;
      }

      setTitle('');
      notify(
        'success',
        `Added ${files.length} photo(s) to ${property.location} Visual Tour.`
      );
      await onRefresh();
    } catch (err) {
      notify('error', err.message || 'Could not upload gallery photo.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleDelete = async (item) => {
    if (!supabase) return;
    const { error } = await supabase
      .from('gallery_images')
      .delete()
      .eq('id', item.id);
    if (error) {
      notify('error', error.message);
    } else {
      notify('success', 'Removed photo from Visual Tour.');
      await onRefresh();
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-3xl border border-border-warm/80 bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7A121D] to-[#B45309] text-white shadow-sm">
            <Camera className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-serif-display text-lg font-bold text-espresso">
              Upload to Website Visual Tour ({property.location})
            </h3>
            <p className="text-xs text-mocha">
              Photos uploaded here appear in the &ldquo;Visual Tour: Every Corner&rdquo; gallery slider.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-mocha">
              Space Category
            </label>
            <select
              value={categoryLabel}
              onChange={(e) => setCategoryLabel(e.target.value)}
              className="w-full rounded-xl border border-border-warm bg-[#FCF7F1] px-3 py-2.5 text-xs font-bold text-espresso focus:border-crimson focus:outline-none"
            >
              {SPACE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-mocha">
              Caption / Title (Optional)
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={`e.g. ${property.location} Evening View`}
              className="w-full rounded-xl border border-border-warm bg-[#FCF7F1] px-3 py-2.5 text-xs font-semibold text-espresso focus:border-crimson focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4">
          <label className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#15803D] to-[#16A34A] px-5 py-3 text-xs font-extrabold text-white shadow-md transition hover:opacity-95 cursor-pointer sm:w-auto">
            <Upload className="h-4 w-4" />
            <span>
              {uploading
                ? 'Uploading to Visual Tour...'
                : `Upload Photos for ${property.location} Tour`}
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              disabled={uploading}
              onChange={handleUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      <div className="rounded-3xl border border-border-warm/80 bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-3 flex items-center justify-between">
          <h4 className="font-serif-display text-base font-bold text-espresso">
            Uploaded {property.location} Tour Photos ({propertyGallery.length})
          </h4>
        </div>

        {propertyGallery.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border-warm bg-[#FCF7F1] p-6 text-center text-xs text-mocha">
            No custom gallery photos uploaded for {property.location} yet. Upload above to add them to the live website tour!
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {propertyGallery.map((item) => (
              <div
                key={item.id}
                className="overflow-hidden rounded-2xl border border-border-warm bg-[#FCF7F1]"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-32 w-full object-cover"
                />
                <div className="flex items-center justify-between gap-1.5 p-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-bold text-espresso">
                      {item.title}
                    </p>
                    <p className="truncate text-[9px] font-semibold text-mocha">
                      {item.categoryLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(item)}
                    aria-label="Delete gallery photo"
                    className="shrink-0 rounded-lg p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
