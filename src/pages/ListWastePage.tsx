import React, { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import {
  CO2_FACTORS,
  DEFAULT_LISTINGS,
  TYPE_ICONS,
  TYPE_LABELS,
} from '../data/seedData';
import { MaterialListing, MaterialType, PageRoute } from '../types';

interface ListWastePageProps {
  onAddListing: (
    input: Omit<MaterialListing, 'id' | 'requested' | 'isNew'>
  ) => MaterialListing;
  onNavigate: (page: PageRoute) => void;
}

const DEFAULT_IMAGE_BY_TYPE: Record<MaterialType, string> = {
  plastic: DEFAULT_LISTINGS[0].image,
  paper: DEFAULT_LISTINGS[1].image,
  ewaste: DEFAULT_LISTINGS[2].image,
  textile: DEFAULT_LISTINGS[3].image,
  metal: DEFAULT_LISTINGS[4].image,
  organic: DEFAULT_LISTINGS[5].image,
};

const PICKUP_PRESETS = [
  'Today, 4:00 PM – 6:00 PM',
  'Tomorrow, 9:00 AM – 12:00 PM',
  'Tomorrow, 2:00 PM – 5:00 PM',
  'Weekend Morning',
];

export const ListWastePage: React.FC<ListWastePageProps> = ({
  onAddListing,
  onNavigate,
}) => {
  const [title, setTitle] = useState('');
  const [type, setType] = useState<MaterialType>('plastic');
  const [qty, setQty] = useState<string>('28');
  const [location, setLocation] = useState('');
  const [distance, setDistance] = useState<string>('2.2');
  const [pickupTime, setPickupTime] = useState(PICKUP_PRESETS[0]);
  const [notes, setNotes] = useState('');
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [submittedTitle, setSubmittedTitle] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const previewImage = customImage || DEFAULT_IMAGE_BY_TYPE[type];
  const parsedQty = Math.max(1, Number(qty) || 0);
  const parsedDist = Math.max(0.2, Number(distance) || 1);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !location.trim()) {
      setError('Please enter both a material title and pickup location.');
      return;
    }
    setError(null);

    const created = onAddListing({
      title: title.trim(),
      type,
      qty: parsedQty,
      distance: Number(parsedDist.toFixed(1)),
      location: location.trim(),
      pickupTime,
      notes:
        notes.trim() ||
        'Sorted, clean, and staged for easy local collection.',
      image: previewImage,
    });

    setSubmittedTitle(created.title);
    setTitle('');
    setLocation('');
    setNotes('');
    setCustomImage(null);
  };

  return (
    <div className="flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            List Sorted Waste
          </h1>
          <p className="text-body-lg text-on-surface-variant">
            Publish surplus materials so local recyclers and upcyclers can claim them.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('marketplace')}
          className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-surface-container-low border border-outline-variant text-on-surface text-label-md hover:bg-surface-container transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>View marketplace</span>
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_forward
          </span>
        </button>
      </div>

      {submittedTitle && (
        <div
          role="status"
          className="mb-gutter-lg rounded-lg bg-primary-container text-on-primary-container border border-outline-variant px-gutter-lg py-3 flex items-center justify-between gap-gutter-md"
        >
          <span className="text-body-md font-medium">
            "{submittedTitle}" is now live on the Material Marketplace (+40 Circular Points earned).
          </span>
          <button
            type="button"
            onClick={() => onNavigate('marketplace')}
            className="text-label-md underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            View listing →
          </button>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mb-gutter-lg rounded-lg bg-error-container text-on-error-container border border-outline-variant px-gutter-lg py-3 text-body-md font-medium"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-lg"
        >
          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="waste-title"
              className="text-label-md text-on-surface font-medium"
            >
              Material Title
            </label>
            <input
              id="waste-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Baled Clear PET Bottles"
              className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="text-label-md text-on-surface font-medium">
              Material Category
            </span>
            <div className="flex flex-wrap gap-gutter-sm">
              {(Object.keys(TYPE_LABELS) as MaterialType[]).map((cat) => {
                const active = type === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setType(cat)}
                    className={
                      active
                        ? 'px-4 py-2 rounded-full bg-primary text-on-primary text-label-md cursor-pointer whitespace-nowrap'
                        : 'px-4 py-2 rounded-full bg-surface-container-low border border-outline-variant text-on-surface text-label-md hover:bg-surface-container cursor-pointer whitespace-nowrap'
                    }
                  >
                    {TYPE_LABELS[cat]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="waste-qty"
                className="text-label-md text-on-surface font-medium"
              >
                Estimated Weight (kg)
              </label>
              <input
                id="waste-qty"
                type="number"
                min={1}
                max={2000}
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 font-mono text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="waste-distance"
                className="text-label-md text-on-surface font-medium"
              >
                Neighborhood Distance (km)
              </label>
              <input
                id="waste-distance"
                type="number"
                step="0.1"
                min={0.2}
                max={25}
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 font-mono text-body-md text-on-surface focus:border-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="waste-location"
                className="text-label-md text-on-surface font-medium"
              >
                Pickup Location
              </label>
              <input
                id="waste-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Westside Arts Annex"
                className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="waste-window"
                className="text-label-md text-on-surface font-medium"
              >
                Pickup Window
              </label>
              <select
                id="waste-window"
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:outline-none cursor-pointer"
              >
                {PICKUP_PRESETS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="waste-notes"
              className="text-label-md text-on-surface font-medium"
            >
              Sorting & Handling Notes
            </label>
            <textarea
              id="waste-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe cleanliness, packaging (crates, bundles, sacks), and dock access."
              className="w-full rounded-md border border-outline-variant bg-surface-container-lowest px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-2 border-t border-outline-variant">
            <label className="inline-flex items-center gap-2 text-label-md text-primary hover:underline cursor-pointer">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                upload_file
              </span>
              <span>{customImage ? 'Replace uploaded photo' : 'Upload custom photo (optional)'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="sr-only"
              />
            </label>

            <button
              type="submit"
              className="px-gutter-xl py-3 rounded-full bg-primary text-on-primary text-label-lg hover:bg-success transition-colors duration-state-change whitespace-nowrap cursor-pointer"
            >
              Publish to Marketplace
            </button>
          </div>
        </form>

        {/* Live Card Preview & Diversion Estimate */}
        <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <span className="text-label-md text-on-surface-variant font-medium">
                Live Marketplace Preview
              </span>
              <span className="font-mono text-label-sm text-primary tabular-nums">
                Est. +{Math.round(parsedQty * CO2_FACTORS[type])} kg CO₂e saved
              </span>
            </div>

            <article className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col">
              <div className="relative">
                <SafeImage
                  src={previewImage}
                  alt={title || 'Material preview'}
                  fallbackIcon={TYPE_ICONS[type]}
                  fallbackLabel={title || TYPE_LABELS[type]}
                  className="w-full h-44 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full bg-tertiary-container text-on-tertiary-container text-label-sm">
                    Just listed
                  </span>
                </div>
              </div>
              <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                <h2 className="font-headline text-title-lg text-on-surface">
                  {title.trim() || `Sorted ${TYPE_LABELS[type]} Batch`}
                </h2>
                <p className="text-label-md text-on-surface-variant flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    location_on
                  </span>
                  <span>
                    {location.trim() || 'Your Neighborhood Hub'} · {parsedDist.toFixed(1)} km
                  </span>
                </p>
                <p className="text-body-md text-on-surface-variant">
                  {notes.trim() ||
                    'Sorted, clean, and staged for easy local collection.'}
                </p>
              </div>
              <footer className="px-gutter-lg py-gutter-md bg-surface-container-low border-t border-outline-variant flex items-center justify-between gap-gutter-md">
                <div>
                  <span className="font-mono text-mono-md text-primary tabular-nums block">
                    {parsedQty} kg
                  </span>
                  <span className="text-label-sm text-on-surface-variant">
                    {pickupTime}
                  </span>
                </div>
                <span className="px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary text-label-lg opacity-90">
                  Request
                </span>
              </footer>
            </article>
          </div>
        </aside>
      </div>
    </div>
  );
};
