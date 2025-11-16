"use client";
import { AdStyle } from "@/lib/types";
import clsx from "clsx";

const styles: AdStyle[] = ["Modern", "Minimal", "Ecommerce", "Luxury"];

export function StyleSelector({ value, onChange }: { value: AdStyle; onChange: (s: AdStyle) => void }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
      {styles.map((s) => (
        <button
          key={s}
          type="button"
          onClick={() => onChange(s)}
          className={clsx(
            "px-4 py-3 rounded-xl border text-sm",
            value === s ? "border-brand-600 bg-brand-50 text-brand-900" : "hover:bg-neutral-50"
          )}
        >
          {s}
        </button>
      ))}
    </div>
  );
}
