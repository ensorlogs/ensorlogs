"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

interface Passkey {
  id: string;
  friendly_name?: string;
  created_at: string;
  last_used_at?: string;
}

export default function PasskeyManager() {
  const [passkeys, setPasskeys] = useState<Passkey[]>([]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  const supported =
    typeof window !== "undefined" &&
    typeof window.PublicKeyCredential !== "undefined";

  const refresh = useCallback(async () => {
    const supabase = createClient();
    const { data, error } = await supabase.auth.passkey.list();
    if (!error && data) setPasskeys(data);
  }, []);

  useEffect(() => {
    if (!supported) return;
    let alive = true;
    void (async () => {
      await refresh();
      if (alive) setLoaded(true);
    })();
    return () => {
      alive = false;
    };
  }, [supported, refresh]);

  if (!supported) {
    return (
      <p className="font-term text-base text-dim">
        Este dispositivo no soporta passkeys.
      </p>
    );
  }

  async function register() {
    setBusy(true);
    setMsg(null);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.registerPasskey();
      if (error) {
        setMsg(
          error.name === "NotAllowedError" || error.name === "AbortError"
            ? "Registro cancelado."
            : `Error: ${error.message}`
        );
        return;
      }
      setMsg("Passkey registrada ✓");
      await refresh();
    } catch {
      setMsg("No se pudo registrar la passkey.");
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("¿Eliminar esta passkey?")) return;
    const supabase = createClient();
    const { error } = await supabase.auth.passkey.delete({ passkeyId: id });
    if (error) setMsg(`Error: ${error.message}`);
    else {
      setMsg("Passkey eliminada.");
      await refresh();
    }
  }

  return (
    <div className="space-y-3">
      {loaded && passkeys.length === 0 && (
        <p className="font-term text-base text-dim">
          Sin passkeys registradas. Registra una para entrar con Face ID /
          Touch ID / llave de seguridad.
        </p>
      )}
      <ul className="space-y-2">
        {passkeys.map((p) => (
          <li
            key={p.id}
            className="border-line flex items-center justify-between border px-2 py-1.5"
          >
            <span className="font-term text-base text-fg">
              ◈ {p.friendly_name ?? "Passkey"}
              <span className="ml-2 text-sm text-dim">
                {new Date(p.created_at).toLocaleDateString("es-ES")}
              </span>
            </span>
            <button
              onClick={() => remove(p.id)}
              className="font-term px-2 text-base text-alert hover:underline"
            >
              eliminar
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={register}
        disabled={busy}
        className="font-pixel pixel-border bg-ink-2 px-3 py-2 text-[0.5rem] text-phosphor transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {busy ? "REGISTRANDO…" : "+ REGISTRAR PASSKEY"}
      </button>
      {msg && <p className="font-term text-base text-dim">{msg}</p>}
    </div>
  );
}
