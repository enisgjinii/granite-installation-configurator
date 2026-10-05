"use client";

import type { HobType, SinkType } from "@/types/configurator";
import { useConfigurator } from "@/lib/configurator/store";
import { cn } from "@/lib/utils";

const SINKS: { id: SinkType; label: string; hint: string }[] = [
  { id: "none", label: "No sink cut-out", hint: "Keeping the existing sink" },
  { id: "undermount", label: "Undermount", hint: "Fixed underneath the stone" },
  { id: "inset", label: "Inset / top-mount", hint: "Dropped in from above" },
  { id: "belfast", label: "Belfast", hint: "The big ceramic farmhouse style" },
  { id: "other", label: "Not sure yet", hint: "We'll talk it through" },
];

const HOBS: { id: HobType; label: string; hint: string }[] = [
  { id: "none", label: "No hob cut-out", hint: "No cut needed" },
  { id: "standard", label: "Standard hob", hint: "Sits on top of the stone" },
  { id: "flush", label: "Flush-mounted", hint: "Set level with the surface" },
  { id: "other", label: "Not sure yet", hint: "We'll talk it through" },
];

export default function SinkHobStep() {
  const { config, setSinkType, setSinkBowls, setSinkOption, setHobType } =
    useConfigurator();
  const needsSinkDetail = config.sink.type !== "none";

  const tile = (active: boolean) =>
    cn(
      "border p-3.5 text-left transition",
      active
        ? "border-black bg-black text-white"
        : "border-black/20 bg-white hover:border-black"
    );

  const sub = (active: boolean) =>
    cn("block text-xs", active ? "text-white/70" : "text-black/55");

  return (
    <div className="space-y-7">
      <div>
        <p className="text-[15px] font-bold">Sink</p>
        <p className="mt-0.5 text-[13px] text-black/55">
          Cut-outs are milled on the CNC before polishing — tell us what&apos;s going in.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {SINKS.map((s) => {
            const active = config.sink.type === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setSinkType(s.id)}
                aria-pressed={active}
                className={tile(active)}
              >
                <span className="block text-sm font-bold">{s.label}</span>
                <span className={sub(active)}>{s.hint}</span>
              </button>
            );
          })}
        </div>

        {needsSinkDetail && (
          <div className="mt-3 border border-black/20 bg-[#f6f6f6] p-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[13px] font-bold">How many bowls?</span>
              {[1, 2].map((b) => (
                <button
                  key={b}
                  onClick={() => setSinkBowls(b as 1 | 2)}
                  aria-pressed={config.sink.bowls === b}
                  className={cn(
                    "border px-4 py-1.5 text-xs font-bold uppercase tracking-wide",
                    config.sink.bowls === b
                      ? "border-black bg-black text-white"
                      : "border-black/20 bg-white"
                  )}
                >
                  {b === 1 ? "1 bowl" : "2 bowls"}
                </button>
              ))}
            </div>
            <div className="mt-3 space-y-2">
              {(
                [
                  ["drainerGrooves", "Drainer grooves run into the stone"],
                  ["tapHole", "Needs a tap hole"],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="flex cursor-pointer items-center gap-2.5 text-sm">
                  <input
                    type="checkbox"
                    checked={config.sink[key]}
                    onChange={(e) => setSinkOption(key, e.target.checked)}
                    className="h-4 w-4 accent-[#be1622]"
                  />
                  {label}
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      <div>
        <p className="text-[15px] font-bold">Hob</p>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {HOBS.map((h) => {
            const active = config.hob.type === h.id;
            return (
              <button
                key={h.id}
                onClick={() => setHobType(h.id)}
                aria-pressed={active}
                className={tile(active)}
              >
                <span className="block text-sm font-bold">{h.label}</span>
                <span className={sub(active)}>{h.hint}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
