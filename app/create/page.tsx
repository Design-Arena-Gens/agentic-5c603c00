"use client";
import { useCallback, useMemo, useState } from 'react';
import { SizeSelector } from '@/components/SizeSelector';
import { StyleSelector } from '@/components/StyleSelector';
import { Uploader } from '@/components/Uploader';
import { AdPreview } from '@/components/AdPreview';
import type { AdSize, AdStyle } from '@/lib/types';
import { generateAdComposite } from '@/lib/generator';

export default function CreatePage() {
  const [prompt, setPrompt] = useState('Eye?catching summer sale banner with clean layout and bold type');
  const [size, setSize] = useState<AdSize>('1080x1080');
  const [style, setStyle] = useState<AdStyle>('Modern');
  const [productDataUrl, setProductDataUrl] = useState<string | null>(null);
  const [lastFileName, setLastFileName] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [seed, setSeed] = useState<number>(() => Math.floor(Math.random() * 1e9));

  const canGenerate = useMemo(() => Boolean(prompt.trim() && productDataUrl), [prompt, productDataUrl]);

  const onUpload = useCallback((dataUrl: string, file: File) => {
    setProductDataUrl(dataUrl);
    setLastFileName(file.name);
  }, []);

  async function handleGenerate(format: 'png' | 'jpg' = 'png') {
    if (!productDataUrl) return;
    setIsGenerating(true);
    try {
      // Client-side composition (default)
      const out = await generateAdComposite({
        prompt: prompt.trim(),
        productImageDataUrl: productDataUrl,
        size,
        style,
        format,
        seed,
      });
      setResultUrl(out.dataUrl);
    } finally {
      setIsGenerating(false);
    }
  }

  function triggerDownload(ext: 'png' | 'jpg') {
    if (!resultUrl) return;
    const a = document.createElement('a');
    a.href = resultUrl;
    const base = lastFileName?.replace(/\.[^.]+$/, '') || 'adgen-output';
    a.download = `${base}.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function regenerate() {
    setSeed((s) => (s * 9301 + 49297) % 233280);
    handleGenerate('png');
  }

  return (
    <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-8">
      <div className="card p-6 grid gap-5">
        <h2 className="text-lg font-semibold">Create Ad</h2>
        <label className="grid gap-2">
          <span className="text-sm text-neutral-600">Ad Prompt</span>
          <textarea
            className="w-full rounded-xl border p-3 min-h-[88px] focus:outline-none focus:ring-2 focus:ring-brand-500"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe the advertisement..."
          />
        </label>

        <div className="grid md:grid-cols-2 gap-5">
          <label className="grid gap-2">
            <span className="text-sm text-neutral-600">Size</span>
            <SizeSelector value={size} onChange={setSize} />
          </label>
          <label className="grid gap-2">
            <span className="text-sm text-neutral-600">Style</span>
            <StyleSelector value={style} onChange={setStyle} />
          </label>
        </div>

        <div>
          <span className="text-sm text-neutral-600">Product Image</span>
          <div className="mt-2"><Uploader onLoaded={onUpload} /></div>
          {productDataUrl && (
            <div className="mt-3 text-xs text-neutral-500">Loaded: {lastFileName}</div>
          )}
        </div>

        <div className="flex gap-3">
          <button
            disabled={!canGenerate || isGenerating}
            onClick={() => handleGenerate('png')}
            className="px-5 py-3 rounded-xl bg-brand-600 text-white disabled:opacity-50"
          >
            {isGenerating ? 'Generating?' : 'Generate Ad'}
          </button>
        </div>
      </div>

      <div className="grid gap-4">
        <AdPreview
          dataUrl={resultUrl}
          onDownloadPng={() => triggerDownload('png')}
          onDownloadJpg={async () => {
            // regenerate as JPG if needed
            if (productDataUrl) {
              const out = await generateAdComposite({
                prompt: prompt.trim(), productImageDataUrl: productDataUrl, size, style, format: 'jpg', seed
              });
              setResultUrl(out.dataUrl);
              triggerDownload('jpg');
            }
          }}
          onRegenerate={regenerate}
        />
      </div>
    </div>
  );
}
