"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { STEPS } from "@/types/configurator";
import { useConfigurator } from "@/lib/configurator/store";
import { validateStep } from "@/lib/configurator/helpers";
import { cn } from "@/lib/utils";
import SurfaceStep from "./SurfaceStep";
import LayoutStep from "./LayoutStep";
import DimensionsStep from "./DimensionsStep";
import DetailsStep from "./DetailsStep";
import SinkHobStep from "./SinkHobStep";
import ReviewStep from "./ReviewStep";
import QuoteStep, { type QuoteFormState } from "./QuoteStep";
import ProjectSummary from "./ProjectSummary";
import WorktopPreview from "./WorktopPreview";

const TITLES: Record<number, { title: string; sub: string }> = {
  1: { title: "Choose your surface", sub: "Everything below is from the Granite Installation collection — search or filter to narrow it down." },
  2: { title: "Thickness & layout", sub: "20mm or 30mm, and roughly what shape your kitchen is." },
  3: { title: "Rough dimensions", sub: "Near enough is fine. We template every job exactly before anything gets cut." },
  4: { title: "Edges & finishing touches", sub: "Edge profile, upstands, splashbacks and what happens at the island ends." },
  5: { title: "Sink & hob", sub: "Anything that needs cutting out of the stone." },
  6: { title: "Check your specification", sub: "Read it through — this is exactly what lands on our estimator's desk." },
  7: { title: "Get your free quote", sub: "Where do we send it? Add a plan if you've got one and we'll be far quicker." },
};

