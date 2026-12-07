import { useRef, useState } from 'react';
import {
  Camera,
  Check,
  EyeOff,
  ImagePlus,
  Pencil,
  RotateCcw,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { getGalleryParts } from '../../lib/roomGallery';
import { ConfirmDialog, SectionCard, Spinner, cn } from './AdminUI';

const MAX_FILE_SIZE = 10 * 1024 * 1024;

export default function AdminPhotos({
  room,
  category,
  images = [],
  onRefresh,
  notify,
}) {
  const [label, setLabel] = useState('Room Photo');
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [coverBusyId, setCoverBusyId] = useState(null);
  const [confirmImage, setConfirmImage] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [hiddenBusy, setHiddenBusy] = useState(null);
  const [editingImage, setEditingImage] = useState(null);
  const [editLabel, setEditLabel] = useState('');
  const [savingLabel, setSavingLabel] = useState(false);
  const dragDepth = useRef(0);

  const hiddenImages = Array.isArray(category?.hidden_images)
    ? category.hidden_images
    : [];
  const { uploads, visibleDefaults, hiddenDefaults, total } = getGalleryParts(
    room,
    images,
    hiddenImages
  );
  const coverSrc = uploads[0]?.src || visibleDefaults[0]?.src || null;

  const updateTask = (key, patch) => {
    setTasks((previous) =>
      previous.map((task) => (task.key === key ? { ...task, ...patch } : task))
    );
  };

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length || uploading) return;

    const accepted = [];
    files.forEach((file) => {
      if (!file.type.startsWith('image/')) {
        notify('error', `“${file.name}” is not an image file.`);
        return;
      }
      if (file.size > MAX_FILE_SIZE) {
        notify('error', `“${file.name}” is larger than 10 MB.`);
        return;
      }
      accepted.push(file);
    });

    if (!accepted.length) return;

    const batch = accepted.map((file, index) => ({
      key: `${Date.now()}-${index}-${file.name}`,
      name: file.name,
      status: 'pending',
      error: '',
    }));

    setUploading(true);
    setTasks(batch);

    // room_images.room_id has a foreign key to room_categories.room_id, so make
    // sure the category row exists before the first photo is inserted. Existing
    // rows are left untouched (ignoreDuplicates), so this never overwrites prices.
    const { error: categoryError } = await supabase.from('room_categories').upsert(
      {
        room_id: room.id,
        property_id: room.propertyId,
        room_name: room.name,
        tier: room.tier,
        base_price: Number(category?.base_price) || 0,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'room_id', ignoreDuplicates: true }
    );

    if (categoryError) {
      setUploading(false);
      notify(
        'error',
        `Could not prepare this room for photos: ${categoryError.message}`
      );
      return;
    }

    let successCount = 0;
    let firstError = '';
    const startOrder = images.length;

    for (let index = 0; index < accepted.length; index += 1) {
      const file = accepted[index];
      const key = batch[index].key;
      updateTask(key, { status: 'uploading' });

      try {
        const extension = file.name.split('.').pop()?.toLowerCase() || 'jpg';
        const filePath = `${room.propertyId}/${room.id}/${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 7)}.${extension}`;

        const { error: uploadError } = await supabase.storage
          .from('room-images')
          .upload(filePath, file, { upsert: true, contentType: file.type });
        if (uploadError) throw uploadError;

        const {
          data: { publicUrl },
        } = supabase.storage.from('room-images').getPublicUrl(filePath);

        const { error: dbError } = await supabase.from('room_images').insert({
          room_id: room.id,
          property_id: room.propertyId,
          image_url: publicUrl,
          label: label.trim() || 'Room Photo',
          sort_order: startOrder + successCount,
        });
        if (dbError) {
          // Don't leave an orphaned file in Storage when the database row fails.
          await supabase.storage.from('room-images').remove([filePath]);
          if (dbError.code === '23503') {
            throw new Error(
              'This room is not set up for photos yet. Open “Price calendar”, save a base price once, then upload again.'
            );
          }
          throw dbError;
        }

        successCount += 1;
        updateTask(key, { status: 'done' });
      } catch (error) {
        firstError = firstError || error.message || 'Upload failed.';
        updateTask(key, {
          status: 'error',
          error: error.message || 'Upload failed.',
        });
      }
    }

    setUploading(false);

    if (successCount > 0) {
      notify(
        'success',
        `${successCount} photo${successCount === 1 ? '' : 's'} added to ${room.name}.`
      );
      await onRefresh();
    }
    if (firstError) {
      notify('error', `Some photos failed: ${firstError}`);
    }

    window.setTimeout(() => setTasks([]), 2600);
  };

  const handleMakeCover = async (image) => {
    if (uploads[0]?.id === image.id) return;
    setCoverBusyId(image.id);
    const ordered = [image, ...images.filter((row) => row.id !== image.id)];

    const results = await Promise.all(
      ordered.map((row, index) =>
        supabase.from('room_images').update({ sort_order: index }).eq('id', row.id)
      )
    );

    setCoverBusyId(null);

    const failed = results.find((result) => result.error);
    if (failed) {
      notify('error', `Could not update the cover: ${failed.error.message}`);
      return;
    }

    notify('success', `“${image.label}” is now the cover photo for ${room.name}.`);
    await onRefresh();
  };

  const handleDeleteImage = async () => {
    if (!confirmImage) return;
    setDeleting(true);

    const { error } = await supabase
      .from('room_images')
      .delete()
      .eq('id', confirmImage.id);

    if (error) {
      setDeleting(false);
      notify('error', `Could not delete the photo: ${error.message}`);
      return;
    }

    // Best-effort cleanup of the uploaded file in Storage.
    const marker = '/storage/v1/object/public/room-images/';
    const markerIndex = confirmImage.src.indexOf(marker);
    if (markerIndex >= 0) {
      const storagePath = decodeURIComponent(
        confirmImage.src.slice(markerIndex + marker.length)
      );
      await supabase.storage.from('room-images').remove([storagePath]);
    }

    setDeleting(false);
    setConfirmImage(null);
    notify('success', 'Photo removed from the website.');
    await onRefresh();
  };

  const persistHiddenImages = async (nextHidden) => {
    // Make sure the category row exists before saving the hidden list.
    const { error: categoryError } = await supabase.from('room_categories').upsert(
      {
        room_id: room.id,
        property_id: room.propertyId,
        room_name: room.name,
        tier: room.tier,
        base_price: Number(category?.base_price) || 0,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'room_id', ignoreDuplicates: true }
    );
    if (categoryError) throw categoryError;

    const { error } = await supabase
      .from('room_categories')
      .update({
        hidden_images: nextHidden,
        updated_at: new Date().toISOString(),
      })
      .eq('room_id', room.id);
    if (error) throw error;
  };

  const handleHideDefault = async (image) => {
    if (total - 1 < 1) {
      notify(
        'error',
        'Keep at least one photo live. Upload your new photo first, then remove this last default photo.'
      );
      return;
    }

    setHiddenBusy(image.src);
    try {
      await persistHiddenImages([...hiddenImages, image.src]);
      notify('success', `“${image.label}” removed from the website gallery.`);
      await onRefresh();
    } catch (error) {
      notify('error', `Could not update the gallery: ${error.message}`);
    } finally {
      setHiddenBusy(null);
    }
  };

  const handleRestoreDefault = async (image) => {
    setHiddenBusy(image.src);
    try {
      await persistHiddenImages(
        hiddenImages.filter((src) => src !== image.src)
      );
      notify('success', `“${image.label}” restored to the website gallery.`);
      await onRefresh();
    } catch (error) {
      notify('error', `Could not restore the photo: ${error.message}`);
    } finally {
      setHiddenBusy(null);
    }
  };

  const openLabelEditor = (image) => {
    setEditingImage(image);
    setEditLabel(image.label || 'Room Photo');
  };

  const handleSaveLabel = async (event) => {
    event.preventDefault();
    if (!editingImage) return;

    setSavingLabel(true);
    const { error } = await supabase
      .from('room_images')
      .update({ label: editLabel.trim() || 'Room Photo' })
      .eq('id', editingImage.id);
    setSavingLabel(false);

    if (error) {
      notify('error', `Could not rename the photo: ${error.message}`);
      return;
    }

    notify('success', 'Photo label updated.');
    setEditingImage(null);
    await onRefresh();
  };

  return (
    <div className="space-y-5">
      <SectionCard
        icon={ImagePlus}
        eyebrow="Upload"
        title="Add room photos"
        description={`Real photos help guests choose ${room.name} with confidence.`}
        accent="bg-emerald-50 text-emerald-700"
      >
        <div className="grid gap-4 lg:grid-cols-[1fr_1.05fr]">
          <div className="space-y-3">
            <div>
              <label
                htmlFor="photo-label"
                className="mb-1.5 block text-[11px] font-extrabold uppercase tracking-[0.12em] text-mocha"
              >
                Photo label
              </label>
              <input
                id="photo-label"
                type="text"
                value={label}
                onChange={(event) => setLabel(event.target.value)}
                placeholder="e.g. Double bed, Washroom, Balcony"
                className="w-full rounded-xl border border-border-warm bg-cream/30 px-3.5 py-2.5 text-sm font-semibold text-espresso outline-none transition placeholder:font-normal placeholder:text-mocha/50 focus:border-crimson focus:bg-white focus:ring-2 focus:ring-crimson/15"
              />
              <p className="mt-1.5 text-[11px] leading-snug text-mocha/80">
                This label is saved with every photo in this upload.
              </p>
            </div>

            <label
              htmlFor="photo-upload"
              onDragEnter={(event) => {
                event.preventDefault();
                dragDepth.current += 1;
                setDragging(true);
              }}
              onDragOver={(event) => event.preventDefault()}
              onDragLeave={(event) => {
                event.preventDefault();
                dragDepth.current = Math.max(0, dragDepth.current - 1);
                if (dragDepth.current === 0) setDragging(false);
              }}
              onDrop={(event) => {
                event.preventDefault();
                dragDepth.current = 0;
                setDragging(false);
                handleFiles(event.dataTransfer.files);
              }}
              className={cn(
                'flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-7 text-center transition',
                dragging
                  ? 'border-crimson bg-[#FFF3F3]'
                  : 'border-border-warm bg-cream/30 hover:border-crimson/50 hover:bg-cream/60',
                uploading && 'pointer-events-none opacity-70'
              )}
            >
              <span
                className={cn(
                  'flex h-12 w-12 items-center justify-center rounded-2xl transition',
                  dragging
                    ? 'bg-crimson text-white'
                    : 'bg-white text-crimson ring-1 ring-border-warm'
                )}
              >
                {uploading ? (
                  <Spinner className="h-5 w-5" />
                ) : (
                  <Upload className="h-5 w-5" />
                )}
              </span>
              <span className="mt-2.5 text-sm font-bold text-espresso">
                {uploading ? 'Uploading photos…' : 'Drag photos here, or click to browse'}
              </span>
              <span className="mt-1 text-[11px] leading-relaxed text-mocha">
                JPG, PNG or WEBP · up to 10 MB per photo · multiple allowed
              </span>
              <input
                id="photo-upload"
                type="file"
                accept="image/*"
                multiple
                disabled={uploading}
                onChange={(event) => {
                  handleFiles(event.target.files);
                  event.target.value = '';
                }}
                className="sr-only"
              />
            </label>
          </div>

          <div className="rounded-2xl border border-border-warm/70 bg-cream/40 p-4">
            <p className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-mocha">
              <Camera className="h-3 w-3" /> Photo guidelines
            </p>
            <ul className="mt-2 space-y-1.5 text-[11px] leading-relaxed text-mocha">
              <li className="flex gap-1.5">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                Show the bed, washroom, balcony and daylight views.
              </li>
              <li className="flex gap-1.5">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                The first uploaded photo becomes the cover on room cards.
              </li>
              <li className="flex gap-1.5">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                Uploaded photos appear before the website’s default photos.
              </li>
            </ul>

            {tasks.length > 0 && (
              <div className="mt-4 space-y-1.5 border-t border-border-warm/60 pt-3">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-mocha">
                  This upload
                </p>
                {tasks.map((task) => (
                  <div
                    key={task.key}
                    className="flex items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 text-[11px] font-semibold text-espresso ring-1 ring-border-warm/60"
                  >
                    <span className="truncate">{task.name}</span>
                    {task.status === 'done' && (
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    )}
                    {task.status === 'error' && (
                      <X className="h-3.5 w-3.5 shrink-0 text-red-600" />
                    )}
                    {(task.status === 'pending' || task.status === 'uploading') && (
                      <Spinner className="h-3.5 w-3.5 shrink-0 text-crimson" />
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </SectionCard>

      <SectionCard
        icon={Camera}
        eyebrow="Live on your website"
        title={`${total} photo${total === 1 ? '' : 's'} on ${room.name}`}
        description="This is the exact order guests see. Uploaded photos come first; built-in default photos follow."
      >
        <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-700 ring-1 ring-emerald-600/15">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {uploads.length} uploaded
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-2.5 py-1 text-mocha ring-1 ring-border-warm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B99B85]" />
            {visibleDefaults.length} default
          </span>
          {hiddenDefaults.length > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-amber-700 ring-1 ring-amber-600/15">
              <EyeOff className="h-3 w-3" />
              {hiddenDefaults.length} hidden
            </span>
          )}
          <span className="ml-auto text-[10px] font-semibold text-mocha/70">
            Cover = first photo
          </span>
        </div>

        {/* Uploaded photos */}
        <div className="mt-4">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-mocha">
              Your uploads
            </p>
            {uploads.length === 0 && (
              <p className="text-[10px] font-semibold text-mocha/70">
                None yet — the default photos below are live.
              </p>
            )}
          </div>

          {uploads.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {uploads.map((image) => (
                <figure
                  key={image.id}
                  className="group overflow-hidden rounded-2xl border border-border-warm/80 bg-white shadow-sm"
                >
                  <div className="relative h-40 w-full overflow-hidden bg-cream">
                    <img
                      src={image.src}
                      alt={image.label}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-white shadow">
                      Uploaded
                    </span>
                    {image.src === coverSrc && (
                      <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-crimson px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-white shadow">
                        <Star className="h-3 w-3 fill-[#FDE68A] text-[#FDE68A]" />
                        Cover
                      </span>
                    )}
                  </div>
                  <figcaption className="flex items-center justify-between gap-2 px-3 py-2.5">
                    <span className="min-w-0 truncate text-[11px] font-bold text-espresso">
                      {image.label}
                    </span>
                    <div className="flex shrink-0 items-center gap-0.5">
                      {image.src !== coverSrc && (
                        <button
                          type="button"
                          onClick={() => handleMakeCover(image)}
                          disabled={coverBusyId === image.id}
                          title="Make cover photo"
                          className="rounded-lg p-1.5 text-mocha transition hover:bg-cream hover:text-crimson disabled:opacity-50 cursor-pointer"
                        >
                          {coverBusyId === image.id ? (
                            <Spinner className="h-3.5 w-3.5" />
                          ) : (
                            <Star className="h-3.5 w-3.5" />
                          )}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => openLabelEditor(image)}
                        title="Edit photo label"
                        className="rounded-lg p-1.5 text-mocha transition hover:bg-cream hover:text-espresso cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmImage(image)}
                        title="Delete photo"
                        className="rounded-lg p-1.5 text-red-600 transition hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>

        {/* Default website photos */}
        <div className="mt-5 border-t border-border-warm/60 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-mocha">
              Default website photos
            </p>
            <p className="text-[10px] font-semibold text-mocha/70">
              Built into the site · remove the ones you don’t want
            </p>
          </div>

          {visibleDefaults.length === 0 ? (
            <p className="mt-2 rounded-xl border border-dashed border-border-warm bg-cream/40 px-3 py-2 text-[11px] font-semibold text-mocha">
              No default photos are visible. Upload your own photos above, or
              restore one from the hidden list below.
            </p>
          ) : (
            <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {visibleDefaults.map((image) => (
                <figure
                  key={image.src}
                  className="group overflow-hidden rounded-2xl border border-border-warm/70 bg-white shadow-sm"
                >
                  <div className="relative h-32 w-full overflow-hidden bg-cream">
                    <img
                      src={image.src}
                      alt={image.label}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute right-2 top-2 rounded-full bg-[#5C4B45]/80 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-white shadow">
                      Default
                    </span>
                    {image.src === coverSrc && (
                      <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-crimson px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-white shadow">
                        <Star className="h-3 w-3 fill-[#FDE68A] text-[#FDE68A]" />
                        Cover
                      </span>
                    )}
                  </div>
                  <figcaption className="flex items-center justify-between gap-2 px-3 py-2.5">
                    <span className="min-w-0 truncate text-[11px] font-bold text-espresso">
                      {image.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleHideDefault(image)}
                      disabled={hiddenBusy === image.src}
                      title="Remove from website gallery"
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg px-1.5 py-1 text-[10px] font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-50 cursor-pointer"
                    >
                      {hiddenBusy === image.src ? (
                        <Spinner className="h-3 w-3" />
                      ) : (
                        <EyeOff className="h-3.5 w-3.5" />
                      )}
                      Remove
                    </button>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>

        {/* Hidden defaults */}
        {hiddenDefaults.length > 0 && (
          <div className="mt-5 rounded-2xl border border-dashed border-border-warm bg-cream/40 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-mocha">
                Hidden default photos ({hiddenDefaults.length})
              </p>
              <p className="text-[10px] font-semibold text-mocha/70">
                Not shown on the website
              </p>
            </div>
            <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {hiddenDefaults.map((image) => (
                <div
                  key={image.src}
                  className="flex items-center gap-2 rounded-xl bg-white p-2 ring-1 ring-border-warm/60"
                >
                  <img
                    src={image.src}
                    alt={image.label}
                    className="h-11 w-11 shrink-0 rounded-lg object-cover opacity-60"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[10px] font-bold text-espresso">
                      {image.label}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleRestoreDefault(image)}
                      disabled={hiddenBusy === image.src}
                      className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 transition hover:text-emerald-800 disabled:opacity-50 cursor-pointer"
                    >
                      {hiddenBusy === image.src ? (
                        <Spinner className="h-3 w-3" />
                      ) : (
                        <RotateCcw className="h-3 w-3" />
                      )}
                      Restore
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <p className="mt-4 text-[10px] leading-relaxed text-mocha/75">
          Default photos are part of the website design. Removing one only hides it
          from your gallery — you can restore it at any time. At least one photo must
          stay live.
        </p>
      </SectionCard>

      <ConfirmDialog
        open={Boolean(confirmImage)}
        title="Delete this photo?"
        description={`“${confirmImage?.label || 'This photo'}” will be removed from the website and storage. This cannot be undone.`}
        confirmLabel="Delete photo"
        busy={deleting}
        onCancel={() => setConfirmImage(null)}
        onConfirm={handleDeleteImage}
      />

      {editingImage && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-photo-title"
        >
          <form
            onSubmit={handleSaveLabel}
            className="w-full max-w-sm rounded-3xl border border-border-warm bg-white p-5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-crimson">
                  Photo label
                </p>
                <h3
                  id="edit-photo-title"
                  className="mt-0.5 font-serif-display text-lg font-bold text-espresso"
                >
                  Rename this photo
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingImage(null)}
                aria-label="Close rename dialog"
                className="rounded-lg p-1 text-mocha transition hover:bg-cream hover:text-espresso cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 flex items-center gap-2.5">
              <img
                src={editingImage.src}
                alt=""
                className="h-16 w-16 shrink-0 rounded-xl object-cover ring-1 ring-border-warm"
              />
              <div className="min-w-0 flex-1">
                <input
                  autoFocus
                  type="text"
                  value={editLabel}
                  onChange={(event) => setEditLabel(event.target.value)}
                  placeholder="e.g. Double bed, Balcony view"
                  className="w-full rounded-xl border border-border-warm bg-cream/30 px-3 py-2.5 text-sm font-semibold text-espresso outline-none transition placeholder:font-normal placeholder:text-mocha/50 focus:border-crimson focus:bg-white focus:ring-2 focus:ring-crimson/15"
                />
                <p className="mt-1 text-[10px] leading-snug text-mocha/75">
                  Shown under the photo in the room gallery.
                </p>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                type="submit"
                disabled={savingLabel}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#7A121D] to-[#B45309] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
              >
                {savingLabel ? (
                  <Spinner className="h-3.5 w-3.5" />
                ) : (
                  <Check className="h-3.5 w-3.5" />
                )}
                {savingLabel ? 'Saving…' : 'Save label'}
              </button>
              <button
                type="button"
                onClick={() => setEditingImage(null)}
                className="rounded-xl border border-border-warm bg-white px-4 py-2.5 text-xs font-bold text-espresso transition hover:bg-cream cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
