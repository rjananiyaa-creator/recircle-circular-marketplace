import React, { useMemo, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import {
  HUB_ACOUSTIC_IMAGE,
  HUB_PLANTER_IMAGE,
  TYPE_ICONS,
  TYPE_LABELS,
} from '../data/seedData';
import { InnovationProject, MaterialType, PageRoute } from '../types';

interface InnovationPageProps {
  innovations: InnovationProject[];
  onToggleLike: (id: string) => void;
  onAddInnovation: (
    project: Omit<InnovationProject, 'id' | 'likes' | 'liked'>
  ) => InnovationProject;
  onNavigate: (page: PageRoute) => void;
}

export const InnovationPage: React.FC<InnovationPageProps> = ({
  innovations,
  onToggleLike,
  onAddInnovation,
  onNavigate,
}) => {
  const [filterType, setFilterType] = useState<'all' | MaterialType>('all');
  const [showModal, setShowModal] = useState(false);

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [feedstockType, setFeedstockType] = useState<MaterialType>('plastic');
  const [feedstockKg, setFeedstockKg] = useState('20');
  const [summary, setSummary] = useState('');
  const [stepsText, setStepsText] = useState(
    'Sort & clean local feedstock\nShred or prep raw fiber\nPress and cure final product'
  );

  const filtered = useMemo(() => {
    if (filterType === 'all') return innovations;
    return innovations.filter((p) => p.feedstockType === filterType);
  }, [innovations, filterType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;

    const image =
      feedstockType === 'textile' ? HUB_ACOUSTIC_IMAGE : HUB_PLANTER_IMAGE;

    onAddInnovation({
      title: title.trim(),
      author: author.trim() || 'Local Maker Collective',
      feedstockType,
      feedstockKg: Math.max(1, Number(feedstockKg) || 15),
      summary: summary.trim(),
      status: 'Open Blueprint',
      image,
      steps: stepsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 4),
    });

    setTitle('');
    setAuthor('');
    setSummary('');
    setShowModal(false);
  };

  return (
    <div className="flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Innovation Hub
          </h1>
          <p className="text-body-lg text-on-surface-variant">
            Open upcycling blueprints turning local waste streams into durable goods.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowModal(true)}
          className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary text-label-lg hover:bg-success transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add
          </span>
          <span>Submit blueprint</span>
        </button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-gutter-sm mb-gutter-xl">
        {(
          [
            { id: 'all', label: 'All Blueprints' },
            { id: 'plastic', label: 'Plastic' },
            { id: 'textile', label: 'Textile' },
            { id: 'organic', label: 'Organic' },
            { id: 'paper', label: 'Paper' },
            { id: 'metal', label: 'Metal' },
            { id: 'ewaste', label: 'E-waste' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilterType(tab.id)}
            className={
              filterType === tab.id
                ? 'px-4 py-2 rounded-full bg-primary text-on-primary text-label-md whitespace-nowrap cursor-pointer'
                : 'px-4 py-2 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface text-label-md hover:bg-surface-container whitespace-nowrap cursor-pointer'
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
          <span
            className="material-symbols-outlined text-headline-lg text-on-surface-variant"
            aria-hidden="true"
          >
            lightbulb
          </span>
          <p className="font-headline text-title-lg text-on-surface">
            No blueprints in this material category yet
          </p>
          <p className="text-body-md text-on-surface-variant">
            Publish your own upcycling recipe or switch back to All Blueprints.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {filtered.map((proj) => (
            <article
              key={proj.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full"
            >
              <div>
                <div className="relative">
                  <SafeImage
                    src={proj.image}
                    alt={proj.title}
                    fallbackIcon={TYPE_ICONS[proj.feedstockType]}
                    fallbackLabel={proj.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container text-label-sm">
                      {proj.status}
                    </span>
                  </div>
                </div>

                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <p className="text-label-sm text-on-surface-variant">
                    {TYPE_LABELS[proj.feedstockType]} · {proj.author}
                  </p>
                  <h2 className="font-headline text-title-lg text-on-surface">
                    {proj.title}
                  </h2>
                  <p className="text-body-md text-on-surface-variant">{proj.summary}</p>

                  <ol className="mt-2 pt-3 border-t border-outline-variant flex flex-col gap-1.5 text-body-md text-on-surface-variant">
                    {proj.steps.map((step, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-mono text-label-sm text-primary pt-0.5 tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <footer className="px-gutter-lg py-gutter-md bg-surface-container-low border-t border-outline-variant flex items-center justify-between gap-gutter-md">
                <button
                  type="button"
                  onClick={() => onToggleLike(proj.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-label-md transition-colors cursor-pointer ${
                    proj.liked
                      ? 'bg-primary-container border-outline-variant text-on-primary-container'
                      : 'bg-surface-container-lowest border-outline-variant text-on-surface hover:bg-surface-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    thumb_up
                  </span>
                  <span className="font-mono tabular-nums">{proj.likes}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('marketplace')}
                  className="px-gutter-md py-2 rounded-full bg-primary text-on-primary text-label-md hover:bg-success transition-colors whitespace-nowrap cursor-pointer"
                >
                  Source {proj.feedstockKg} kg →
                </button>
              </footer>
            </article>
          ))}
        </div>
      )}

      {/* Submit Blueprint Modal */}
      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="blueprint-modal-title"
          className="fixed inset-0 z-50 bg-on-surface/45 flex items-center justify-center p-gutter-md"
          onClick={() => setShowModal(false)}
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant rounded-xl max-w-lg w-full p-gutter-lg flex flex-col gap-gutter-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2
                id="blueprint-modal-title"
                className="font-headline text-headline-md text-on-surface"
              >
                Submit Upcycling Blueprint
              </h2>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setShowModal(false)}
                className="w-9 h-9 rounded-full border border-outline-variant flex items-center justify-center hover:bg-surface-container cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-1">
                <label htmlFor="bp-title" className="text-label-md text-on-surface">
                  Project Title
                </label>
                <input
                  id="bp-title"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Pressed Cardboard Studio Shelving"
                  className="rounded-md border border-outline-variant px-3 py-2 text-body-md focus:border-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-1">
                  <label htmlFor="bp-type" className="text-label-md text-on-surface">
                    Feedstock
                  </label>
                  <select
                    id="bp-type"
                    value={feedstockType}
                    onChange={(e) => setFeedstockType(e.target.value as MaterialType)}
                    className="rounded-md border border-outline-variant px-3 py-2 text-body-md focus:border-primary focus:outline-none"
                  >
                    {(Object.keys(TYPE_LABELS) as MaterialType[]).map((t) => (
                      <option key={t} value={t}>
                        {TYPE_LABELS[t]}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="bp-kg" className="text-label-md text-on-surface">
                    Batch Size (kg)
                  </label>
                  <input
                    id="bp-kg"
                    type="number"
                    min={1}
                    value={feedstockKg}
                    onChange={(e) => setFeedstockKg(e.target.value)}
                    className="rounded-md border border-outline-variant px-3 py-2 font-mono text-body-md focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="bp-author" className="text-label-md text-on-surface">
                  Creator / Studio Name
                </label>
                <input
                  id="bp-author"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g., Harbor Maker Co-op"
                  className="rounded-md border border-outline-variant px-3 py-2 text-body-md focus:border-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="bp-summary" className="text-label-md text-on-surface">
                  Summary
                </label>
                <textarea
                  id="bp-summary"
                  required
                  rows={2}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Describe the circular application and output product."
                  className="rounded-md border border-outline-variant px-3 py-2 text-body-md focus:border-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label htmlFor="bp-steps" className="text-label-md text-on-surface">
                  Process Steps (one per line)
                </label>
                <textarea
                  id="bp-steps"
                  rows={3}
                  value={stepsText}
                  onChange={(e) => setStepsText(e.target.value)}
                  className="rounded-md border border-outline-variant px-3 py-2 text-body-md focus:border-primary focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-gutter-sm pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-gutter-lg py-2 rounded-full border border-outline-variant text-label-md cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-gutter-lg py-2 rounded-full bg-primary text-on-primary text-label-md hover:bg-success cursor-pointer"
                >
                  Publish Blueprint (+25 pts)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
