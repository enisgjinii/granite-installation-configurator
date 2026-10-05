import type { WorktopConfiguration } from "@/types/configurator";

export const LAYOUT_LABELS: Record<string, string> = {
  straight: "Straight run",
  "l-shaped": "L-shaped",
  "u-shaped": "U-shaped",
  island: "Island only",
  "worktops-island": "Worktops + Island",
};

export const EDGE_LABELS: Record<string, string> = {
  standard: "Standard polished edge",
  pencil: "Pencil edge",
  bevel: "Bevelled edge",
  mitred: "Mitred edge",
};

export const SINK_LABELS: Record<string, string> = {
  none: "No sink cut-out",
  undermount: "Undermount sink",
  inset: "Inset / top-mount sink",
  belfast: "Belfast / farmhouse sink",
  other: "Other / undecided",
};

export const HOB_LABELS: Record<string, string> = {
  none: "No hob cut-out",
  standard: "Standard hob cut-out",
  flush: "Flush-mounted hob",
  other: "Other / undecided",
};

export function hasIsland(layout: string | null): boolean {
  return layout === "island" || layout === "worktops-island";
}

export function approxAreaSqm(c: WorktopConfiguration): number | null {
  const d = c.dimensions;
  const depthM = (d.depth ?? 0) / 1000;
  if (!depthM || !c.layout) return null;
  let area = 0;
  if (c.layout === "straight") {
    if (!d.runA) return null;
    area = (d.runA / 1000) * depthM;
  } else if (c.layout === "l-shaped") {
    if (!d.runA || !d.runB) return null;
    area = ((d.runA + d.runB) / 1000) * depthM;
  } else if (c.layout === "u-shaped") {
    if (!d.runA || !d.runB || !d.runC) return null;
    area = ((d.runA + d.runB + d.runC) / 1000) * depthM;
  } else if (c.layout === "island") {
    if (!d.islandLength || !d.islandWidth) return null;
    area = (d.islandLength / 1000) * (d.islandWidth / 1000);
  } else if (c.layout === "worktops-island") {
    if (!d.runA || !d.islandLength || !d.islandWidth) return null;
    area =
      (d.runA / 1000) * depthM +
      (d.islandLength / 1000) * (d.islandWidth / 1000);
  }
  return Math.round(area * 100) / 100;
}

export function validateStep(
  step: number,
  c: WorktopConfiguration
): string | null {
  if (step === 1 && !c.surfaceId) return "Choose a surface to continue.";
  if (step === 2) {
    if (!c.thickness) return "Select 20mm or 30mm.";
    if (!c.layout) return "Choose a kitchen layout.";
  }
  if (step === 3) {
    const d = c.dimensions;
    const pos = (v: number | null) => v != null && v > 0;
    if (!c.layout) return "Choose a layout first.";
    if (c.layout === "straight") {
      if (!pos(d.runA)) return "Enter the worktop length in mm.";
      if (!pos(d.depth)) return "Enter the worktop depth in mm.";
    } else if (c.layout === "l-shaped") {
      if (!pos(d.runA) || !pos(d.runB)) return "Enter both run lengths.";
      if (!pos(d.depth)) return "Enter the worktop depth.";
    } else if (c.layout === "u-shaped") {
      if (!pos(d.runA) || !pos(d.runB) || !pos(d.runC))
        return "Enter all three run lengths.";
      if (!pos(d.depth)) return "Enter the worktop depth.";
    } else if (c.layout === "island") {
      if (!pos(d.islandLength) || !pos(d.islandWidth))
        return "Enter island length and width.";
    } else if (c.layout === "worktops-island") {
      if (!pos(d.runA)) return "Enter the main run length.";
      if (!pos(d.depth)) return "Enter the worktop depth.";
      if (!pos(d.islandLength) || !pos(d.islandWidth))
        return "Enter island length and width.";
    }
  }
  if (step === 4 && !c.edgeProfile) return "Choose an edge profile.";
  return null;
}

export function formatMm(v: number | null): string {
  if (v == null) return "—";
  return `${v.toLocaleString("en-GB")} mm`;
}

export function formatWaterfall(w: string): string {
  if (w === "none") return "None";
  if (w === "both") return "Both sides";
  return `Waterfall ${w.charAt(0).toUpperCase()}${w.slice(1)}`;
}
export function makeReference(): string {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `GI-2026-${n}`;
}
