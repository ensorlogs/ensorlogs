import AdminShell from "@/components/admin/AdminShell";
import SupabaseNotice from "@/components/admin/SupabaseNotice";
import { isSupabaseConfigured, requireAdmin } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/admin";

type Row = {
  path: string;
  referrer: string | null;
  visitor: string | null;
  device: string | null;
  created_at: string;
};

function topN(rows: Row[], key: (r: Row) => string | null, n = 8) {
  const counts = new Map<string, number>();
  rows.forEach((r) => {
    const k = key(r);
    if (k) counts.set(k, (counts.get(k) ?? 0) + 1);
  });
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
}

async function getStats() {
  const since = new Date(Date.now() - 30 * 86400_000).toISOString();
  const { data } = await createServiceClient()
    .from("pageviews")
    .select("path,referrer,visitor,device,created_at")
    .gte("created_at", since)
    .order("created_at", { ascending: false })
    .limit(20000);
  const rows = (data ?? []) as Row[];

  const today = new Date().toISOString().slice(0, 10);
  const viewsToday = rows.filter((r) => r.created_at.startsWith(today)).length;
  const uniques30d = new Set(rows.map((r) => r.visitor).filter(Boolean)).size;
  const uniquesToday = new Set(
    rows
      .filter((r) => r.created_at.startsWith(today))
      .map((r) => r.visitor)
      .filter(Boolean)
  ).size;

  // last 14 days of traffic
  const days: { day: string; count: number }[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date(Date.now() - i * 86400_000).toISOString().slice(0, 10);
    days.push({
      day: d.slice(5),
      count: rows.filter((r) => r.created_at.startsWith(d)).length,
    });
  }
  const maxDay = Math.max(1, ...days.map((d) => d.count));

  const topPages = topN(rows, (r) => r.path);
  const topRefs = topN(
    rows.filter((r) => r.referrer && !r.referrer.includes("ensorlogs.com")),
    (r) => {
      try {
        return new URL(r.referrer!).hostname.replace(/^www\./, "");
      } catch {
        return r.referrer;
      }
    }
  );
  const devices = topN(rows, (r) => r.device);

  return { rows, days, maxDay, topPages, topRefs, devices, viewsToday, uniquesToday, uniques30d };
}

export default async function StatsPage() {
  if (!isSupabaseConfigured()) return <SupabaseNotice />;
  await requireAdmin();
  const { rows, days, maxDay, topPages, topRefs, devices, viewsToday, uniquesToday, uniques30d } =
    await getStats();

  return (
    <AdminShell>
      <h1 className="font-pixel mb-6 text-[0.7rem] text-amber">
        ESTADISTICAS.VISITAS
      </h1>

      {rows.length === 0 && (
        <p className="font-term mb-6 border-2 border-line bg-ink-2 p-3 text-lg text-dim">
          Sin datos todavía — crea la tabla{" "}
          <code className="text-phosphor">pageviews</code> con la migración
          0005 y las visitas empiezan a contarse solas.
        </p>
      )}

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["HOY", viewsToday],
          ["VISITANTES HOY", uniquesToday],
          ["VISITAS 30D", rows.length],
          ["VISITANTES 30D", uniques30d],
        ].map(([label, n]) => (
          <div key={label} className="pixel-border bg-ink-2 p-3">
            <p className="font-pixel text-[0.42rem] text-dim">{label}</p>
            <p className="font-term mt-2 text-3xl text-amber">{n}</p>
          </div>
        ))}
      </div>

      <div className="pixel-border mt-6 bg-ink-2 p-4">
        <p className="font-pixel mb-4 text-[0.5rem] text-dim">
          ÚLTIMOS 14 DÍAS
        </p>
        <div className="flex h-32 items-end gap-1.5">
          {days.map((d) => (
            <div key={d.day} className="flex flex-1 flex-col items-center gap-1">
              <span className="font-term text-[0.65rem] text-phosphor">
                {d.count > 0 ? d.count : ""}
              </span>
              <div
                className="w-full bg-phosphor/80"
                style={{
                  height: `${Math.max(2, (d.count / maxDay) * 100)}%`,
                  opacity: d.count === 0 ? 0.15 : 1,
                }}
                title={`${d.day}: ${d.count} visitas`}
              />
              <span className="font-term text-[0.55rem] text-dim">
                {d.day.slice(3)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div>
          <h2 className="font-pixel mb-3 text-[0.5rem] text-amber">
            TOP PÁGINAS
          </h2>
          <ul className="divide-y-2 divide-line">
            {topPages.map(([path, n]) => (
              <li
                key={path}
                className="font-term flex justify-between gap-2 py-1.5 text-base"
              >
                <span className="truncate text-fg">{path}</span>
                <span className="shrink-0 text-phosphor">{n}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-pixel mb-3 text-[0.5rem] text-amber">
            DE DÓNDE VIENEN
          </h2>
          <ul className="divide-y-2 divide-line">
            {topRefs.length === 0 && (
              <li className="font-term py-1.5 text-base text-dim">
                (tráfico directo)
              </li>
            )}
            {topRefs.map(([host, n]) => (
              <li
                key={host}
                className="font-term flex justify-between gap-2 py-1.5 text-base"
              >
                <span className="truncate text-fg">{host}</span>
                <span className="shrink-0 text-sky">{n}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-pixel mb-3 text-[0.5rem] text-amber">
            DISPOSITIVO
          </h2>
          <ul className="divide-y-2 divide-line">
            {devices.map(([d, n]) => (
              <li
                key={d}
                className="font-term flex justify-between gap-2 py-1.5 text-base"
              >
                <span className="text-fg">{d}</span>
                <span className="shrink-0 text-dim">
                  {n} · {Math.round((n / rows.length) * 100)}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </AdminShell>
  );
}
