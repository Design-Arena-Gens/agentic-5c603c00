"use client";
import { AdSize } from "@/lib/types";
import clsx from "clsx";

export function SizeSelector({ value, onChange }: { value: AdSize; onChange: (s: AdSize) => void }) {
  const options: AdSize[] = ["1080x1080", "1080x1350"];
  return (
    <div className="grid grid-cols-2 gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className={clsx(
            "px-4 py-3 rounded-xl border text-sm",
            value === opt ? "border-brand-600 bg-brand-50 text-brand-900" : "hover:bg-neutral-50"
          )}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
