"use client";

import Image from "next/image";
import { getSurface } from "@/data/surfaces";
import type { WorktopConfiguration } from "@/types/configurator";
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

/**
 * Print-only specification document. Hidden on screen (`hidden print:block`),
 * this is what the "Save specification as PDF" button produces via
 * window.print(): a clean A4 sheet for the job file, not a screenshot
 * of the web page.
 */
export default function SpecSheet({ config }: { config: WorktopConfiguration }) {
  // Rendered inline (not in an effect) so no cascading render; the flag
  // silences the hydration warning for build-time vs client date.
  const today = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const surface = getSurface(config.surfaceId);
  const area = approxAreaSqm(config);
  const d = config.dimensions;

  const sizes =
    config.layout === "straight"
      ? `${formatMm(d.runA)} × ${formatMm(d.depth)}`
      : config.layout === "l-shaped"
        ? `Run A ${formatMm(d.runA)}, run B ${formatMm(d.runB)}, ${formatMm(d.depth)} deep`
        : config.layout === "u-shaped"
          ? `A ${formatMm(d.runA)}, B ${formatMm(d.runB)}, C ${formatMm(d.runC)}, ${formatMm(d.depth)} deep`
          : config.layout === "island"
            ? `Island ${formatMm(d.islandLength)} × ${formatMm(d.islandWidth)}`
            : `Run ${formatMm(d.runA)} × ${formatMm(d.depth)}, island ${formatMm(d.islandLength)} × ${formatMm(d.islandWidth)}`;

  const rows: [string, string][] = [
    ["Stone", surface ? `${surface.brand} ${surface.name} — ${surface.material}, ${surface.finish}` : "—"],
    ["Thickness", config.thickness ? `${config.thickness}mm` : "—"],
    ["Layout", config.layout ? LAYOUT_LABELS[config.layout] : "—"],
    ["Sizes", sizes],
    ["Edge profile", config.edgeProfile ? EDGE_LABELS[config.edgeProfile] : "—"],
    [
      "Upstands",
      config.upstands.enabled
        ? `${config.upstands.height}mm${config.upstands.linearMetres ? `, roughly ${config.upstands.linearMetres}m` : ""}`
        : "None",
    ],
    [
      "Splashback",
      config.splashback === "none"
        ? "None"
        : `${config.splashback === "splashback" ? "Splashback" : "Full-height cladding"}${config.splashbackMetres ? `, roughly ${config.splashbackMetres}m` : ""}`,
    ],
    ["Island ends", formatWaterfall(config.waterfall)],
    [
      "Sink",
      `${SINK_LABELS[config.sink.type]}${config.sink.type !== "none" ? ` — ${config.sink.bowls} bowl${config.sink.drainerGrooves ? ", drainer grooves" : ""}${config.sink.tapHole ? ", tap hole" : ""}` : ""}`,
    ],
    ["Hob", HOB_LABELS[config.hob.type]],
  ];

  return (
    <div className="hidden bg-white text-black print:block">
      {/* Letterhead */}
      <div className="flex items-end justify-between border-b-4 border-[#be1622] pb-3">
        <div>
          <p className="text-xl font-extrabold tracking-wide">
            GRANITE <span className="text-[#be1622]">INSTALLATION</span>
          </p>
          <p className="mt-0.5 text-xs uppercase tracking-[0.18em] text-black/55">
            Measured · Made · Fitted by our own team
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold uppercase tracking-[0.18em]">Worktop specification</p>
          <p suppressHydrationWarning className="mt-0.5 text-xs text-black/55">{today}</p>
        </div>
      </div>

      {/* Stone headline */}
      <div className="mt-4 flex items-center gap-4">
        {surface && (
          <div className="relative h-20 w-28 shrink-0 overflow-hidden bg-[#f6f6f6]">
            <Image src={surface.image} alt={surface.name} fill sizes="112px" className="object-cover" />
          </div>
        )}
        <div>
          <h1 className="text-2xl font-medium tracking-tight">
            {surface ? `${surface.brand} ${surface.name}` : "Worktop project"}
          </h1>
          <p className="mt-0.5 text-sm text-black/60">
            {area != null ? `About ${area} m² of stone · ` : ""}
            {config.thickness ? `${config.thickness}mm · ` : ""}
            {config.layout ? LAYOUT_LABELS[config.layout] : ""}
          </p>
        </div>
        <div className="ml-auto shrink-0 border-2 border-black px-3 py-1.5 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.16em]">Reference</p>
          <p className="text-xs font-bold text-[#be1622]">Issued on submission</p>
        </div>
      </div>

      {/* Spec table */}
      <table className="mt-4 w-full border-collapse text-sm">
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label} className="border-b border-black/15">
              <td className="w-36 py-2 pr-4 align-top text-[11px] font-bold uppercase tracking-[0.12em] text-black/50">
                {label}
              </td>
              <td className="py-2 align-top font-semibold">{value}</td>
            </tr>
          ))}
          {config.notes && (
            <tr className="border-b border-black/15">
              <td className="w-36 py-2 pr-4 align-top text-[11px] font-bold uppercase tracking-[0.12em] text-black/50">
                Notes
              </td>
              <td className="py-2 align-top">{config.notes}</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* How the quote is prepared */}
      <div className="mt-4 border border-black/25 bg-[#f6f6f6] p-4">
        <p className="text-sm font-bold">How your price is prepared</p>
        <p className="mt-1 text-xs leading-relaxed text-black/65">
          No instant online prices — every job is costed by a person who has
          fitted stone for years, after a professional template of your kitchen.
          The specification above is what your estimator works from:
        </p>
        <ul className="mt-2 grid grid-cols-2 gap-x-6">
          {PRICE_INFLUENCES.map((p) => (
            <li key={p} className="border-b border-black/10 py-1 text-xs text-black/70">
              — {p}
            </li>
          ))}
        </ul>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between border-t-2 border-black pt-3 text-xs text-black/60">
        <p>
          <strong className="text-black">07792 941 985</strong> — Mon to Fri, 9am to 5pm
          · sales@graniteinstallation.co.uk
        </p>
        <p>Rough sizes only — exact once we template.</p>
      </div>
    </div>
  );
}
