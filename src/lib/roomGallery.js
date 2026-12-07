export function getDefaultRoomGallery(room) {
  if (Array.isArray(room?.gallery) && room.gallery.length > 0) {
    return room.gallery;
  }

  if (room?.propertyId === 'tarapith') {
    const candidates = [
      { src: room.image, label: `${room.name} View` },
      { src: '/images/tarapith-deluxe.jpg', label: 'AC Room Interior' },
      { src: '/images/tarapith-executive.jpg', label: 'Suite & Seating' },
      { src: '/images/tarapith-family.jpg', label: 'Family Layout' },
      { src: '/images/tarapith-washroom.jpg', label: 'Attached Washroom' },
      { src: '/images/tarapith-hotel.jpg?v=3', label: 'Hotel Exterior & Lift' },
    ];
    const seen = new Set();
    return candidates
      .filter((candidate) => {
        if (seen.has(candidate.src)) return false;
        seen.add(candidate.src);
        return true;
      })
      .slice(0, 4);
  }

  const candidates = [
    { src: room.image, label: `${room.name} View` },
    { src: '/images/purulia-cottage.jpg', label: 'Cottage Exterior' },
    { src: '/images/purulia-camp-2.jpg?v=3', label: 'Hilltop Lawn & Veranda' },
    { src: '/images/purulia-washroom.jpg', label: 'Attached Washroom' },
    { src: '/images/purulia-dining-bonfire.jpg', label: 'Dining & Bonfire' },
  ];
  const seen = new Set();
  return candidates
    .filter((candidate) => {
      if (seen.has(candidate.src)) return false;
      seen.add(candidate.src);
      return true;
    })
    .slice(0, 4);
}

export function getRoomBaseDefaults(room, hasUploads = false) {
  if (hasUploads) {
    return Array.isArray(room?.gallery) && room.gallery.length > 0
      ? room.gallery
      : [{ src: room.image, label: `${room.name} View` }];
  }
  return getDefaultRoomGallery(room);
}

export function getRoomGallery(room, uploadedImages = [], hiddenImages = []) {
  const uploads = Array.isArray(uploadedImages) ? uploadedImages : [];
  const hidden = new Set(Array.isArray(hiddenImages) ? hiddenImages : []);
  const merged = [...uploads, ...getRoomBaseDefaults(room, uploads.length > 0)];

  const seen = new Set();
  const visible = merged
    .filter((image) => {
      if (!image || !image.src) return false;
      if (hidden.has(image.src) || seen.has(image.src)) return false;
      seen.add(image.src);
      return true;
    })
    .map((image) => ({
      ...image,
      source: image.id ? 'uploaded' : 'default',
    }));

  if (visible.length > 0) return visible;

  // Safety net so the website never renders an empty gallery.
  return [
    {
      src: room.image,
      label: `${room.name} View`,
      source: 'default',
      fallback: true,
    },
  ];
}

export function getGalleryParts(room, uploadedImages = [], hiddenImages = []) {
  const uploads = Array.isArray(uploadedImages) ? uploadedImages : [];
  const hiddenSet = new Set(Array.isArray(hiddenImages) ? hiddenImages : []);
  const baseDefaults = getRoomBaseDefaults(room, uploads.length > 0);
  const uploadedSrcs = new Set(uploads.map((image) => image.src));

  const visibleDefaults = baseDefaults.filter(
    (image) => !hiddenSet.has(image.src) && !uploadedSrcs.has(image.src)
  );
  const hiddenDefaults = getDefaultRoomGallery(room).filter((image) =>
    hiddenSet.has(image.src)
  );

  return {
    uploads,
    visibleDefaults,
    hiddenDefaults,
    total: uploads.length + visibleDefaults.length,
  };
}
