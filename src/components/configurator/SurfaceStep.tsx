"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import { MATERIAL_FILTERS, SURFACES } from "@/data/surfaces";
import { useConfigurator } from "@/lib/configurator/store";
import { cn } from "@/lib/utils";

export default function SurfaceStep() {
  const { config, setSurface } = useConfigurator();
  const [filter, setFilter] = useState<(typeof MATERIAL_FILTERS)[number]>("All");
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    return SURFACES.filter((s) => {
      if (filter !== "All" && s.material !== filter) return false;
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        s.name.toLowerCase().includes(q) ||
        s.brand.toLowerCase().includes(q) ||
        s.colour.toLowerCase().includes(q)
      );
    });
  }, [filter, query]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-black/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the collection — try “calacatta” or “white”…"
            aria-label="Search surfaces"
            className="w-full border border-black/20 bg-[#f6f6f6] py-3 pl-9 pr-3 text-sm outline-none placeholder:text-black/40 focus:border-black focus:bg-white"
          />
        </div>
        <div className="flex" role="tablist" aria-label="Filter by material">
          {MATERIAL_FILTERS.map((m, i) => (
            <button
              key={m}
              role="tab"
              aria-selected={filter === m}
              onClick={() => setFilter(m)}
              className={cn(
                "border-y border-r border-black/20 px-4 py-2.5 text-xs font-bold uppercase tracking-wide transition",
                i === 0 && "border-l",
                filter === m ? "bg-black text-white" : "bg-white hover:bg-[#f6f6f6]"
              )}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-6 lg:grid-cols-3">
        {list.map((s) => {
          const selected = config.surfaceId === s.id;
          return (
            <button
              key={s.id}
              onClick={() => setSurface(s.id)}
              aria-pressed={selected}
              className={cn(
                "group border bg-white text-left transition",
                selected ? "border-black" : "border-transparent hover:border-black/30"
              )}
            >
              <span className="relative block aspect-[4/3] overflow-hidden bg-[#f6f6f6]">
                <Image
                  src={s.image}
                  alt={`${s.brand} ${s.name} ${s.material} worktop`}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition duration-300 group-hover:scale-[1.02]"
                />
                {s.featured && (
                  <span className="absolute left-0 top-3 bg-black px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
                    Best seller
                  </span>
                )}
                {selected && (
                  <span className="absolute bottom-0 left-0 right-0 bg-[#be1622] py-1.5 text-center text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                    Selected
                  </span>
                )}
              </span>
              <span className={cn("block p-1 pt-2.5", selected && "bg-[#f6f6f6]")}>
                <span className="block text-[15px] font-bold leading-tight">{s.name}</span>
                <span className="mt-0.5 block text-[13px] text-black/55">
                  {s.brand} · {s.material}
                </span>
                <span className="mt-0.5 block text-xs text-black/40">
                  {s.finish} · {s.availableThicknesses.join(" / ")}mm
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {list.length === 0 && (
        <p className="mt-6 border border-dashed border-black/25 bg-white p-6 text-center text-sm text-black/60">
          Nothing matches that — try a different search or material.
        </p>
      )}
      <p className="mt-5 text-[13px] text-black/45">
        {list.length} of {SURFACES.length} colours shown. Not sure yet? Order up
        to three{" "}
        <a
          href="https://graniteinstallation.co.uk/collections/samples"
          target="_blank"
          rel="noreferrer"
          className="font-bold text-black underline underline-offset-2 hover:text-[#be1622]"
        >
          free samples
        </a>{" "}
        — they land on your doormat.
      </p>
    </div>
  );
}
