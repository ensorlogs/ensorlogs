"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function PasskeyButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const supported =
    typeof window !== "undefined" &&
    typeof window.PublicKeyCredential !== "undefined";

  if (!supported) return null;

  async function signIn() {
    setBusy(true);
    setError(null);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPasskey();
      if (error) {
        setError(
          error.name === "NotAllowedError" || error.name === "AbortError"
            ? "Se canceló el acceso con passkey."
            : "No se pudo entrar con passkey. Usa el código por email."
        );
        return;
      }
      router.replace("/admin");
      router.refresh();
    } catch {
      setError("Passkey no disponible en este dispositivo.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div className="flex items-center gap-3 py-1">
        <span className="border-line h-0.5 flex-1 border-t-2" />
        <span className="font-term text-sm text-dim">o</span>
        <span className="border-line h-0.5 flex-1 border-t-2" />
      </div>
      <button
        type="button"
        onClick={signIn}
        disabled={busy}
        className="font-pixel pixel-border w-full bg-ink-2 px-4 py-3 text-[0.6rem] text-phosphor transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {busy ? "VERIFICANDO…" : "ENTRAR CON PASSKEY ◈"}
      </button>
      {error && <p className="font-term pt-2 text-base text-alert">{error}</p>}
    </div>
  );
}
