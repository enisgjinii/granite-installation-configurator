export type MaterialType = "Quartz" | "Porcelain" | "Granite";

export type ThicknessOption = 20 | 30;

export type LayoutType =
  | "straight"
  | "l-shaped"
  | "u-shaped"
  | "island"
  | "worktops-island";

export type EdgeProfile = "standard" | "pencil" | "bevel" | "mitred";

export type SplashbackType = "none" | "splashback" | "full-height";

export type SinkType = "none" | "undermount" | "inset" | "belfast" | "other";

export type HobType = "none" | "standard" | "flush" | "other";

export type WaterfallSide = "none" | "left" | "right" | "both";

export type ProjectType =
  | "new-kitchen"
  | "renovation"
  | "replacement"
  | "extension"
  | "other";

export interface SurfaceProduct {
  id: string;
  name: string;
  slug: string;
  brand: string;
  material: MaterialType;
  image: string;
  finish: string;
  availableThicknesses: ThicknessOption[];
  description: string;
  colour: string;
  warranty?: string;
  featured?: boolean;
  sourceUrl: string;
}

export interface DimensionsState {
  runA: number | null;
  runB: number | null;
  runC: number | null;
  depth: number | null;
  islandLength: number | null;
  islandWidth: number | null;
}

export interface UpstandsState {
  enabled: boolean;
  height: number;
  linearMetres: number | null;
}

export interface SinkState {
  type: SinkType;
  bowls: 1 | 2;
  drainerGrooves: boolean;
  tapHole: boolean;
}

export interface HobState {
  type: HobType;
}

export interface CustomerDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  postcode: string;
  address: string;
  installDate: string;
  projectType: ProjectType | "";
  notes: string;
}

export interface WorktopConfiguration {
  surfaceId: string | null;
  thickness: ThicknessOption | null;
  layout: LayoutType | null;
  dimensions: DimensionsState;
  edgeProfile: EdgeProfile | null;
  upstands: UpstandsState;
  splashback: SplashbackType;
  splashbackMetres: number | null;
  waterfall: WaterfallSide;
  sink: SinkState;
  hob: HobState;
  notes: string;
}

export interface UploadedFileMeta {
  name: string;
  size: number;
  type: string;
}

export const STEPS = [
  { id: 1, key: "surface", label: "Surface", short: "01" },
  { id: 2, key: "layout", label: "Layout", short: "02" },
  { id: 3, key: "dimensions", label: "Dimensions", short: "03" },
  { id: 4, key: "details", label: "Details", short: "04" },
  { id: 5, key: "sink-hob", label: "Sink & Hob", short: "05" },
  { id: 6, key: "review", label: "Review", short: "06" },
  { id: 7, key: "quote", label: "Quote", short: "07" },
] as const;

export type StepKey = (typeof STEPS)[number]["key"];
