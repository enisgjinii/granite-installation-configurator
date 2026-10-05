"use client";

import { getSurface } from "@/data/surfaces";
import { useConfigurator } from "@/lib/configurator/store";

function scale(v: number | null, fallback: number, factor: number): number {
  if (!v || v <= 0) return fallback * factor;
  return Math.max(24, Math.min(260, v * factor));
}

export default function WorktopPreview() {
  const { config } = useConfigurator();
  const surface = getSurface(config.surfaceId);
  const d = config.dimensions;
  const layout = config.layout ?? "straight";
  const img = surface?.image ?? null;
  const patternId = "stone-fill";

  const depthPx = scale(d.depth, 650, 0.16);
  const runAPx = scale(d.runA, 2400, 0.09);
  const runBPx = scale(d.runB, 1800, 0.09);
  const runCPx = scale(d.runC, 1800, 0.09);
  const islLPx = scale(d.islandLength, 2000, 0.1);
  const islWPx = scale(d.islandWidth, 1000, 0.14);

  return (
    <div className="border border-black/20 bg-white">
      <div className="flex items-center justify-between border-b border-[#eaeaea] px-4 py-2.5">
        <p className="text-xs font-bold uppercase tracking-[0.14em]">
          How it&apos;s shaping up
        </p>
        <p className="text-[11px] text-black/45">Sketch, not to scale</p>
      </div>
      <div className="relative bg-[#f6f6f6] p-4">
        <svg
          viewBox="0 0 400 260"
          className="mx-auto h-52 w-full max-w-md"
          role="img"
          aria-label="Sketch of worktop layout"
        >
          <defs>
            {img ? (
              <pattern id={patternId} patternUnits="userSpaceOnUse" width="120" height="120">
                <image href={img} x="0" y="0" width="120" height="120" preserveAspectRatio="xMidYMid slice" />
                <rect width="120" height="120" fill="black" opacity="0.08" />
              </pattern>
            ) : null}
          </defs>
          {(() => {
            const fill = img ? `url(#${patternId})` : "#d8d8d8";
            const stroke = "#000";
            const wf = config.waterfall;
            const showWaterfall = wf === "left" || wf === "both" || wf === "right";
            if (layout === "island") {
              return (
                <g>
                  <rect x={200 - islLPx / 2} y={130 - islWPx / 2} width={islLPx} height={islWPx} fill={fill} stroke={stroke} strokeWidth="1.5" />
                  {showWaterfall && (wf === "left" || wf === "both") && (
                    <rect x={200 - islLPx / 2 - 10} y={130 - islWPx / 2} width="10" height={islWPx} fill="#8a8a8a" stroke={stroke} />
                  )}
                  {showWaterfall && (wf === "right" || wf === "both") && (
                    <rect x={200 + islLPx / 2} y={130 - islWPx / 2} width="10" height={islWPx} fill="#8a8a8a" stroke={stroke} />
                  )}
                </g>
              );
            }
            if (layout === "l-shaped") {
              return (
                <g>
                  <rect x={70} y={60} width={runAPx} height={depthPx} fill={fill} stroke={stroke} strokeWidth="1.5" />
                  <rect x={70} y={60} width={depthPx} height={runBPx} fill={fill} stroke={stroke} strokeWidth="1.5" />
                </g>
              );
            }
            if (layout === "u-shaped") {
              return (
                <g>
                  <rect x={60} y={50} width={Math.max(runAPx, 120)} height={depthPx} fill={fill} stroke={stroke} strokeWidth="1.5" />
                  <rect x={60} y={50} width={depthPx} height={runBPx + 40} fill={fill} stroke={stroke} strokeWidth="1.5" />
                  <rect x={60} y={50 + runBPx + 40 - depthPx} width={Math.max(runCPx, 120)} height={depthPx} fill={fill} stroke={stroke} strokeWidth="1.5" />
                </g>
              );
            }
            if (layout === "worktops-island") {
              return (
                <g>
                  <rect x={60} y={40} width={runAPx} height={depthPx} fill={fill} stroke={stroke} strokeWidth="1.5" />
                  <rect x={200 - islLPx / 2} y={140} width={islLPx} height={islWPx} fill={fill} stroke={stroke} strokeWidth="1.5" />
                  {showWaterfall && (
                    <rect x={200 - islLPx / 2} y={140 + islWPx} width={islLPx} height="6" fill="#8a8a8a" stroke={stroke} strokeWidth="0.75" />
                  )}
                </g>
              );
            }
            return (
              <rect x={200 - runAPx / 2} y={110} width={runAPx} height={depthPx} fill={fill} stroke={stroke} strokeWidth="1.5" />
            );
          })()}
        </svg>
        <p className="mt-1 text-center text-xs text-black/55">
          {surface
            ? `${surface.brand} ${surface.name}${config.thickness ? ` · ${config.thickness}mm` : ""}`
            : "Pick a stone and it shows up here."}
        </p>
      </div>
    </div>
  );
}
