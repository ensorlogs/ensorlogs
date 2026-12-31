import Link from "next/link";
import AdminShell from "@/components/admin/AdminShell";
import SupabaseNotice from "@/components/admin/SupabaseNotice";
import WindowFrame from "@/components/os/WindowFrame";
import { isSupabaseConfigured, requireAdmin } from "@/lib/supabase/server";
import {
  deleteReferralLead,
  deleteReferralPartner,
  updateReferralLead,
  updateReferralPartner,
} from "../actions";
import type { ReferralLeadRow, ReferralPartnerRow } from "@/lib/types";

const STATUS_META: Record<
  ReferralLeadRow["status"],
  { label: string; cls: string }
> = {
  new: { label: "nuevo", cls: "border-amber text-amber" },
  contacted: { label: "contactado", cls: "border-sky text-sky" },
  quoted: { label: "cotizado", cls: "border-sky text-sky" },
  closed: { label: "cerrado", cls: "border-phosphor text-phosphor" },
  paid: { label: "pagado", cls: "border-phosphor bg-phosphor/15 text-phosphor" },
  lost: { label: "perdido", cls: "border-line text-dim" },
};

function phoneDigits(raw: string): string {
  return raw.replace(/\D+/g, "");
}

export default async function ReferidosAdminPage() {
  if (!isSupabaseConfigured()) return <SupabaseNotice />;

  const supabase = await requireAdmin();
  const [{ data: partnersData }, { data: leadsData }] = await Promise.all([
    supabase
      .from("referral_partners")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("referral_leads")
      .select("*")
      .order("created_at", { ascending: false }),
  ]);

  const partners = (partnersData ?? []) as ReferralPartnerRow[];
  const leads = (leadsData ?? []) as ReferralLeadRow[];

  const totalClicks = partners.reduce((acc, p) => acc + (p.clicks ?? 0), 0);
  const totalCommissionClosed = leads
    .filter((l) => l.status === "closed" || l.status === "paid")
    .reduce((acc, l) => acc + Number(l.commission_amount_usd ?? 0), 0);
  const totalCommissionPaid = leads
    .filter((l) => l.status === "paid")
    .reduce((acc, l) => acc + Number(l.commission_amount_usd ?? 0), 0);

  const leadsByPartner = new Map<string, number>();
  for (const l of leads) {
    leadsByPartner.set(
      l.partner_id,
      (leadsByPartner.get(l.partner_id) ?? 0) + 1
    );
  }

  return (
    <AdminShell>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-pixel text-[0.7rem] text-amber">REFERIDOS</h1>
        <Link
          href="/referidos"
          target="_blank"
          className="font-term text-lg text-phosphor underline decoration-dotted"
        >
          Ver página pública /referidos ↗
        </Link>
      </div>

      {/* KPI Summary Cards */}
      <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <WindowFrame title="SOCIOS">
          <p className="font-term text-4xl text-fg">{partners.length}</p>
          <p className="font-term text-base text-dim">enlaces activos/creados</p>
        </WindowFrame>
        <WindowFrame title="CLICS" accent="phosphor">
          <p className="font-term text-4xl text-fg">{totalClicks}</p>
          <p className="font-term text-base text-dim">visitas vía /r/codigo</p>
        </WindowFrame>
        <WindowFrame title="LEADS">
          <p className="font-term text-4xl text-fg">{leads.length}</p>
          <p className="font-term text-base text-dim">clientes referidos</p>
        </WindowFrame>
        <WindowFrame title="COMISIONES" accent="phosphor">
          <p className="font-term text-4xl text-phosphor">
            ${totalCommissionClosed.toFixed(0)}
          </p>
          <p className="font-term text-base text-dim">
            ${totalCommissionPaid.toFixed(0)} pagados
          </p>
        </WindowFrame>
      </div>

      {/* Referral Leads */}
      <section className="mb-10">
        <h2 className="font-pixel mb-4 text-[0.58rem] text-amber">
          LEADS REFERIDOS ({leads.length})
        </h2>

        {leads.length === 0 ? (
          <p className="font-term pixel-border bg-panel p-5 text-xl text-dim">
            Sin clientes referidos todavía. Comparte /referidos con amigos y
            familiares para empezar.
          </p>
        ) : (
          <ul className="space-y-4">
            {leads.map((lead) => {
              const digits = phoneDigits(lead.client_contact);
              const waHref =
                digits.length >= 7 && !lead.client_contact.includes("@")
                  ? `https://wa.me/${digits}?text=${encodeURIComponent(
                      `Hola ${lead.client_name}, soy Ensor (te escribo por la recomendación de ${lead.partner_code}).`
                    )}`
                  : null;
              const statusMeta = STATUS_META[lead.status];

              return (
                <li key={lead.id} className="pixel-border bg-panel p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-term text-xl text-fg">
                        {lead.client_name}
                        <span className="ml-2 text-base text-amber">
                          @{lead.partner_code}
                        </span>
                        <span className="ml-2 text-sm text-dim">
                          {new Date(lead.created_at).toLocaleDateString("es-VE")}
                        </span>
                      </p>
                      <p className="font-term text-base text-dim">
                        {lead.client_contact} ·{" "}
                        <span className="text-amber">{lead.service}</span> ·{" "}
                        <span className="text-phosphor">{lead.source}</span>
                      </p>
                      {lead.notes && (
                        <p className="font-term mt-2 text-lg text-fg/85">
                          {lead.notes}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`font-term border px-2 py-0.5 text-sm ${statusMeta.cls}`}
                      >
                        {statusMeta.label}
                      </span>
                      {waHref && (
                        <a
                          href={waHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-term border border-phosphor px-2.5 py-0.5 text-base text-phosphor hover:bg-phosphor hover:text-ink"
                        >
                          WhatsApp ↗
                        </a>
                      )}
                      <form action={deleteReferralLead}>
                        <input type="hidden" name="id" value={lead.id} />
                        <button className="font-term cursor-pointer px-2 text-base text-alert hover:underline">
                          Borrar
                        </button>
                      </form>
                    </div>
                  </div>

                  {/* Update status, deal amount & % commission */}
                  <form
                    action={updateReferralLead}
                    className="border-line mt-3 flex flex-wrap items-end gap-3 border-t pt-3"
                  >
                    <input type="hidden" name="id" value={lead.id} />
                    <label className="font-term block text-sm text-dim">
                      Estado
                      <select
                        name="status"
                        defaultValue={lead.status}
                        className="border-line bg-ink-2 mt-0.5 block border px-2 py-1 text-base text-fg"
                      >
                        <option value="new">nuevo</option>
                        <option value="contacted">contactado</option>
                        <option value="quoted">cotizado</option>
                        <option value="closed">cerrado</option>
                        <option value="paid">pagado</option>
                        <option value="lost">perdido</option>
                      </select>
                    </label>

                    <label className="font-term block text-sm text-dim">
                      Monto cierre USD
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        name="deal_amount_usd"
                        defaultValue={lead.deal_amount_usd ?? ""}
                        placeholder="0.00"
                        className="border-line bg-ink-2 mt-0.5 block w-28 border px-2 py-1 text-base text-fg"
                      />
                    </label>

                    <label className="font-term block text-sm text-dim">
                      % Comisión
                      <input
                        type="number"
                        step="0.5"
                        min="0"
                        max="50"
                        name="commission_pct"
                        defaultValue={lead.commission_pct ?? 10}
                        className="border-line bg-ink-2 mt-0.5 block w-20 border px-2 py-1 text-base text-fg"
                      />
                    </label>

                    <div className="font-term px-2 py-1 text-base text-phosphor">
                      Pago:{" "}
                      {lead.commission_amount_usd !== null
                        ? `$${Number(lead.commission_amount_usd).toFixed(2)}`
                        : "—"}
                    </div>

                    <button
                      type="submit"
                      className="font-pixel cursor-pointer border-2 border-amber bg-amber px-3 py-1.5 text-[0.42rem] text-ink"
                    >
                      GUARDAR
                    </button>
                  </form>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Referral Partners */}
      <section>
        <h2 className="font-pixel mb-4 text-[0.58rem] text-phosphor">
          SOCIOS / REFERIDORES ({partners.length})
        </h2>

        {partners.length === 0 ? (
          <p className="font-term pixel-border bg-panel p-5 text-xl text-dim">
            Aún no hay socios registrados.
          </p>
        ) : (
          <ul className="space-y-3">
            {partners.map((p) => (
              <li key={p.id} className="pixel-border bg-panel p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-term text-xl text-fg">
                      {p.name}{" "}
                      <Link
                        href={`/r/${p.code}`}
                        target="_blank"
                        className="text-base text-amber underline decoration-dotted"
                      >
                        /r/{p.code} ↗
                      </Link>
                    </p>
                    <p className="font-term text-base text-dim">
                      {p.phone ?? "Sin teléfono"}
                      {p.email ? ` · ${p.email}` : ""}
                      {p.payout_method ? ` · ${p.payout_method}` : ""}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <span className="font-term text-lg text-sky">
                      {p.clicks} clics
                    </span>
                    <span className="font-term text-lg text-phosphor">
                      {leadsByPartner.get(p.id) ?? 0} leads
                    </span>

                    <form
                      action={updateReferralPartner}
                      className="flex items-center gap-2"
                    >
                      <input type="hidden" name="id" value={p.id} />
                      <input
                        type="number"
                        step="0.5"
                        min="0"
                        max="50"
                        name="commission_pct"
                        defaultValue={p.commission_pct}
                        aria-label="Comisión %"
                        className="border-line bg-ink-2 font-term w-16 border px-2 py-1 text-base text-fg"
                      />
                      <span className="font-term text-sm text-dim">%</span>
                      <label className="font-term flex items-center gap-1 text-sm text-fg">
                        <input
                          type="checkbox"
                          name="active"
                          defaultChecked={p.active}
                        />
                        activo
                      </label>
                      <button
                        type="submit"
                        className="font-pixel cursor-pointer border border-amber px-2 py-1 text-[0.38rem] text-amber hover:bg-amber hover:text-ink"
                      >
                        OK
                      </button>
                    </form>

                    <form action={deleteReferralPartner}>
                      <input type="hidden" name="id" value={p.id} />
                      <button className="font-term cursor-pointer text-base text-alert hover:underline">
                        Borrar
                      </button>
                    </form>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </AdminShell>
  );
}
