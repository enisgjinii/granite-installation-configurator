"use client";

import type { EdgeProfile, SplashbackType, WaterfallSide } from "@/types/configurator";
import { hasIsland } from "@/lib/configurator/helpers";
import { useConfigurator } from "@/lib/configurator/store";
import { cn } from "@/lib/utils";

const EDGES: { id: EdgeProfile; label: string; hint: string }[] = [
  { id: "standard", label: "Standard polished", hint: "The clean default edge" },
  { id: "pencil", label: "Pencil edge", hint: "Slightly softened round" },
  { id: "bevel", label: "Bevelled", hint: "A crisp angled cut" },
  { id: "mitred", label: "Mitred", hint: "The thick, chunky look" },
];

const SPLASH: { id: SplashbackType; label: string }[] = [
  { id: "none", label: "None" },
  { id: "splashback", label: "Splashback" },
  { id: "full-height", label: "Full height" },
];

const WATERFALLS: { id: WaterfallSide; label: string }[] = [
  { id: "none", label: "Standard ends" },
  { id: "left", label: "Waterfall left" },
  { id: "right", label: "Waterfall right" },
  { id: "both", label: "Both ends" },
];

function OptionGrid<T extends string>({
  options,
  value,
  onPick,
  cols = "grid-cols-2",
}: {
  options: { id: T; label: string; hint?: string }[];
  value: T | null;
  onPick: (v: T) => void;
  cols?: string;
}) {
  return (
    <div className={`mt-3 grid ${cols} gap-3`}>
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => onPick(o.id)}
          aria-pressed={value === o.id}
          className={cn(
            "border p-3.5 text-left transition",
            value === o.id
              ? "border-black bg-black text-white"
              : "border-black/20 bg-white hover:border-black"
          )}
        >
          <span className="block text-sm font-bold">{o.label}</span>
          {o.hint && (
            <span className={cn("block text-xs", value === o.id ? "text-white/70" : "text-black/55")}>
              {o.hint}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

export default function DetailsStep() {
  const { config, setEdge, setUpstandsEnabled, setUpstandHeight, setUpstandMetres, setSplashback, setSplashbackMetres, setWaterfall, setNotes } =
    useConfigurator();
  const island = hasIsland(config.layout);

  return (
    <div className="space-y-7">
      <div>
        <p className="text-[15px] font-bold">Edge profile</p>
        <p className="mt-0.5 text-[13px] text-black/55">How the front edge of the stone is finished.</p>
        <OptionGrid options={EDGES} value={config.edgeProfile} onPick={setEdge} cols="grid-cols-2" />
      </div>

      <div className="border border-black/20 bg-white p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[15px] font-bold">Upstands</p>
            <p className="text-[13px] text-black/55">A short lip of stone where the worktop meets the wall.</p>
          </div>
          <button
            role="switch"
            aria-checked={config.upstands.enabled}
            aria-label="Add upstands"
            onClick={() => setUpstandsEnabled(!config.upstands.enabled)}
            className={cn(
              "relative h-7 w-12 shrink-0 transition",
              config.upstands.enabled ? "bg-[#be1622]" : "bg-black/20"
            )}
          >
            <span
              className={cn(
                "absolute top-1 h-5 w-5 bg-white transition-all",
                config.upstands.enabled ? "left-6" : "left-1"
              )}
            />
          </button>
        </div>
        {config.upstands.enabled && (
          <div className="mt-4 grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-black/50">Height</span>
              <select
                value={config.upstands.height}
                onChange={(e) => setUpstandHeight(Number(e.target.value))}
                className="mt-1 w-full border border-black/20 bg-[#f6f6f6] px-3 py-2.5 text-sm font-semibold"
              >
                <option value={70}>70mm</option>
                <option value={100}>100mm — the usual</option>
                <option value={150}>150mm</option>
                <option value={200}>200mm</option>
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-black/50">Rough length (m)</span>
              <input
                type="number"
                min={0}
                placeholder="e.g. 5"
                value={config.upstands.linearMetres ?? ""}
                onChange={(e) => setUpstandMetres(e.target.value === "" ? null : Number(e.target.value))}
                className="mt-1 w-full border border-black/20 bg-[#f6f6f6] px-3 py-2.5 text-sm font-semibold"
              />
            </label>
          </div>
        )}
      </div>

      <div>
        <p className="text-[15px] font-bold">Behind the hob and sink</p>
        <p className="mt-0.5 text-[13px] text-black/55">Splashback, or stone all the way up to the cupboards.</p>
        <OptionGrid options={SPLASH} value={config.splashback} onPick={setSplashback} cols="grid-cols-3" />
        {config.splashback !== "none" && (
          <label className="mt-3 block max-w-xs">
            <span className="text-xs font-bold uppercase tracking-[0.1em] text-black/50">Rough length (m)</span>
            <input
              type="number"
              min={0}
              placeholder="e.g. 2.4"
              value={config.splashbackMetres ?? ""}
              onChange={(e) => setSplashbackMetres(e.target.value === "" ? null : Number(e.target.value))}
              className="mt-1 w-full border border-black/20 bg-[#f6f6f6] px-3 py-2.5 text-sm font-semibold"
            />
          </label>
        )}
      </div>

      {island && (
        <div>
          <p className="text-[15px] font-bold">Island ends</p>
          <p className="mt-0.5 text-[13px] text-black/55">A waterfall takes the stone straight down to the floor.</p>
          <OptionGrid options={WATERFALLS} value={config.waterfall} onPick={setWaterfall} cols="grid-cols-2" />
        </div>
      )}

      <div>
        <label htmlFor="cfg-notes" className="text-[15px] font-bold">
          Anything the drawings won&apos;t show? <span className="font-medium text-black/40">(optional)</span>
        </label>
        <textarea
          id="cfg-notes"
          value={config.notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          placeholder="Window sill in the same stone, a curved corner, where you'd rather avoid a joint…"
          className="mt-2 w-full border border-black/20 bg-[#f6f6f6] px-3 py-2.5 text-sm outline-none placeholder:text-black/35 focus:border-black focus:bg-white"
        />
      </div>
    </div>
  );
}
