import { useState, useEffect } from 'react';
import { RefreshCw, Trash2 } from 'lucide-react';

/**
 * ImagePreview — Renders the selected image inside a restrained clinical
 * viewport frame, preserving aspect ratio without stretching or distortion.
 */
export default function ImagePreview({
  file,
  previewUrl,
  modalityLabel,
  onReplace,
  onRemove,
  onDimensionsLoad,
}) {
  const [dimensions, setDimensions] = useState(null);

  useEffect(() => {
    setDimensions(null);
  }, [previewUrl]);

  if (!file || !previewUrl) return null;

  function handleImageLoad(e) {
    const dims = {
      width: e.currentTarget.naturalWidth,
      height: e.currentTarget.naturalHeight,
    };
    setDimensions(dims);
    if (onDimensionsLoad) {
      onDimensionsLoad(dims);
    }
  }

  return (
    <div className="rounded-lg border border-neutral-200 bg-surface overflow-hidden">
      {/* Viewport Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-neutral-200 bg-neutral-100/70">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-600" aria-hidden="true" />
          <span className="font-mono text-2xs font-medium uppercase tracking-widest text-neutral-700">
            {modalityLabel} · Input Preview
          </span>
          {dimensions && (
            <span className="font-mono text-2xs text-neutral-700">
              ({dimensions.width} × {dimensions.height})
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onReplace}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border border-neutral-300 bg-surface text-neutral-700 hover:border-teal-600 dark:hover:border-teal-400 hover:text-accent transition-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 coarse:min-h-11 coarse:min-w-11"
          >
            <RefreshCw size={12} aria-hidden="true" />
            Replace
          </button>
          <button
            type="button"
            onClick={onRemove}
            className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium border border-neutral-300 bg-surface text-neutral-700 hover:border-red-400 dark:hover:border-red-700 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-950/40 transition-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 coarse:min-h-11 coarse:min-w-11"
          >
            <Trash2 size={12} aria-hidden="true" />
            Remove
          </button>
        </div>
      </div>

      {/* Image Container — preserves aspect ratio, neutral dark viewport in both themes */}
      <div className="relative flex items-center justify-center p-4 sm:p-6 bg-[#0d1117] min-h-[240px] max-h-[420px]">
        <img
          src={previewUrl}
          alt={`Selected ${modalityLabel.toLowerCase()} preview: ${file.name}`}
          onLoad={handleImageLoad}
          className="max-w-full max-h-[360px] w-auto h-auto object-contain rounded-sm border border-[#2a313c] shadow-xs"
        />
      </div>
    </div>
  );
}
