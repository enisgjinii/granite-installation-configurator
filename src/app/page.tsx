"use client";

import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import Configurator from "@/components/configurator/Configurator";
import { useConfigurator } from "@/lib/configurator/store";

const LOGO =
  "https://graniteinstallation.co.uk/cdn/shop/files/logo_1.svg?height=72&v=1768551002";
const HERO_KITCHEN =
  "https://graniteinstallation.co.uk/cdn/shop/files/Calacatta_Oro_Quartz_Kitchen_Worktops.png?v=1783504341&width=1200";
const GOOGLE_REVIEWS =
  "https://graniteinstallation.co.uk/cdn/shop/files/google_reviews2.svg?v=1769010743&width=400";

function Announcement() {
  return (
    <div className="bg-black text-white print:hidden">
      <a
        href="https://graniteinstallation.co.uk/collections/samples"
        target="_blank"
        rel="noreferrer"
        className="mx-auto block max-w-6xl px-4 py-2 text-center text-[11px] font-semibold uppercase tracking-[0.14em] hover:underline"
      >
        Free samples — delivered to your door
      </a>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-[#eaeaea] bg-white/95 backdrop-blur print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <a href="#" className="flex items-center" aria-label="Granite Installation home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} alt="Granite Installation" className="h-9 w-auto" />
        </a>
        <nav className="hidden items-center gap-6 text-[13px] font-semibold uppercase tracking-[0.08em] lg:flex" aria-label="Primary">
          <a href="https://graniteinstallation.co.uk/collections/worktops" target="_blank" rel="noreferrer" className="hover:text-[#be1622]">
            Worktops
          </a>
          <a href="https://graniteinstallation.co.uk/collections/samples" target="_blank" rel="noreferrer" className="hover:text-[#be1622]">
            Free samples
          </a>
          <a href="https://graniteinstallation.co.uk/pages/free-quotes" target="_blank" rel="noreferrer" className="hover:text-[#be1622]">
            Free quotes
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="tel:+447792941985"
            className="hidden items-center gap-1.5 text-[13px] font-bold sm:inline-flex"
          >
            <Phone className="h-3.5 w-3.5" /> 07792 941 985
          </a>
          <a
            href="#configurator"
            className="bg-[#be1622] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-white hover:bg-[#a9131e]"
          >
            Configure your worktop
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const { loadExample } = useConfigurator();
  return (
    <section className="border-b border-[#eaeaea] bg-[#f6f6f6] print:hidden">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-2 lg:items-center lg:py-14">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#be1622]">
            Worktop configurator
          </p>
          <h1 className="mt-3 text-[2.6rem] font-medium leading-[1.05] tracking-tight sm:text-6xl">
            Design your worktop. We&apos;ll handle the rest.
          </h1>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-black/70">
            Pick your stone, give us rough sizes and the finishing touches.
            Send it over and we&apos;ll come back with a free, no-obligation
            quote — measured, made and fitted by our own team.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#configurator"
              className="inline-flex items-center gap-2 bg-black px-6 py-3.5 text-xs font-bold uppercase tracking-[0.1em] text-white hover:bg-[#be1622]"
            >
              Start your specification <ArrowRight className="h-4 w-4" />
            </a>
            <button
              onClick={loadExample}
              className="px-2 py-3 text-xs font-bold uppercase tracking-[0.1em] underline underline-offset-4 hover:text-[#be1622]"
            >
              Or load an example
            </button>
          </div>
          <a
            href="https://www.google.com/maps/place/Granite+Installation/@42.2367921,-23.9574071,10123797m/data=!3m1!1e3!4m8!3m7!1s0x487e9b59511583d7:0x390c23195662873e!8m2!3d47.73855!4d12.5088275!9m1!1b1!16s%2Fg%2F11g_xc0v23?entry=ttu"
            target="_blank"
            rel="noreferrer"
            aria-label="Read our Google reviews"
            className="mt-6 inline-block"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={GOOGLE_REVIEWS} alt="Rated on Google" className="h-10 w-auto" />
          </a>
        </div>
        <div className="relative">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e3e3e3]">
            <Image
              src={HERO_KITCHEN}
              alt="Calacatta Oro quartz kitchen worktops fitted by Granite Installation"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-4 flex items-center gap-3 border border-[#eaeaea] bg-white px-4 py-3 shadow-[0_2px_3px_rgb(0_0_0/20%)]">
            <span className="h-9 w-9 shrink-0 bg-[url('https://graniteinstallation.co.uk/cdn/shop/files/Calacatta_Oro_Quartz_Full_Slab.png?v=1785187927&width=200')] bg-cover" aria-hidden />
            <span>
              <span className="block text-[13px] font-bold leading-tight">Calacatta Oro — Fugenstone quartz</span>
              <span className="block text-xs text-black/60">Pictured: 30mm, mitred edge, full-height cladding</span>
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-[#eaeaea] bg-white">
        <p className="mx-auto max-w-6xl px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-black/50">
          Approved suppliers &amp; installers — Caesarstone · Silestone · Dekton · Fugenstone · CRL Stone · IQ Stone · Techdon
        </p>
      </div>
    </section>
  );
}

function Trust() {
  const items = [
    {
      n: "01",
      title: "Measured properly",
      text: "Every job starts with a professional template taken in your kitchen — the sizes you enter here just get the quote moving.",
    },
    {
      n: "02",
      title: "Cut on CNC, finished by hand",
      text: "Sink and hob cut-outs, mitred edges and waterfall ends are machined precisely, then finished by people who do this all day.",
    },
    {
      n: "03",
      title: "Fitted by our own team",
      text: "We don't hand off to whoever's free. Granite Installation fits what it sells, anywhere in the UK mainland.",
    },
    {
      n: "04",
      title: "Backed in writing",
      text: "Up to a lifetime manufacturer's warranty on selected ranges. If something isn't right, you call us — not a call centre.",
    },
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 print:hidden">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#be1622]">
        Why we quote each job by hand
      </p>
      <h2 className="mt-2 max-w-xl text-3xl font-medium tracking-tight sm:text-4xl">
        A configurator can take the measurements. It can&apos;t fit your kitchen.
      </h2>
      <div className="mt-8 grid gap-px border border-[#eaeaea] bg-[#eaeaea] sm:grid-cols-2 lg:grid-cols-4">
        {items.map((i) => (
          <div key={i.n} className="bg-white p-6">
            <p className="text-xs font-bold tracking-[0.2em] text-[#be1622]">{i.n}</p>
            <p className="mt-2 text-[15px] font-bold">{i.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-black/60">{i.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-black text-white print:hidden">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/50">Customer care</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a className="hover:underline" href="https://graniteinstallation.co.uk/collections/samples" target="_blank" rel="noreferrer">Free samples</a></li>
            <li><a className="hover:underline" href="https://graniteinstallation.co.uk/pages/free-quotes" target="_blank" rel="noreferrer">Free quotes</a></li>
            <li><a className="hover:underline" href="tel:+447792941985">07792 941 985 — Mon to Fri, 9am to 5pm</a></li>
            <li><a className="hover:underline" href="mailto:sales@graniteinstallation.co.uk">sales@graniteinstallation.co.uk</a></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/50">Popular right now</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a className="hover:underline" href="https://graniteinstallation.co.uk/collections/quartz" target="_blank" rel="noreferrer">Quartz worktops</a></li>
            <li><a className="hover:underline" href="https://graniteinstallation.co.uk/collections/granite" target="_blank" rel="noreferrer">Granite worktops</a></li>
            <li><a className="hover:underline" href="https://graniteinstallation.co.uk/collections/porcelain" target="_blank" rel="noreferrer">Porcelain worktops</a></li>
            <li><a className="hover:underline" href="https://graniteinstallation.co.uk/collections/white" target="_blank" rel="noreferrer">White quartz worktops</a></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/50">About this page</p>
          <p className="mt-3 text-sm leading-relaxed text-white/70">
            Demonstration configurator. Stones, photos and finishes come from
            the live catalogue; prices are quoted by hand after review — never
            generated on this page.
          </p>
        </div>
      </div>
      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-white/50">
          © 2026 Granite Installation Contractors Ltd, established 2017.
        </p>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <>
      <Announcement />
      <Header />
      <main>
        <Hero />
        <section className="mx-auto max-w-6xl px-4 py-8">
          <Configurator />
        </section>
        <Trust />
      </main>
      <Footer />
    </>
  );
}
