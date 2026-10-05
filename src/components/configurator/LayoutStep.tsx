"use client";

import type { LayoutType, ThicknessOption } from "@/types/configurator";
import { useConfigurator } from "@/lib/configurator/store";
import { cn } from "@/lib/utils";

const THICKNESSES: ThicknessOption[] = [20, 30];

const LAYOUTS: { id: LayoutType; label: string; hint: string; svg: React.ReactNode }[] = [
  {
    id: "straight",
    label: "Straight",
    hint: "One run, wall to wall or otherwise",
    svg: (
      <svg viewBox="0 0 100 60" className="h-12 w-full"><rect x="10" y="20" width="80" height="20" fill="currentColor" opacity="0.85" /></svg>
    ),
  },
  {
    id: "l-shaped",
    label: "L-shaped",
    hint: "Two runs meeting in a corner",
    svg: (
      <svg viewBox="0 0 100 60" className="h-12 w-full"><rect x="10" y="10" width="60" height="16" fill="currentColor" opacity="0.85" /><rect x="10" y="10" width="16" height="40" fill="currentColor" opacity="0.85" /></svg>
    ),
  },
  {
    id: "u-shaped",
    label: "U-shaped",
    hint: "Three runs, wraparound",
    svg: (
      <svg viewBox="0 0 100 60" className="h-12 w-full"><rect x="10" y="8" width="80" height="12" fill="currentColor" opacity="0.85" /><rect x="10" y="8" width="12" height="44" fill="currentColor" opacity="0.85" /><rect x="78" y="8" width="12" height="44" fill="currentColor" opacity="0.85" /></svg>
    ),
  },
  {
    id: "island",
    label: "Island",
    hint: "Freestanding island on its own",
    svg: (
      <svg viewBox="0 0 100 60" className="h-12 w-full"><rect x="20" y="15" width="60" height="30" fill="currentColor" opacity="0.85" /></svg>
    ),
  },
  {
    id: "worktops-island",
    label: "Worktops + island",
    hint: "Runs along the walls plus an island",
    svg: (
      <svg viewBox="0 0 100 60" className="h-12 w-full"><rect x="8" y="8" width="84" height="10" fill="currentColor" opacity="0.85" /><rect x="25" y="28" width="50" height="22" fill="currentColor" opacity="0.55" /></svg>
    ),
  },
];

export default function LayoutStep() {
  const { config, setThickness, setLayout } = useConfigurator();

  return (
    <div className="space-y-7">
      <div>
        <p className="text-[15px] font-bold">How thick?</p>
        <p className="mt-0.5 text-[13px] text-black/55">
          Most kitchens go 30mm. 20mm suits a sleeker, more modern look.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {THICKNESSES.map((t) => (
            <button
              key={t}
              onClick={() => setThickness(t)}
              aria-pressed={config.thickness === t}
              className={cn(
                "border p-4 text-left transition",
                config.thickness === t
                  ? "border-black bg-black text-white"
                  : "border-black/20 bg-white hover:border-black"
              )}
            >
              <span className="text-xl font-bold">{t}mm</span>
              <span className={cn("block text-[13px]", config.thickness === t ? "text-white/70" : "text-black/55")}>
                {t === 20 ? "Sleek and contemporary" : "The classic, solid look"}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-[15px] font-bold">What shape is the kitchen?</p>
        <p className="mt-0.5 text-[13px] text-black/55">
          Just the closest match — it decides which sizes we ask for next.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {LAYOUTS.map((l) => {
            const active = config.layout === l.id;
            return (
              <button
                key={l.id}
                onClick={() => setLayout(l.id)}
                aria-pressed={active}
                className={cn(
                  "border p-4 text-left transition",
                  active
                    ? "border-black bg-black text-white"
                    : "border-black/20 bg-white hover:border-black"
                )}
              >
                <span className="block">{l.svg}</span>
                <span className="mt-2 block text-[15px] font-bold">{l.label}</span>
                <span className={cn("block text-xs leading-snug", active ? "text-white/70" : "text-black/55")}>
                  {l.hint}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
