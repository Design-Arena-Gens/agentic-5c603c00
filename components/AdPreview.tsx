"use client";

export function AdPreview({ dataUrl, onDownloadPng, onDownloadJpg, onRegenerate }: {
  dataUrl: string | null;
  onDownloadPng: () => void;
  onDownloadJpg: () => void;
  onRegenerate: () => void;
}) {
  if (!dataUrl) return (
    <div className="aspect-square bg-neutral-100 rounded-xl grid place-items-center text-neutral-500">
      Preview will appear here
    </div>
  );
  return (
    <div className="grid gap-3">
      <div className="w-full bg-white rounded-xl overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={dataUrl} alt="Generated Ad" className="w-full h-auto object-contain" />
      </div>
      <div className="flex flex-wrap gap-2">
        <button onClick={onDownloadPng} className="px-4 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700">Download PNG</button>
        <button onClick={onDownloadJpg} className="px-4 py-2 rounded-lg border">Download JPG</button>
        <button onClick={onRegenerate} className="px-4 py-2 rounded-lg border">Regenerate</button>
      </div>
    </div>
  );
}
