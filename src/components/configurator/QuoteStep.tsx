"use client";

import { useEffect, useState } from "react";
import { FileUp, Loader2, X } from "lucide-react";
import { useConfigurator } from "@/lib/configurator/store";
import { cn } from "@/lib/utils";

export interface QuoteFormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  postcode: string;
  address: string;
  installDate: string;
  projectType: string;
  notes: string;
  website: string;
}

const ACCEPT = [".pdf", ".jpg", ".jpeg", ".png"];
const MAX_SIZE = 10 * 1024 * 1024;
const DRAFT_KEY = "gi-quote-form-v1";

export default function QuoteStep({
  form,
  setForm,
  files,
  setFiles,
  errors,
  submitted,
  reference,
  submitting,
  onSubmit,
}: {
  form: QuoteFormState;
  setForm: (f: QuoteFormState) => void;
  files: File[];
  setFiles: (f: File[]) => void;
  errors: Record<string, string>;
  submitted: boolean;
  reference: string | null;
  submitting: boolean;
  onSubmit: () => void;
}) {
  const { reset } = useConfigurator();
  const [fileError, setFileError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  // Keep the contact draft on this device so a refresh at step 7 loses nothing.
  // Loaded once (empty first render matches SSR); files can't persist, by design.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) setForm({ ...form, ...JSON.parse(raw) });
    } catch {
      /* corrupted draft — start fresh */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    try {
      // Honeypot field is never part of the saved draft.
      const draft = { ...form, website: "" };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      /* storage full or unavailable — form still works in memory */
    }
  }, [form]);
  useEffect(() => {
    if (submitted) {
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {
        /* ignore */
      }
    }
  }, [submitted]);

  const set = (k: keyof QuoteFormState) => (value: string) =>
    setForm({ ...form, [k]: value });

  const inputCls = (k: string) =>
    cn(
      "mt-1 w-full border bg-[#f6f6f6] px-3 py-3 text-sm outline-none placeholder:text-black/35 focus:border-black focus:bg-white",
      errors[k] ? "border-[#be1622]" : "border-black/20"
    );

  const labelCls = "text-xs font-bold uppercase tracking-[0.1em] text-black/55";

  function pickFiles(list: FileList | null) {
    if (!list) return;
    setFileError(null);
    const next = [...files];
    for (const f of Array.from(list)) {
      const ext = "." + (f.name.split(".").pop() ?? "").toLowerCase();
      if (!ACCEPT.includes(ext === ".jpeg" ? ".jpeg" : ext) && !["image/jpeg", "image/png", "application/pdf"].includes(f.type)) {
        setFileError(`“${f.name}” won't open here — PDF, JPG or PNG only.`);
        continue;
      }
      if (f.size > MAX_SIZE) {
        setFileError(`“${f.name}” is over 10MB — try a smaller file or a photo of the plan.`);
        continue;
      }
      if (next.length >= 5) {
        setFileError("Five files is the limit — send the most useful ones.");
        break;
      }
      next.push(f);
    }
    setFiles(next);
  }

  function dropFiles(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    pickFiles(e.dataTransfer.files.length ? (e.dataTransfer.files as unknown as FileList) : null);
  }

  if (submitted) {
    return (
      <div className="border border-black/20 bg-white p-6 text-center sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#be1622]">
          {reference}
        </p>
        <h3 className="mt-2 text-3xl font-medium tracking-tight sm:text-4xl">
          That&apos;s with us. We&apos;ll be in touch.
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-black/60">
          Thanks — your specification is on an estimator&apos;s desk now.
          Expect a call to run through the details, then a proper written
          quote. Usually within a working day or two.
        </p>
        <p className="mx-auto mt-2 max-w-md text-[13px] text-black/50">
          Keep your reference <strong className="text-black">{reference}</strong> handy
          in case you want to chase us.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="border border-black/25 px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] hover:border-black"
          >
            Look over the spec
          </button>
          <button
            onClick={() => {
              reset();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="bg-black px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white hover:bg-[#be1622]"
          >
            Start another project
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Honeypot: hidden from humans, traps bots. Must stay empty. */}
        <input
          type="text"
          value={form.website}
          onChange={(e) => set("website")(e.target.value)}
          autoComplete="off"
          tabIndex={-1}
          aria-hidden="true"
          className="absolute h-px w-px overflow-hidden opacity-0"
        />
        {(
          [
            ["firstName", "First name *", "Joe"],
            ["lastName", "Last name *", "Bloggs"],
            ["email", "Email *", "joe@example.co.uk"],
            ["phone", "Phone *", "07700 900000"],
            ["postcode", "Postcode *", "SW1A 1AA"],
            ["address", "Site address", "12 Example Street, London"],
          ] as const
        ).map(([k, label, ph]) => (
          <label key={k} className="block">
            <span className={labelCls}>{label}</span>
            <input
              value={form[k]}
              onChange={(e) => set(k)(e.target.value)}
              placeholder={ph}
              type={k === "email" ? "email" : "text"}
              autoComplete={k}
              className={inputCls(k)}
            />
            {errors[k] && <span className="mt-1 block text-xs font-semibold text-[#be1622]">{errors[k]}</span>}
          </label>
        ))}
        <label className="block">
          <span className={labelCls}>Roughly when do you need it?</span>
          <input
            type="date"
            value={form.installDate}
            onChange={(e) => set("installDate")(e.target.value)}
            className={inputCls("installDate")}
          />
        </label>
        <label className="block">
          <span className={labelCls}>What sort of job is it?</span>
          <select value={form.projectType} onChange={(e) => set("projectType")(e.target.value)} className={inputCls("projectType")}>
            <option value="">Pick one…</option>
            <option value="new-kitchen">Brand-new kitchen</option>
            <option value="renovation">Doing up the kitchen</option>
            <option value="replacement">Swapping the worktops</option>
            <option value="extension">Extension</option>
            <option value="other">Something else</option>
          </select>
        </label>
      </div>

      <label className="block">
        <span className={labelCls}>Anything we should know?</span>
        <textarea
          value={form.notes}
          onChange={(e) => set("notes")(e.target.value)}
          rows={3}
          placeholder="Parking, access, timescales, who's doing the kitchen…"
          className={inputCls("notes")}
        />
      </label>

      <div>
        <p className="text-[15px] font-bold">
          Plans or photos <span className="font-medium text-black/40">(if you&apos;ve got them)</span>
        </p>
        <p className="mt-0.5 text-[13px] text-black/55">
          A photo of a hand-drawn plan beats perfect numbers. PDF, JPG or PNG, up to five files.
        </p>
        <label
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={dropFiles}
          className={cn(
            "mt-3 flex cursor-pointer flex-col items-center justify-center border border-dashed px-4 py-7 text-center transition",
            dragging
              ? "border-[#be1622] bg-[#be1622]/5"
              : "border-black/30 bg-[#f6f6f6] hover:border-black"
          )}
        >
          <FileUp className="h-5 w-5" />
          <span className="mt-2 text-sm font-bold">
            Drop files here or click to browse
          </span>
          <input
            type="file"
            multiple
            accept=".pdf,.jpg,.jpeg,.png"
            className="hidden"
            onChange={(e) => pickFiles(e.target.files)}
          />
        </label>
        {fileError && <p className="mt-1.5 text-xs font-semibold text-[#be1622]">{fileError}</p>}
        {files.length > 0 && (
          <ul className="mt-3 space-y-2">
            {files.map((f) => (
              <li key={f.name + f.size} className="flex items-center justify-between border border-black/15 bg-white px-3 py-2 text-sm">
                <span className="truncate">
                  {f.name} <span className="text-xs text-black/45">({Math.round(f.size / 1024)} KB)</span>
                </span>
                <button
                  onClick={() => setFiles(files.filter((x) => x !== f))}
                  aria-label={`Remove ${f.name}`}
                  className="p-1 text-black/40 hover:text-[#be1622]"
                >
                  <X className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {errors.submit && (
        <p className="border-l-2 border-[#be1622] bg-[#f6f6f6] px-3 py-2 text-sm font-semibold">{errors.submit}</p>
      )}

      <button
        onClick={onSubmit}
        disabled={submitting}
        className="flex w-full items-center justify-center gap-2 bg-[#be1622] px-5 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:bg-[#a9131e] disabled:opacity-60 print:hidden"
      >
        {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {submitting ? "Sending it over…" : "Send it over — get my free quote"}
      </button>
      <p className="text-center text-xs text-black/45">
        No spam, no obligation. Your spec stays saved on this device while you fill this in.
      </p>
    </div>
  );
}
