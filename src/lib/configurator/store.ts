import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type {
  EdgeProfile,
  HobType,
  LayoutType,
  SinkType,
  SplashbackType,
  ThicknessOption,
  WaterfallSide,
  WorktopConfiguration,
} from "@/types/configurator";

export const defaultConfig: WorktopConfiguration = {
  surfaceId: null,
  thickness: null,
  layout: null,
  dimensions: {
    runA: null,
    runB: null,
    runC: null,
    depth: null,
    islandLength: null,
    islandWidth: null,
  },
  edgeProfile: null,
  upstands: { enabled: false, height: 100, linearMetres: null },
  splashback: "none",
  splashbackMetres: null,
  waterfall: "none",
  sink: { type: "none", bowls: 1, drainerGrooves: false, tapHole: true },
  hob: { type: "none" },
  notes: "",
};

interface ConfiguratorStore {
  config: WorktopConfiguration;
  step: number;
  maxStep: number;
  setStep: (step: number) => void;
  setSurface: (id: string) => void;
  setThickness: (t: ThicknessOption) => void;
  setLayout: (l: LayoutType) => void;
  setDimension: (key: keyof WorktopConfiguration["dimensions"], v: number | null) => void;
  setEdge: (e: EdgeProfile) => void;
  setUpstandsEnabled: (v: boolean) => void;
  setUpstandHeight: (v: number) => void;
  setUpstandMetres: (v: number | null) => void;
  setSplashback: (v: SplashbackType) => void;
  setSplashbackMetres: (v: number | null) => void;
  setWaterfall: (v: WaterfallSide) => void;
  setSinkType: (v: SinkType) => void;
  setSinkBowls: (v: 1 | 2) => void;
  setSinkOption: (key: "drainerGrooves" | "tapHole", v: boolean) => void;
  setHobType: (v: HobType) => void;
  setNotes: (v: string) => void;
  loadExample: () => void;
  reset: () => void;
}

export const exampleConfig: WorktopConfiguration = {
  surfaceId: "calacatta-oro",
  thickness: 30,
  layout: "worktops-island",
  dimensions: {
    runA: 3200,
    runB: 2400,
    runC: null,
    depth: 650,
    islandLength: 2000,
    islandWidth: 1000,
  },
  edgeProfile: "mitred",
  upstands: { enabled: true, height: 100, linearMetres: 5 },
  splashback: "splashback",
  splashbackMetres: 2.4,
  waterfall: "left",
  sink: { type: "undermount", bowls: 1, drainerGrooves: true, tapHole: true },
  hob: { type: "standard" },
  notes: "Demo example: run with island, waterfall left, 30mm mitred edge.",
};

export const useConfigurator = create<ConfiguratorStore>()(
  persist(
    (set) => ({
      config: defaultConfig,
      step: 1,
      maxStep: 1,
      setStep: (step) =>
        set((s) => ({
          step,
          maxStep: Math.max(s.maxStep, step),
        })),
      setSurface: (id) => set((s) => ({ config: { ...s.config, surfaceId: id } })),
      setThickness: (t) =>
        set((s) => ({ config: { ...s.config, thickness: t } })),
      setLayout: (l) =>
        set((s) => ({
          config: {
            ...s.config,
            layout: l,
            waterfall:
              l === "island" || l === "worktops-island"
                ? s.config.waterfall
                : "none",
          },
        })),
      setDimension: (key, v) =>
        set((s) => ({
          config: {
            ...s.config,
            dimensions: { ...s.config.dimensions, [key]: v },
          },
        })),
      setEdge: (e) => set((s) => ({ config: { ...s.config, edgeProfile: e } })),
      setUpstandsEnabled: (v) =>
        set((s) => ({
          config: {
            ...s.config,
            upstands: { ...s.config.upstands, enabled: v },
          },
        })),
      setUpstandHeight: (v) =>
        set((s) => ({
          config: {
            ...s.config,
            upstands: { ...s.config.upstands, height: v },
          },
        })),
      setUpstandMetres: (v) =>
        set((s) => ({
          config: {
            ...s.config,
            upstands: { ...s.config.upstands, linearMetres: v },
          },
        })),
      setSplashback: (v) =>
        set((s) => ({ config: { ...s.config, splashback: v } })),
      setSplashbackMetres: (v) =>
        set((s) => ({ config: { ...s.config, splashbackMetres: v } })),
      setWaterfall: (v) =>
        set((s) => ({ config: { ...s.config, waterfall: v } })),
      setSinkType: (v) =>
        set((s) => ({ config: { ...s.config, sink: { ...s.config.sink, type: v } } })),
      setSinkBowls: (v) =>
        set((s) => ({ config: { ...s.config, sink: { ...s.config.sink, bowls: v } } })),
      setSinkOption: (key, v) =>
        set((s) => ({
          config: { ...s.config, sink: { ...s.config.sink, [key]: v } },
        })),
      setHobType: (v) =>
        set((s) => ({ config: { ...s.config, hob: { type: v } } })),
      setNotes: (v) => set((s) => ({ config: { ...s.config, notes: v } })),
      loadExample: () => set({ config: exampleConfig, step: 6, maxStep: 6 }),
      reset: () => set({ config: defaultConfig, step: 1, maxStep: 1 }),
    }),
    {
      name: "gi-configurator-v1",
      storage: createJSONStorage(() => localStorage),
      // Rehydrated manually on mount (see Configurator) so the first
      // client render matches SSR instead of flashing stored state in.
      skipHydration: true,
      partialize: (s) =>
        ({ config: s.config, step: s.step, maxStep: s.maxStep }) as ConfiguratorStore,
    }
  )
);
