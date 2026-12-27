"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import ContactForm from "@/components/contact/ContactForm";
import NewsletterForm from "@/components/newsletter/NewsletterForm";
import PixelIcon, { type PixelIconName } from "@/components/os/PixelIcons";

const WA_NUMBER = "584146702915";

type TopicKey = "web" | "ia" | "domotica" | "infra" | "eventos";

const QUICK_TOPICS: { key: TopicKey; icon: PixelIconName }[] = [
  { key: "web", icon: "web" },
  { key: "ia", icon: "ia" },
  { key: "domotica", icon: "iot" },
  { key: "infra", icon: "infra" },
  { key: "eventos", icon: "eventos" },
];

export default function HomeContactSection() {
  const t = useTranslations("home_contact");
  const th = useTranslations("hotspots.newsletter");
  const [topic, setTopic] = useState<TopicKey>("web");
  const [note, setNote] = useState("");
  const [showForm, setShowForm] = useState(false);

  // Sync selected topic when coming from "Solicitar este servicio →" in ServicesShowcase
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail === "ia") setTopic("ia");
      else if (detail === "domotica") setTopic("domotica");
      else if (detail === "apps") setTopic("infra");
      else setTopic("web");
    };
    window.addEventListener("ensor:select-service", handler);
    return () => window.removeEventListener("ensor:select-service", handler);
  }, []);

  const baseMsg = t(`wa_topics.${topic}_msg`);
  const finalMsg = note.trim() ? `${baseMsg} ${note.trim()}` : baseMsg;
  const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(finalMsg)}`;

  return (
    <section
      id="contacto"
      className="relative mx-auto w-full max-w-5xl scroll-mt-16 px-4 pb-16 pt-10 sm:pt-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.4 }}
      >
        <p className="font-term text-phosphor">{t("kicker")}</p>
        <h2 className="font-pixel mt-2 text-sm text-amber sm:text-lg">
          {t("title")}
        </h2>
        <p className="font-term mt-2 max-w-2xl text-xl text-dim">
          {t("subtitle")}
        </p>

        {/* Simple, direct WhatsApp selector (no raw phone number exposed) */}
        <div className="pixel-border-amber mt-7 bg-panel/95">
          <div className="retro-titlebar flex items-center justify-between px-4 py-2">
            <span>CONTACT.DIRECT</span>
            <span className="text-[0.46rem]">● WHATSAPP</span>
          </div>

          <div className="p-5 sm:p-7">
            <p className="font-pixel mb-3 text-[0.46rem] text-dim">
              {t("wa_quick_label")}
            </p>

            {/* Selectable topic pills */}
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              {QUICK_TOPICS.map((item) => {
                const active = topic === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setTopic(item.key)}
                    className={`font-term flex cursor-pointer items-center justify-center gap-1.5 border-2 px-3 py-2.5 text-lg transition-all ${
                      active
                        ? "border-[#18181b] bg-amber text-ink shadow-[3px_3px_0_0_#18181b]"
                        : "border-line bg-ink-2 text-fg hover:border-line-2"
                    }`}
                  >
                    <PixelIcon name={item.icon} className="h-4 w-4 shrink-0" />
                    <span>{t(`wa_topics.${item.key}`)}</span>
                  </button>
                );
              })}
            </div>

            {/* Optional quick detail + live message preview + WhatsApp CTA */}
            <div className="mt-5 grid gap-3 sm:grid-cols-12 sm:items-end">
              <div className="sm:col-span-7">
                <label className="font-term block text-base text-dim">
                  {t("wa_note_label")}
                  <input
                    type="text"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={t("wa_note_placeholder")}
                    className="font-term mt-1 w-full border-2 border-line bg-ink-2 px-3 py-2 text-lg text-fg outline-none focus:border-line-2 placeholder:text-dim/60"
                  />
                </label>
                <p className="font-term mt-2 text-sm text-dim">
                  <span className="text-phosphor">▸</span> {finalMsg}
                </p>
              </div>

              <div className="sm:col-span-5 sm:flex sm:justify-end">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-pixel block w-full border-2 border-[#18181b] bg-[#16a34a] px-5 py-3.5 text-center text-[0.52rem] text-white shadow-[4px_4px_0_0_#18181b] transition-transform hover:-translate-y-0.5 sm:w-auto"
                >
                  💬 {t("wa_cta")} →
                </a>
              </div>
            </div>

            {/* Secondary: toggleable email form + quick links */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <button
                type="button"
                onClick={() => setShowForm((v) => !v)}
                className="font-term cursor-pointer text-lg text-amber underline decoration-dotted underline-offset-4 hover:text-amber-soft"
              >
                {showForm ? t("hide_form") : t("show_form")}
              </button>

              <div className="flex flex-wrap gap-2">
                <Link
                  href="/experiencia"
                  className="font-pixel border border-line-2 bg-ink-2 px-2.5 py-1.5 text-[0.42rem] text-fg hover:border-amber hover:text-amber"
                >
                  {t("link_exp")}
                </Link>
                <Link
                  href="/eventos"
                  className="font-pixel border border-line-2 bg-ink-2 px-2.5 py-1.5 text-[0.42rem] text-fg hover:border-amber hover:text-amber"
                >
                  {t("link_events")}
                </Link>
                <Link
                  href="/preguntas"
                  className="font-pixel border border-line-2 bg-ink-2 px-2.5 py-1.5 text-[0.42rem] text-fg hover:border-amber hover:text-amber"
                >
                  {t("link_faq")}
                </Link>
              </div>
            </div>

            {showForm && (
              <div className="mt-5 border-t border-line pt-5">
                <ContactForm />
              </div>
            )}
          </div>
        </div>

        {/* Inline Newsletter Bar */}
        <div
          id="newsletter"
          className="pixel-border mt-6 scroll-mt-20 bg-ink-2/95 p-5 sm:flex sm:items-center sm:justify-between sm:gap-6"
        >
          <div className="mb-4 sm:mb-0 sm:max-w-md">
            <p className="font-pixel text-[0.52rem] text-amber">
              NEWSLETTER.EXE
            </p>
            <p className="font-term mt-1.5 text-lg leading-snug text-dim">
              {th("body")}
            </p>
          </div>
          <div className="w-full sm:max-w-md">
            <NewsletterForm />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
