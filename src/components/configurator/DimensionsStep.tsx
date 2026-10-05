"use client";

import { useConfigurator } from "@/lib/configurator/store";

function Field({
  label,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  placeholder: string;
  value: number | null;
  onChange: (v: number | null) => void;
}) {
  return (
    <label className="block border border-black/20 bg-white p-3 focus-within:border-black">
      <span className="block text-xs font-bold uppercase tracking-[0.1em] text-black/50">
        {label}
      </span>
      <span className="mt-1 flex items-baseline gap-1">
        <input
          type="number"
          inputMode="numeric"
          min={0}
          placeholder={placeholder}
          value={value ?? ""}
          onChange={(e) => {
            const v = e.target.value === "" ? null : Number(e.target.value);
            onChange(Number.isFinite(v as number) ? (v as number) : null);
          }}
          className="w-full bg-transparent text-lg font-bold outline-none placeholder:font-medium placeholder:text-black/25"
        />
        <span className="shrink-0 text-xs font-bold text-black/40">mm</span>
      </span>
    </label>
  );
}

export default function DimensionsStep() {
  const { config, setDimension } = useConfigurator();
  const d = config.dimensions;
  const layout = config.layout;

  if (!layout) {
    return (
      <p className="border border-dashed border-black/25 bg-white p-6 text-center text-sm text-black/60">
        Pick a layout on the previous step first.
      </p>
    );
  }

  return (
    <div>
      <p className="text-[13px] leading-relaxed text-black/55">
        Tape-measure numbers are plenty. If you&apos;ve got proper drawings,
        skip the guesswork and upload them at the end instead.
      </p>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {(layout === "straight" || layout === "l-shaped" || layout === "u-shaped" || layout === "worktops-island") && (
          <Field label="Run A — length" placeholder="e.g. 3000" value={d.runA} onChange={(v) => setDimension("runA", v)} />
        )}
        {(layout === "l-shaped" || layout === "u-shaped") && (
          <Field label="Run B — length" placeholder="e.g. 2400" value={d.runB} onChange={(v) => setDimension("runB", v)} />
        )}
        {layout === "u-shaped" && (
          <Field label="Run C — length" placeholder="e.g. 1800" value={d.runC} onChange={(v) => setDimension("runC", v)} />
        )}
        {layout !== "island" && (
          <Field label="Depth, front to wall" placeholder="e.g. 650" value={d.depth} onChange={(v) => setDimension("depth", v)} />
        )}
        {(layout === "island" || layout === "worktops-island") && (
          <>
            <Field label="Island length" placeholder="e.g. 2000" value={d.islandLength} onChange={(v) => setDimension("islandLength", v)} />
            <Field label="Island width" placeholder="e.g. 1000" value={d.islandWidth} onChange={(v) => setDimension("islandWidth", v)} />
          </>
        )}
      </div>
      <p className="mt-4 border-l-2 border-[#be1622] bg-[#f6f6f6] px-3 py-2 text-[13px] leading-relaxed text-black/65">
        Rule of thumb: most runs are 600–650mm deep. Whatever you enter, we
        re-measure everything on site before cutting.
      </p>
    </div>
  );
}