export default function Configurator() {
  const { config, step, maxStep, setStep } = useConfigurator();
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<QuoteFormState>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    postcode: "",
    address: "",
    installDate: "",
    projectType: "",
    notes: "",
    website: "",
  });
  const [files, setFiles] = useState<File[]>([]);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [reference, setReference] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState(false);

  // Store uses skipHydration so the first client render matches SSR;
  // saved progress is applied once on mount.
  useEffect(() => {
    useConfigurator.persist.rehydrate();
  }, []);

  const goTo = (s: number) => {
    setError(null);
    setStep(Math.min(7, Math.max(1, s)));
    document.getElementById("configurator")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const next = () => {
    if (step === 7) return;
    const err = validateStep(step, config);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    goTo(step + 1);
  };

  const back = () => {
    setError(null);
    goTo(step - 1);
  };

  const canAccess = (s: number) => s <= maxStep;

  const submit = async () => {
    const errs: Record<string, string> = {};
    if (!form.firstName.trim()) errs.firstName = "First name is required";
    if (!form.lastName.trim()) errs.lastName = "Last name is required";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) errs.email = "Enter a valid email";
    if (form.phone.trim().length < 6) errs.phone = "Enter a valid phone number";
    if (form.postcode.trim().length < 3) errs.postcode = "Enter a valid postcode";
    setFormErrors(errs);
    if (Object.keys(errs).length > 0) {
      setFormErrors({ ...errs, submit: "A couple of contact details need attention below." });
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/quote-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: { ...form },
          configuration: config,
          files: files.map((f) => ({ name: f.name, size: f.size, type: f.type })),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setFormErrors({ submit: data.error ?? "Something went wrong. Please try again." });
        return;
      }
      setReference(data.reference);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setFormErrors({ submit: "Something went wrong. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  const meta = TITLES[step];
  const progress = useMemo(() => (step / 7) * 100, [step]);

  return (
    <div id="configurator" className="scroll-mt-24">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#be1622]">
        Free, no-obligation quote
      </p>

      {/* Step nav */}
      <ol className="mt-3 grid grid-cols-7 border border-[#eaeaea] bg-white max-md:hidden print:hidden">
        {STEPS.map((s) => {
          const done = s.id < step;
          const active = s.id === step;
          return (
            <li key={s.id} className={cn(s.id !== 7 && "border-r border-[#eaeaea]")}>
              <button
                onClick={() => canAccess(s.id) && goTo(s.id)}
                disabled={!canAccess(s.id)}
                className={cn(
                  "flex w-full items-center gap-2 px-3 py-3 text-left",
                  active && "bg-black text-white",
                  !active && !done && "text-black/35"
                )}
              >
                <span
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center text-[11px] font-bold",
                    active ? "bg-[#be1622] text-white" : done ? "bg-black text-white" : "bg-[#f6f6f6]"
                  )}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : s.short}
                </span>
                <span className="truncate text-xs font-bold uppercase tracking-wide">{s.label}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="mt-3 bg-white md:hidden print:hidden">
        <div className="flex items-baseline justify-between">
          <p className="text-xs font-bold uppercase tracking-[0.14em]">
            Step {step} of 7 — {STEPS[step - 1].label}
          </p>
          <p className="text-xs text-black/50">{Math.round(progress)}%</p>
        </div>
        <div className="mt-2 h-1 bg-[#f0f0f0]">
          <div className="h-full bg-[#be1622] transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_340px]">
        {/* Main panel */}
        <div className="min-w-0 border border-[#eaeaea] bg-white">
          <div className="border-b border-[#eaeaea] px-4 py-5 sm:px-6 print:hidden">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-black/45">
              Step {step} of 7
            </p>
            <h2 className="mt-1 text-2xl font-medium tracking-tight sm:text-[2rem]">
              {meta.title}
            </h2>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-black/60">{meta.sub}</p>
          </div>

          <div className="px-4 py-5 sm:px-6 sm:py-6">
            <div key={step} className="animate-step">
              {step === 1 && <SurfaceStep />}
              {step === 2 && <LayoutStep />}
              {step === 3 && <DimensionsStep />}
              {step === 4 && <DetailsStep />}
              {step === 5 && <SinkHobStep />}
              {step === 6 && <ReviewStep onEdit={goTo} />}
              {step === 7 && (
                <QuoteStep
                  form={form}
                  setForm={setForm}
                  files={files}
                  setFiles={setFiles}
                  errors={formErrors}
                  submitted={submitted}
                  reference={reference}
                  submitting={submitting}
                  onSubmit={submit}
                />
              )}
            </div>

            {error && (
              <p role="alert" className="mt-4 border-l-2 border-[#be1622] bg-[#f6f6f6] px-3 py-2 text-sm font-semibold">
                {error}
              </p>
            )}

            {!(step === 7 && submitted) && (
              <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#eaeaea] pt-4 print:hidden">
                <button
                  onClick={back}
                  disabled={step === 1}
                  className="inline-flex items-center gap-1.5 border border-black/25 px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] transition hover:border-black disabled:opacity-30"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
                {step < 6 ? (
                  <button
                    onClick={next}
                    className="inline-flex items-center gap-1.5 bg-[#be1622] px-7 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white transition hover:bg-[#a9131e]"
                  >
                    Continue <ArrowRight className="h-4 w-4" />
                  </button>
                ) : step === 6 ? (
                  <button
                    onClick={next}
                    className="inline-flex items-center gap-1.5 bg-black px-7 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white transition hover:bg-[#be1622]"
                  >
                    Get my free quote <ArrowRight className="h-4 w-4" />
                  </button>
                ) : null}
              </div>
            )}
          </div>
        </div>

        {/* Side panel */}
        <div className="hidden min-w-0 lg:block print:hidden">
          <div className="sticky top-24 space-y-6">
            <WorktopPreview />
            <ProjectSummary onEdit={goTo} />
          </div>
        </div>
      </div>

      {/* Mobile summary */}
      <div className="mt-6 lg:hidden print:hidden">
        <WorktopPreview />
        <button
          onClick={() => setShowSummary((v) => !v)}
          className="mt-4 w-full border border-black/25 bg-white px-4 py-3 text-xs font-bold uppercase tracking-[0.1em]"
          aria-expanded={showSummary}
        >
          {showSummary ? "Hide your specification" : "See your specification so far"}
        </button>
        {showSummary && (
          <div className="mt-4">
            <ProjectSummary onEdit={(s) => { setShowSummary(false); goTo(s); }} />
          </div>
        )}
      </div>

      {/* Mobile sticky bar */}
      {!(step === 7 && submitted) && (
        <div className="sticky bottom-0 z-10 -mx-4 mt-6 border-t border-[#eaeaea] bg-white px-4 py-3 lg:hidden print:hidden">
          <div className="flex gap-2">
            {step > 1 && (
              <button
                onClick={back}
                aria-label="Go back"
                className="border border-black/25 px-4 py-3"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
            {step < 7 ? (
              <button
                onClick={next}
                className="flex flex-1 items-center justify-center gap-1.5 bg-[#be1622] px-4 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white"
              >
                {step === 6 ? "Get my free quote" : "Continue"} <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                onClick={submit}
                disabled={submitting}
                className="flex-1 bg-[#be1622] px-4 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white disabled:opacity-60"
              >
                {submitting ? "Sending…" : "Send it over"}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
