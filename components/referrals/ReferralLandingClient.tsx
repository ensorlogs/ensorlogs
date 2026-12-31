"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/types";
import type { Project } from "@/data/projects";
import PixelIcon from "@/components/os/PixelIcons";
import DeviceMockup from "@/components/projects/DeviceMockup";

const WA_NUMBER = "584146702915";

type ProjectKind = "web" | "ecommerce" | "app" | "redesign";

const PROJECT_KINDS: { key: ProjectKind; es: string; en: string }[] = [
  { key: "web", es: "Página web", en: "Website" },
  { key: "ecommerce", es: "Tienda / Cotizador", en: "Store / Quote tool" },
  { key: "app", es: "App / Sistema", en: "Web App / System" },
  { key: "redesign", es: "Rediseño", en: "Redesign" },
];

export default function ReferralLandingClient({
  partnerCode,
  partnerName,
  projects,
  locale,
}: {
  partnerCode: string;
  partnerName: string;
  projects: Project[];
  locale: Locale;
}) {
  const isEn = locale === "en";
  const [kind, setKind] = useState<ProjectKind>("web");
  const [clientName, setClientName] = useState("");
  const [clientContact, setClientContact] = useState("");
  const [note, setNote] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Track 1 click per browser session
  useEffect(() => {
    const flag = `ensor:ref-click:${partnerCode}`;
    try {
      if (sessionStorage.getItem(flag)) return;
      sessionStorage.setItem(flag, "1");
    } catch {
      // continue best-effort
    }
    fetch("/api/referrals/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: partnerCode }),
    }).catch(() => {});
  }, [partnerCode]);

  const kindObj = PROJECT_KINDS.find((k) => k.key === kind) ?? PROJECT_KINDS[0];
  const kindLabel = isEn ? kindObj.en : kindObj.es;

  const waMessage = isEn
    ? `Hi Ensor, I was referred by ${partnerName} (ref:${partnerCode}). I'm interested in a ${kindLabel} and would like to book the technical analysis & quote call with the referral discount.${clientName.trim() ? ` I'm ${clientName.trim()}.` : ""}${note.trim() ? ` ${note.trim()}` : ""}`
    : `Hola Ensor, vengo referido por ${partnerName} (ref:${partnerCode}). Me interesa desarrollar una ${kindLabel} y aprovechar el descuento en la llamada técnica de análisis y presupuesto.${clientName.trim() ? ` Soy ${clientName.trim()}.` : ""}${note.trim() ? ` ${note.trim()}` : ""}`;

  const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMessage)}`;

  const handleWaClick = () => {
    if (clientName.trim() || note.trim()) {
      const payload = JSON.stringify({
        partnerCode,
        partnerName,
        clientName: clientName.trim() || (isEn ? "WhatsApp visitor" : "Visitante WhatsApp"),
        clientContact: clientContact.trim() || "WhatsApp directo",
        service: "web",
        notes: `${kindLabel} — ${note.trim() || waMessage}`,
        source: "landing",
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon(
          "/api/referrals/lead",
          new Blob([payload], { type: "application/json" })
        );
      } else {
        fetch("/api/referrals/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
        }).catch(() => {});
      }
    }
  };

  async function submitLeadForm(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!clientName.trim() || clientContact.trim().length < 4) {
      setError(
        isEn
          ? "Please enter your name and WhatsApp or email."
          : "Escribe tu nombre y tu WhatsApp o correo."
      );
      return;
    }
    setBusy(true);
    try {
      const res = await fetch("/api/referrals/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          partnerCode,
          partnerName,
          clientName: clientName.trim(),
          clientContact: clientContact.trim(),
          service: "web",
          notes: `${kindLabel}${note.trim() ? ` — ${note.trim()}` : ""}`,
          source: "landing",
          website: honeypot,
        }),
      });
      const data = (await res.json()) as { ok?: boolean };
      if (!res.ok || !data.ok) {
        setError(
          isEn
            ? "Could not send. Try WhatsApp instead."
            : "No se pudo enviar. Escríbeme directo por WhatsApp."
        );
        return;
      }
      setDone(true);
    } catch {
      setError(
        isEn ? "Connection error. Try again." : "Error de conexión. Intenta de nuevo."
      );
    } finally {
      setBusy(false);
    }
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const capabilities = isEn
    ? [
        {
          n: "01",
          title: "Websites & Landings",
          desc: "Clean, fast sites crafted to look great on phones and convert visitors into inquiries from day one.",
          bullets: ["Custom responsive design", "SEO & fast loading", "Direct WhatsApp & forms"],
        },
        {
          n: "02",
          title: "Stores & Quote Engines",
          desc: "Interactive catalogs and B2B quote builders so your clients request orders without back-and-forth.",
          bullets: ["Interactive catalogs", "Cart & quote workflows", "Multi-market ready"],
        },
        {
          n: "03",
          title: "Web Apps & Systems",
          desc: "Tailored internal tools, admin panels, CRMs and booking platforms built around how your business operates.",
          bullets: ["Admin panels & roles", "Database & APIs", "Real-time dashboards"],
        },
      ]
    : [
        {
          n: "01",
          title: "Webs y Landing Pages",
          desc: "Páginas rápidas, modernas y pensadas para que se vean impecables en móvil y conviertan visitas en clientes.",
          bullets: ["Diseño responsive a medida", "Velocidad y SEO", "WhatsApp y formularios claros"],
        },
        {
          n: "02",
          title: "Tiendas y Cotizadores",
          desc: "Catálogos interactivos y cotizadores B2B para que tus clientes armen su pedido sin idas y vueltas.",
          bullets: ["Catálogo interactivo", "Flujo de cotización / carrito", "Listo para varios mercados"],
        },
        {
          n: "03",
          title: "Apps Web y Sistemas",
          desc: "Herramientas internas, paneles admin, CRM y plataformas a medida que ordenan tu operación diaria.",
          bullets: ["Paneles admin y permisos", "Base de datos y APIs", "Métricas en tiempo real"],
        },
      ];

  const steps = isEn
    ? [
        {
          n: "01",
          badge: "REFERRAL DISCOUNT",
          title: "Technical call & analysis",
          desc: "We review your idea, business goals and scope so I can send you a clear, realistic quote.",
        },
        {
          n: "02",
          badge: "CLEAR SCOPE",
          title: "Proposal & roadmap",
          desc: "You receive screens, deliverables, timeline and fixed investment before a single line of code is written.",
        },
        {
          n: "03",
          badge: "LIVE PROGRESS",
          title: "Design & build",
          desc: "I design and build directly with you, sharing live preview links so you can test every detail.",
        },
        {
          n: "04",
          badge: "READY TO SELL",
          title: "Launch & support",
          desc: "Your site or app goes live optimized for mobile, Google and ready to receive real customers.",
        },
      ]
    : [
        {
          n: "01",
          badge: "CON DESCUENTO",
          title: "Llamada técnica de análisis",
          desc: "Escucho tu idea, revisamos qué necesitas realmente y te entrego un presupuesto claro y sin letra pequeña.",
        },
        {
          n: "02",
          badge: "ALCANCE CLARO",
          title: "Propuesta y plan",
          desc: "Definimos estructura, pantallas, tiempos exactos y entregables antes de escribir una sola línea de código.",
        },
        {
          n: "03",
          badge: "AVANCES REALES",
          title: "Diseño y desarrollo",
          desc: "Lo construyo directo contigo y te comparto un enlace de prueba para que vayas viendo y probando todo.",
        },
        {
          n: "04",
          badge: "EN PRODUCCIÓN",
          title: "Lanzamiento y soporte",
          desc: "Publicamos tu web o app optimizada para móvil, rápida en Google y lista para recibir clientes.",
        },
      ];

  return (
    <div className="w-full overflow-x-clip">
      {/* ============================================================
          BAND 1 — FULL-BLEED STORYTELLING HERO (ffstudiohtx rhythm + Ensor art)
         ============================================================ */}
      <section className="room-dark relative flex min-h-[88dvh] items-center bg-[#0b0b0f] text-[#f5f3ec]">
        {/* Background artwork: Ensor coding at his dual monitors */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/closeup-services.jpg"
          alt="Ensor desarrollando webs y apps"
          className="absolute inset-0 h-full w-full object-cover object-[74%_24%] md:object-right"
        />
        {/* Clean directional dark scrim so copy pops while Ensor stays crisp on the right */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(11,11,15,0.95) 0%, rgba(11,11,15,0.88) 44%, rgba(11,11,15,0.55) 68%, rgba(11,11,15,0.22) 100%)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,11,15,0.65) 0%, rgba(11,11,15,0.82) 55%, rgba(11,11,15,0.96) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-24 pb-16 sm:px-8">
          <div className="max-w-xl">
            {/* Subtle referral pill */}
            <div className="inline-flex items-center gap-2 border border-[#ffb000]/80 bg-[#111114]/85 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-[#4dff88]" />
              <span className="font-pixel text-[0.44rem] tracking-wider text-[#ffb000]">
                {isEn
                  ? `REFERRED BY ${partnerName.toUpperCase()}`
                  : `REFERIDO POR ${partnerName.toUpperCase()}`}
              </span>
            </div>

            <h1 className="font-pixel mt-6 text-xl leading-[1.35] text-[#f5f3ec] sm:text-3xl md:text-[2.1rem]">
              {isEn ? (
                <>
                  Webs &amp; apps{" "}
                  <span className="text-[#ffb000]">built to sell</span>.
                </>
              ) : (
                <>
                  Webs y apps{" "}
                  <span className="text-[#ffb000]">que venden por ti</span>.
                </>
              )}
            </h1>

            <p className="font-term mt-5 max-w-lg text-2xl leading-snug text-[#dedbd2]">
              {isEn
                ? "I design, code and launch your website or custom web app directly with you — no agencies, no middlemen."
                : "Diseño, programo y lanzo tu página web o aplicación a medida directo contigo — sin agencias ni intermediarios."}
            </p>

            {/* Clear referred-client perk line */}
            <div className="mt-5 inline-flex items-center gap-2.5 border-l-4 border-[#4dff88] bg-[#4dff88]/10 px-3.5 py-2">
              <span className="font-term text-lg text-[#e6ffe9]">
                {isEn
                  ? "Includes a referral discount on your technical analysis & quote call."
                  : "Por venir referido, tienes descuento en la llamada técnica de análisis y presupuesto."}
              </span>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollTo("llamada")}
                className="font-pixel cursor-pointer border-2 border-[#ffb000] bg-[#ffb000] px-5 py-3.5 text-[0.5rem] text-[#111114] shadow-[4px_4px_0_0_#000] transition-transform hover:-translate-y-0.5"
              >
                {isEn ? "BOOK TECHNICAL CALL →" : "AGENDAR LLAMADA TÉCNICA →"}
              </button>
              <button
                type="button"
                onClick={() => scrollTo("portafolio")}
                className="font-pixel cursor-pointer border-2 border-white/35 bg-[#111114]/70 px-5 py-3.5 text-[0.48rem] text-[#f5f3ec] backdrop-blur-sm transition-colors hover:border-[#ffb000] hover:text-[#ffb000]"
              >
                {isEn ? "SEE MY WORK ↓" : "VER PROYECTOS ↓"}
              </button>
            </div>

            {/* 3 crisp proof metrics */}
            <div className="mt-9 flex flex-wrap gap-8 border-t border-white/15 pt-5">
              <div>
                <p className="font-pixel text-base text-[#ffb000]">10+</p>
                <p className="font-term text-base text-[#b8b4aa]">
                  {isEn ? "years building" : "años construyendo"}
                </p>
              </div>
              <div>
                <p className="font-pixel text-base text-[#f5f3ec]">{projects.length}+</p>
                <p className="font-term text-base text-[#b8b4aa]">
                  {isEn ? "live projects" : "proyectos reales"}
                </p>
              </div>
              <div>
                <p className="font-pixel text-base text-[#4dff88]">ES / EN</p>
                <p className="font-term text-base text-[#b8b4aa]">
                  VE · DO · {isEn ? "Remote" : "Remoto"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          BAND 2 — WHAT I BUILD (Light Paper band — strictly Web & Apps)
         ============================================================ */}
      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="font-term text-lg text-[#15803d]">
          {isEn ? "> ./what-i-build" : "> ./que-construyo"}
        </p>
        <div className="mt-2 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <h2 className="font-pixel text-base leading-snug text-[#111114] sm:text-xl">
            {isEn
              ? "DIGITAL PRODUCTS MADE FOR REAL BUSINESSES"
              : "SOLUCIONES WEB Y APPS PARA NEGOCIOS REALES"}
          </h2>
          <p className="font-term max-w-md text-xl text-[#4a4842]">
            {isEn
              ? "Fast, clean and built around how your customers actually buy."
              : "Rápidas, claras y pensadas para que tus clientes entiendan y compren."}
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {capabilities.map((cap) => (
            <div
              key={cap.n}
              className="pixel-border flex flex-col bg-[#ffffff] p-6 transition-transform hover:-translate-y-0.5"
            >
              <span className="font-pixel w-fit border border-[#18181b] bg-[#ffb000] px-2.5 py-1 text-[0.44rem] text-[#111114]">
                {cap.n}
              </span>
              <h3 className="font-pixel mt-4 text-xs leading-relaxed text-[#111114]">
                {cap.title}
              </h3>
              <p className="font-term mt-2.5 text-xl leading-snug text-[#3d3c38]">
                {cap.desc}
              </p>
              <ul className="mt-5 space-y-2 border-t border-[#e5e0d4] pt-4">
                {cap.bullets.map((b) => (
                  <li
                    key={b}
                    className="font-term flex items-start gap-2 text-lg text-[#141418]"
                  >
                    <span className="font-bold text-[#15803d]">▸</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          BAND 3 — REAL PORTFOLIO (Deep Dark Band — ffstudiohtx contrast)
         ============================================================ */}
      <section
        id="portafolio"
        className="room-dark scroll-mt-12 border-y-2 border-[#18181b] bg-[#111114] text-[#f5f3ec]"
      >
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <p className="font-term text-lg text-[#4dff88]">
            {isEn ? "> ls ~/projects --featured" : "> ls ~/proyectos --destacados"}
          </p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-pixel text-base text-[#f5f3ec] sm:text-xl">
              {isEn ? "EVERYTHING HERE IS REAL WORK" : "TODO LO QUE VES AQUÍ ES REAL"}
            </h2>
            <Link
              href="/proyectos"
              className="font-term text-xl text-[#ffb000] underline decoration-dotted underline-offset-4 hover:text-[#f5f3ec]"
            >
              {isEn ? `See all (${projects.length}) →` : `Ver portafolio completo (${projects.length}) →`}
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 6).map((p, idx) => (
              <article
                key={p.slug}
                className="flex flex-col overflow-hidden border-2 border-white/15 bg-[#191a20] transition-colors hover:border-[#ffb000]"
              >
                <Link href={`/proyectos/${p.slug}`} className="block">
                  <DeviceMockup
                    src={p.image}
                    alt={p.name}
                    variant={idx % 2 === 0 ? "laptop" : "desktop"}
                    metric={p.metric?.value}
                    domain={p.url?.replace(/^https?:\/\//, "")}
                  />
                </Link>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-pixel text-[0.54rem] leading-snug text-[#f5f3ec]">
                    {p.name}
                  </h3>
                  <p className="font-term mt-1 text-base text-[#ffb000]">
                    {p.tag[locale]}
                  </p>
                  <p className="font-term mt-2 line-clamp-2 text-lg leading-snug text-[#c8c4ba]">
                    {p.summary[locale]}
                  </p>
                  <div className="mt-auto border-t border-white/10 pt-3">
                    <Link
                      href={`/proyectos/${p.slug}`}
                      className="font-pixel text-[0.42rem] text-[#4dff88] hover:underline"
                    >
                      {isEn ? "OPEN CASE STUDY →" : "VER CASO Y CAPTURAS →"}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          BAND 4 — STEP-BY-STEP PROCESS (Light Paper band)
         ============================================================ */}
      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <p className="font-term text-lg text-[#15803d]">
          {isEn ? "> cat ~/process.md" : "> cat ~/como-trabajamos.md"}
        </p>
        <h2 className="font-pixel mt-2 text-base leading-snug text-[#111114] sm:text-xl">
          {isEn ? "HOW WE BUILD IT, STEP BY STEP" : "ASÍ TRABAJAMOS, PASO A PASO"}
        </h2>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <div
              key={step.n}
              className={`flex flex-col border-2 border-[#18181b] p-5 shadow-[4px_4px_0_0_#18181b] ${
                i === 0 ? "bg-[#ffb000]/18" : "bg-[#ffffff]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-pixel text-lg text-[#111114]">
                  {step.n}
                </span>
                <span
                  className={`font-pixel border border-[#18181b] px-2 py-0.5 text-[0.38rem] ${
                    i === 0
                      ? "bg-[#16a34a] text-white"
                      : "bg-[#ece7db] text-[#111114]"
                  }`}
                >
                  {step.badge}
                </span>
              </div>
              <h3 className="font-pixel mt-4 text-[0.58rem] leading-relaxed text-[#111114]">
                {step.title}
              </h3>
              <p className="font-term mt-2 text-lg leading-snug text-[#3d3c38]">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          BAND 5 — HUMAN BRIDGE + TECHNICAL CALL CTA (Ensor w/ phone)
         ============================================================ */}
      <section
        id="llamada"
        className="room-dark relative scroll-mt-12 border-t-2 border-[#18181b] bg-[#0b0b0f] text-[#f5f3ec]"
      >
        {/* Background artwork: Ensor smiling with smartphone */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/closeup-contact.jpg"
          alt="Habla directo con Ensor"
          className="absolute inset-0 h-full w-full object-cover object-[74%_24%] md:object-right"
        />
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(11,11,15,0.97) 0%, rgba(11,11,15,0.94) 50%, rgba(11,11,15,0.62) 72%, rgba(11,11,15,0.28) 100%)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(11,11,15,0.75) 0%, rgba(11,11,15,0.92) 45%, rgba(11,11,15,0.98) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="max-w-xl space-y-5">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden border-2 border-[#ffb000]">
                <Image
                  src="/ensor-avatar.webp"
                  alt="Ensor"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-pixel text-[0.52rem] text-[#ffb000]">
                  ENSOR · ING. DE SISTEMAS
                </p>
                <p className="font-term text-lg text-[#c8c4ba]">
                  {isEn
                    ? "I design it, code it and launch it personally."
                    : "Lo diseño, lo programo y lo lanzo yo mismo."}
                </p>
              </div>
            </div>

            <h2 className="font-pixel text-base leading-relaxed text-[#f5f3ec] sm:text-xl">
              {isEn
                ? "BOOK YOUR TECHNICAL CALL"
                : "RESERVA TU LLAMADA TÉCNICA"}
            </h2>

            <p className="font-term text-xl leading-snug text-[#dedbd2]">
              {isEn
                ? `Because ${partnerName} referred you, you get a discount on the technical session where we analyze your idea and prepare your exact quote.`
                : `Por venir referido por ${partnerName}, tienes un descuento en la llamada técnica donde analizamos tu idea y te armo el presupuesto exacto.`}
            </p>

            {/* Project kind pills */}
            <div className="grid grid-cols-2 gap-2 pt-1 sm:grid-cols-4">
              {PROJECT_KINDS.map((item) => {
                const active = kind === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setKind(item.key)}
                    className={`font-term cursor-pointer border-2 px-3 py-2 text-lg transition-all ${
                      active
                        ? "border-[#ffb000] bg-[#ffb000] font-bold text-[#111114]"
                        : "border-white/25 bg-[#111114]/70 text-[#f5f3ec] hover:border-[#ffb000]"
                    }`}
                  >
                    {isEn ? item.en : item.es}
                  </button>
                );
              })}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder={isEn ? "Your name (optional)" : "Tu nombre (opcional)"}
                className="font-term w-full border-2 border-white/25 bg-[#111114]/80 px-3 py-2.5 text-lg text-[#f5f3ec] outline-none focus:border-[#ffb000] placeholder:text-[#8c8980]"
              />
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={
                  isEn
                    ? "Tell me briefly about your idea"
                    : "Cuéntame brevemente tu idea"
                }
                className="font-term w-full border-2 border-white/25 bg-[#111114]/80 px-3 py-2.5 text-lg text-[#f5f3ec] outline-none focus:border-[#ffb000] placeholder:text-[#8c8980]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWaClick}
                className="font-pixel inline-flex items-center gap-2 border-2 border-[#4dff88] bg-[#16a34a] px-6 py-4 text-[0.52rem] text-white shadow-[4px_4px_0_0_#000] transition-transform hover:-translate-y-0.5"
              >
                <PixelIcon name="phone" className="h-4 w-4" />
                <span>
                  {isEn ? "WRITE ME ON WHATSAPP →" : "ESCRIBIR POR WHATSAPP →"}
                </span>
              </a>

              <button
                type="button"
                onClick={() => setShowForm((v) => !v)}
                className="font-term cursor-pointer text-lg text-[#ffb000] underline decoration-dotted underline-offset-4 hover:text-[#f5f3ec]"
              >
                {showForm
                  ? isEn
                    ? "Hide form ▴"
                    : "Ocultar formulario ▴"
                  : isEn
                    ? "Prefer that I contact you? ▾"
                    : "¿Prefieres que te escriba? ▾"}
              </button>
            </div>

            {showForm && (
              <div className="mt-4 border-2 border-white/20 bg-[#14151b]/95 p-4">
                {done ? (
                  <p className="font-term text-xl text-[#4dff88]">
                    {isEn
                      ? `✓ Got it, ${clientName}! I'll contact you soon with your referral discount.`
                      : `✓ ¡Listo, ${clientName}! Te contacto pronto con tu descuento de referido.`}
                  </p>
                ) : (
                  <form onSubmit={submitLeadForm} className="space-y-3">
                    <input
                      type="text"
                      name="website"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      className="hidden"
                    />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <input
                        type="text"
                        required
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder={isEn ? "Your name *" : "Tu nombre *"}
                        className="font-term w-full border-2 border-white/25 bg-[#0b0b0f] px-3 py-2 text-lg text-[#f5f3ec] outline-none focus:border-[#ffb000]"
                      />
                      <input
                        type="text"
                        required
                        value={clientContact}
                        onChange={(e) => setClientContact(e.target.value)}
                        placeholder={isEn ? "WhatsApp or email *" : "WhatsApp o correo *"}
                        className="font-term w-full border-2 border-white/25 bg-[#0b0b0f] px-3 py-2 text-lg text-[#f5f3ec] outline-none focus:border-[#ffb000]"
                      />
                    </div>
                    {error && (
                      <p className="font-term text-base text-[#ff7a7a]">{error}</p>
                    )}
                    <button
                      type="submit"
                      disabled={busy}
                      className="font-pixel cursor-pointer border-2 border-[#ffb000] bg-[#ffb000] px-5 py-2.5 text-[0.46rem] text-[#111114]"
                    >
                      {busy
                        ? isEn
                          ? "SENDING…"
                          : "ENVIANDO…"
                        : isEn
                          ? "SEND →"
                          : "ENVIAR →"}
                    </button>
                  </form>
                )}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-5 border-t border-white/15 pt-4 font-term text-base text-[#9c988e]">
              <span>
                {isEn
                  ? `Referral code: ${partnerCode}`
                  : `Código de referido: ${partnerCode}`}
              </span>
              <Link
                href="/"
                className="underline decoration-dotted hover:text-[#ffb000]"
              >
                {isEn ? "Interactive Room ↗" : "Habitación interactiva ↗"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
