"use client";

import Image from "next/image";
import { Printer } from "lucide-react";
import SpecSheet from "./SpecSheet";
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
import { PRICE_INFLUENCES } from "@/lib/configurator/pricing";

export default function ReviewStep({ onEdit }: { onEdit: (s: number) => void }) {
  const { config } = useConfigurator();
  const surface = getSurface(config.surfaceId);
  const area = approxAreaSqm(config);
  const d = config.dimensions;

  const rows: { label: string; value: string; step: number }[] = [
    {
      label: "Stone",
      value: surface ? `${surface.brand} ${surface.name} — ${surface.material}, ${surface.finish}` : "—",
      step: 1,
    },
    { label: "Thickness", value: config.thickness ? `${config.thickness}mm` : "—", step: 2 },
    { label: "Layout", value: config.layout ? LAYOUT_LABELS[config.layout] : "—", step: 2 },
    {
      label: "Sizes",
      value:
        config.layout === "straight"
          ? `${formatMm(d.runA)} × ${formatMm(d.depth)}`
          : config.layout === "l-shaped"
            ? `Run A ${formatMm(d.runA)}, run B ${formatMm(d.runB)}, ${formatMm(d.depth)} deep`
            : config.layout === "u-shaped"
              ? `A ${formatMm(d.runA)}, B ${formatMm(d.runB)}, C ${formatMm(d.runC)}, ${formatMm(d.depth)} deep`
              : config.layout === "island"
                ? `Island ${formatMm(d.islandLength)} × ${formatMm(d.islandWidth)}`
                : `Run ${formatMm(d.runA)} × ${formatMm(d.depth)}, island ${formatMm(d.islandLength)} × ${formatMm(d.islandWidth)}`,
      step: 3,
    },
    { label: "Edge", value: config.edgeProfile ? EDGE_LABELS[config.edgeProfile] : "—", step: 4 },
    {
      label: "Upstands",
      value: config.upstands.enabled
        ? `${config.upstands.height}mm${config.upstands.linearMetres ? `, roughly ${config.upstands.linearMetres}m` : ""}`
        : "None",
      step: 4,
    },
    {
      label: "Splashback",
      value:
        config.splashback === "none"
          ? "None"
          : `${config.splashback === "splashback" ? "Splashback" : "Full-height cladding"}${config.splashbackMetres ? `, roughly ${config.splashbackMetres}m` : ""}`,
      step: 4,
    },
    { label: "Island ends", value: formatWaterfall(config.waterfall), step: 4 },
    {
      label: "Sink",
      value: `${SINK_LABELS[config.sink.type]}${config.sink.type !== "none" ? ` — ${config.sink.bowls} bowl${config.sink.drainerGrooves ? ", drainer grooves" : ""}${config.sink.tapHole ? ", tap hole" : ""}` : ""}`,
      step: 5,
    },
    { label: "Hob", value: HOB_LABELS[config.hob.type], step: 5 },
  ];

  return (
    <div>
      <div className="mb-4 flex justify-end print:hidden">
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 border border-black/25 px-4 py-2.5 text-xs font-bold uppercase tracking-[0.1em] transition hover:border-black"
        >
          <Printer className="h-4 w-4" /> Save specification as PDF
        </button>
      </div>
      {/* Screen review (hidden when printing) + print-only spec document. */}
      <div className="print:hidden">
      <div className="border border-black/20 bg-white">
        <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
          {surface && (
            <div className="relative h-28 w-full shrink-0 overflow-hidden bg-[#f6f6f6] sm:w-48">
              <Image src={surface.image} alt={surface.name} fill sizes="192px" className="object-cover" />
            </div>
          )}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/45">
              Your specification
            </p>
            <h3 className="mt-1 text-2xl font-medium tracking-tight">
              {surface ? `${surface.brand} ${surface.name}` : "Your worktop project"}
            </h3>
            <p className="mt-1 text-sm text-black/55">
              {area != null ? `About ${area} m² of stone · ` : ""}
              {config.thickness ? `${config.thickness}mm · ` : ""}
              {config.layout ? LAYOUT_LABELS[config.layout] : ""}
            </p>
          </div>
        </div>
        <dl className="divide-y divide-[#eaeaea] border-t border-[#eaeaea]">
          {rows.map((r) => (
            <div key={r.label} className="flex items-start justify-between gap-4 px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-black/45">{r.label}</dt>
                <dd className="mt-0.5 text-sm font-semibold">{r.value}</dd>
              </div>
              <button
                onClick={() => onEdit(r.step)}
                className="shrink-0 px-1 py-1 text-xs font-bold uppercase tracking-wide underline underline-offset-4 hover:text-[#be1622] print:hidden"
              >
                Change
              </button>
            </div>
          ))}
        </dl>
        {config.notes && (
          <p className="border-t border-[#eaeaea] bg-[#f6f6f6] px-4 py-3 text-sm text-black/70 sm:px-5">
            <span className="font-bold">Your notes: </span>
            {config.notes}
          </p>
        )}
      </div>

      <div className="mt-4 border border-black/20 bg-[#f6f6f6] p-4 sm:p-5">
        <p className="text-[15px] font-bold">What happens to the price from here</p>
        <p className="mt-1 text-[13px] leading-relaxed text-black/60">
          We don&apos;t do instant online prices — every job is costed by a
          person who&apos;s fitted stone for years. Roughly speaking, it comes
          down to:
        </p>
        <ul className="mt-3 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
          {PRICE_INFLUENCES.map((p) => (
            <li key={p} className="border-b border-black/10 pb-1.5 text-[13px] text-black/70">— {p}</li>
          ))}
        </ul>
      </div>
      </div>
      <SpecSheet config={config} />
    </div>
  );
}
