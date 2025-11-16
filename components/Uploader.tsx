"use client";
import { useRef } from 'react';

export function Uploader({ onLoaded }: { onLoaded: (dataUrl: string, file: File) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!/^image\/(png|jpe?g)$/i.test(file.type)) {
      alert('Please upload a PNG or JPG image.');
      e.target.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => onLoaded(String(reader.result), file);
    reader.readAsDataURL(file);
  }

  return (
    <div className="border-2 border-dashed rounded-2xl p-6 text-center bg-white">
      <input ref={inputRef} type="file" accept="image/png,image/jpeg" onChange={handleChange} className="hidden" />
      <button type="button" onClick={() => inputRef.current?.click()} className="px-4 py-2 rounded-xl bg-neutral-900 text-white">
        Upload Product Image
      </button>
      <p className="text-xs text-neutral-500 mt-2">PNG or JPG, recommended 1024px+</p>
    </div>
  );
}
