"use client";

import Image from "next/image";
import { getSurface } from "@/data/surfaces";
import { useConfigurator } from "@/lib/configurator/store";
import {
  EDGE_LABELS,
  HOB_LABELS,
  LAYOUT_LABELS,
  SINK_LABELS,
  approxAreaSqm,
  formatMm,
  formatWaterfall,
} from "@/lib/configurator/helpers";

function Row({
  label,
  value,
  step,
  onEdit,
}: {
  label: string;
  value: string;
  step: number;
  onEdit: (step: number) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-3 py-2">
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-black/40">
          {label}
        </p>
        <p className="truncate text-sm font-semibold">{value}</p>
      </div>
      <button
        onClick={() => onEdit(step)}
        className="shrink-0 px-1 py-1 text-[11px] font-bold uppercase tracking-wide underline underline-offset-4 hover:text-[#be1622] print:hidden"
      >
        Change
      </button>
    </div>
  );
}

export default function ProjectSummary({
  onEdit,
}: {
  onEdit: (step: number) => void;
}) {
  const { config } = useConfigurator();
  const surface = getSurface(config.surfaceId);
  const area = approxAreaSqm(config);

  const dimText = (() => {
    const d = config.dimensions;
    switch (config.layout) {
      case "straight":
        return `${formatMm(d.runA)} × ${formatMm(d.depth)}`;
      case "l-shaped":
        return `A ${formatMm(d.runA)} · B ${formatMm(d.runB)}`;
      case "u-shaped":
        return `A ${formatMm(d.runA)} · B ${formatMm(d.runB)} · C ${formatMm(d.runC)}`;
      case "island":
        return `Island ${formatMm(d.islandLength)} × ${formatMm(d.islandWidth)}`;
      case "worktops-island":
        return `Run ${formatMm(d.runA)} + island`;
      default:
        return "—";
    }
  })();

  return (
    <div className="border border-black/20 bg-white">
      <div className="border-b border-[#eaeaea] bg-black px-4 py-3 text-white">
        <p className="text-xs font-bold uppercase tracking-[0.14em]">
          Your specification
        </p>
        <p className="mt-0.5 text-[11px] text-white/60">
          Rough for now — exact once we template.
        </p>
      </div>

      <div className="px-4 py-2">
        {surface ? (
          <div className="flex items-center gap-3 border-b border-[#eaeaea] py-3">
            <div className="relative h-14 w-14 shrink-0 overflow-hidden bg-[#f6f6f6]">
              <Image
                src={surface.image}
                alt={surface.name}
                fill
                sizes="56px"
                className="object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold">
                {surface.brand} {surface.name}
              </p>
              <p className="truncate text-xs text-black/55">
                {surface.material} · {surface.finish}
                {config.thickness ? ` · ${config.thickness}mm` : ""}
              </p>
            </div>
          </div>
        ) : (
          <p className="border-b border-[#eaeaea] py-3 text-sm text-black/40">
            No stone picked yet.
          </p>
        )}

        <div className="divide-y divide-[#f0f0f0]">
          <Row label="Layout" value={config.layout ? LAYOUT_LABELS[config.layout] : "—"} step={2} onEdit={onEdit} />
          <Row label="Sizes" value={dimText} step={3} onEdit={onEdit} />
          <Row label="Edge" value={config.edgeProfile ? EDGE_LABELS[config.edgeProfile] : "—"} step={4} onEdit={onEdit} />
          <Row
            label="Upstands"
            value={config.upstands.enabled ? `${config.upstands.height}mm` : "None"}
            step={4}
            onEdit={onEdit}
          />
          <Row
            label="Splashback"
            value={
              config.splashback === "none"
                ? "None"
                : config.splashback === "splashback"
                  ? "Splashback"
                  : "Full height"
            }
            step={4}
            onEdit={onEdit}
          />
          <Row label="Island ends" value={formatWaterfall(config.waterfall)} step={4} onEdit={onEdit} />
          <Row label="Sink" value={SINK_LABELS[config.sink.type]} step={5} onEdit={onEdit} />
          <Row label="Hob" value={HOB_LABELS[config.hob.type]} step={5} onEdit={onEdit} />
        </div>

        {area != null && (
          <p className="mt-1 bg-[#f6f6f6] px-3 py-2 text-xs text-black/65">
            About <strong>{area} m²</strong> of stone — enough for us to price from.
          </p>
        )}

        <div className="my-3 border-l-2 border-[#be1622] bg-[#f6f6f6] px-3 py-2.5">
          <p className="text-[13px] font-bold">No online price — on purpose.</p>
          <p className="mt-0.5 text-xs leading-relaxed text-black/60">
            A person costs every job from this spec. That&apos;s how you get
            the right number first time.
          </p>
        </div>
      </div>
    </div>
  );
}
