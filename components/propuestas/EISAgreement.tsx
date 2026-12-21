"use client";

import Link from "next/link";
import { useRef, useState } from "react";

const CONTRACT_SECTIONS: { h: string; body: React.ReactNode }[] = [
  {
    h: "1. Partes",
    body: (
      <>
        <p>
          <b>EL CONTRATISTA:</b> Grupo Snap Publicidad 11, SRL, sociedad comercial
          registrada en la República Dominicana, <b>RNC 131178081</b>, representada
          por <b>Ensor Sanchez</b>, CEO, con correos ensor@gruposnap.com y
          ensorlogs@gmail.com, y marca de desarrollo EnsorLogs (ensorlogs.com) —
          en adelante <b>&quot;el Contratista&quot;</b>.
        </p>
        <p>
          <b>EL CLIENTE:</b> Energy Injection Systems, LLC, con domicilio en 30025
          FM 529, Brookshire, TX 77423, Estados Unidos, representada por{" "}
          <b>Sr. Jaime Ibarra</b> — ja@eisystems-llc.com — en adelante{" "}
          <b>&quot;el Cliente&quot;</b>.
        </p>
      </>
    ),
  },
  {
    h: "2. Objeto",
    body: (
      <p>
        El Contratista se compromete a diseñar y desarrollar una plataforma web
        comercial para el Cliente, conforme a la propuesta publicada en{" "}
        ensorlogs.com/propuestas/energy-injection-systems,
        que incluye como mínimo las secciones y funcionalidades descritas en el
        Alcance de la Fase 1.
      </p>
    ),
  },
  {
    h: "3. Alcance — Fase 1 · Plataforma completa ($2,200 USD)",
    body: (
      <ul>
        <li>Diseño web basado en las referencias enviadas por el Cliente, modernizado, con todas las secciones solicitadas.</li>
        <li>Vectorización del logotipo del Cliente incluida.</li>
        <li>Textos y copywriting comercial incluidos.</li>
        <li>Sitio rápido (&lt;2s de carga) y 100% adaptable a móviles, tablets y escritorio.</li>
        <li>Portada con marca y propuesta de valor.</li>
        <li>Catálogo de equipos con fotos y especificaciones.</li>
        <li>Cotizador interactivo con captura de datos (nombre, empresa, email, teléfono y requerimiento).</li>
        <li>Panel de control con acceso privado para editar blog y cotizaciones; cotizaciones recibidas centralizadas con datos del cliente.</li>
        <li>Páginas de servicio, Nosotros con fotos y mapa de ubicación.</li>
        <li>Blog técnico con las primeras 3 publicaciones optimizadas incluidas.</li>
        <li>Email marketing y captación de correos; envíos de campañas desde el mismo panel.</li>
        <li>Google Reviews e invitación a clientes para dejar reseñas.</li>
        <li>Asistente de preguntas frecuentes 24/7.</li>
        <li>Multiidioma, aviso de cookies, política de privacidad y términos.</li>
        <li>Código fuente entregado en repositorio privado a nombre del Cliente, con todos los accesos importantes.</li>
      </ul>
    ),
  },
  {
    h: "4. Alcance — Fase 2 · CRM ($800 USD) · Opcional",
    body: (
      <>
        <p><i>Fase opcional a discutirse con el Cliente posteriormente, una vez completada la Fase 1.</i></p>
        <ul>
          <li>Gestión de cotizaciones con estados y pipeline comercial.</li>
          <li>Seguimiento del cliente y su pedido; historial comercial completo en el mismo panel.</li>
          <li>Mejoras avanzadas del asistente.</li>
        </ul>
      </>
    ),
  },
  {
    h: "5. Precio y forma de pago",
    body: (
      <ul>
        <li><b>Fase 1:</b> $2,200 USD — <b>70% al inicio</b> para comenzar el desarrollo y <b>30% contra entrega</b>, antes de la publicación final.</li>
        <li><b>Fase 2 (opcional):</b> $800 USD — mismo esquema de pago.</li>
        <li><b>Método de pago:</b> Zelle a ensorsanchezs@gmail.com — cuenta Bank of America.</li>
        <li><b>Facturación:</b> emisión de factura desde Punta Cana, República Dominicana, Grupo Snap Publicidad 11, SRL — RNC 131178081.</li>
      </ul>
    ),
  },
  {
    h: "6. Alojamiento y mantenimiento",
    body: (
      <ul>
        <li>El primer año de hosting profesional está <b>incluido</b>; a partir del segundo año: <b>$20 USD/mes</b>.</li>
        <li>El mantenimiento del primer año incluye <b>seguridad y rendimiento continuo</b>.</li>
        <li>Las publicaciones adicionales del blog se acuerdan dentro del mantenimiento adicional o se publican desde el panel.</li>
        <li>Nuevas secciones o ampliaciones mayores se cotizan por separado y se aprueban <b>antes</b> de ejecutarse.</li>
      </ul>
    ),
  },
  {
    h: "7. Diseño y materiales del Cliente",
    body: (
      <p>
        El diseño se basará en las referencias visuales que el Cliente envíe,
        modernizado profesionalmente e incluyendo todas las secciones que el
        Cliente solicite. Al concretarse el acuerdo, el Cliente podrá enviar toda
        la información, fotos y materiales adicionales necesarios; el Contratista
        no es responsable por demoras derivadas de material incompleto o tardío.
      </p>
    ),
  },
  {
    h: "8. Propiedad intelectual y código fuente",
    body: (
      <p>
        Todo el código fuente del proyecto será entregado al Cliente en un{" "}
        <b>repositorio privado a su nombre</b>, junto con los accesos importantes.
        El contenido, textos, imágenes y datos del sitio pertenecerán al Cliente.
        El Contratista conserva los derechos sobre herramientas, métodos y
        componentes genéricos reutilizables ajenos al proyecto específico.
      </p>
    ),
  },
  {
    h: "9. Confidencialidad",
    body: (
      <p>
        Todo material, información, credenciales de acceso y datos del Cliente a
        los que el Contratista tenga acceso durante el proyecto son{" "}
        <b>estrictamente confidenciales</b>. El Contratista no divulgará,
        compartirá ni usará dicha información para fines distintos al cumplimiento
        de este acuerdo, y la protegerá con medidas razonables de seguridad.
      </p>
    ),
  },
  {
    h: "10. Revisiones y aceptación",
    body: (
      <p>
        El trabajo se entrega por fases con avances visibles. Cada fase requiere
        la aprobación del Cliente antes de continuar. Los cambios fuera del
        alcance descrito se cotizan por separado.
      </p>
    ),
  },
  {
    h: "11. Terminación",
    body: (
      <p>
        Cualquiera de las partes puede terminar el acuerdo con aviso previo por
        escrito. En caso de terminación, el Cliente pagará el trabajo realizado
        hasta esa fecha y el Contratista entregará el avance del proyecto.
      </p>
    ),
  },
  {
    h: "12. Aceptación y firma electrónica",
    body: (
      <p>
        Las partes acuerdan que la firma electrónica, el marcado de aceptación y
        el envío del documento firmado por correo electrónico tienen la misma
        validez que la firma manuscrita. Al completar sus datos y estampar su
        firma, el Cliente declara haber leído, entendido y aceptado todos los
        términos de este acuerdo, incluyendo el compromiso de pago establecido.
      </p>
    ),
  },
];

export function EISAgreement() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [hasSig, setHasSig] = useState(false);
  const [sigUrl, setSigUrl] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current!;
    const r = c.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * c.width,
      y: ((e.clientY - r.top) / r.height) * c.height,
    };
  };

  const start = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current!;
    const ctx = c.getContext("2d")!;
    drawing.current = true;
    c.setPointerCapture(e.pointerId);
    const p = pos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  };

  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const c = canvasRef.current!;
    const ctx = c.getContext("2d")!;
    const p = pos(e);
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#1f2733";
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    if (!hasSig) setHasSig(true);
  };

  const end = () => {
    if (!drawing.current) return;
    drawing.current = false;
    setSigUrl(canvasRef.current!.toDataURL("image/png"));
  };

  const clearSig = () => {
    const c = canvasRef.current!;
    c.getContext("2d")!.clearRect(0, 0, c.width, c.height);
    setHasSig(false);
    setSigUrl(null);
  };

  const valid =
    name.trim().length >= 2 &&
    /.+@.+\..+/.test(email) &&
    phone.trim().length >= 5 &&
    hasSig &&
    accepted;

  const submit = async () => {
    if (!valid || status === "sending") return;
    setStatus("sending");
    try {
      const res = await fetch("/api/propuestas/eis-sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          proposal: "Energy Injection Systems — Acuerdo de trabajo",
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: "Energy Injection Systems, LLC",
          signature: sigUrl,
          acceptedAt: accepted ? new Date().toISOString() : undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.pdf) {
        // auto-download the signed PDF
        const bytes = Uint8Array.from(atob(data.pdf), (c) => c.charCodeAt(0));
        const blob = new Blob([bytes], { type: "application/pdf" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Acuerdo-Firmado-Energy-Injection-Systems.pdf";
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      }
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="eis-ag">
      <header className="eis-ag-head">
        <div className="eis-ag-head-top">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ensor-logo.png" alt="EnsorLogs" className="eis-ag-logo" />
          <span className="eis-ag-sep" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/propuestas/ensor/snap-logo.png" alt="Grupo Snap Publicidad 11, SRL" className="eis-ag-logo eis-ag-logo--snap" />
        </div>
        <p className="eis-ag-brand">EnsorLogs · Grupo Snap Publicidad 11, SRL</p>
        <h1>Acuerdo de Trabajo — Desarrollo de Plataforma Web</h1>
        <p className="eis-ag-ref">
          Propuesta:{" "}
          <Link href="/propuestas/energy-injection-systems">
            ensorlogs.com/propuestas/energy-injection-systems
          </Link>{" "}
          · Fecha: 21 de diciembre de 2026
        </p>
      </header>

      <article className="eis-ag-doc">
        {CONTRACT_SECTIONS.map((s) => (
          <section key={s.h} className="eis-ag-sec">
            <h2>{s.h}</h2>
            {s.body}
          </section>
        ))}

        <section className="eis-ag-sec">
          <h2>Firmas</h2>
          <div className="eis-ag-sig-grid">
            <div className="eis-ag-sig-box">
              <h3>Por el Contratista — ya firmado</h3>
              <div className="eis-ag-pre">
                <span><b>Ensor Sanchez</b> — CEO</span>
                <span>Grupo Snap Publicidad 11, SRL</span>
                <span>RNC: 131178081 · República Dominicana</span>
                <span>ensor@gruposnap.com</span>
                <span>ensorlogs@gmail.com · ensorlogs.com</span>
                <span>Fecha: 21 de diciembre de 2026</span>
              </div>
              <div className="eis-ag-stamp">FIRMADO</div>
            </div>
            <div className="eis-ag-sig-box eis-ag-sig-box--client">
              <h3>Por el Cliente — completar y firmar</h3>
              <div className="eis-ag-fields">
                <label>
                  <span>Nombre completo</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nombre y apellido"
                    autoComplete="name"
                  />
                </label>
                <label>
                  <span>Correo electrónico</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="correo@empresa.com"
                    autoComplete="email"
                  />
                </label>
                <label>
                  <span>Teléfono</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 ..."
                    autoComplete="tel"
                  />
                </label>
              </div>
              <div className="eis-ag-canvas-wrap">
                <span className="eis-ag-canvas-label">Firma (dibujar con el mouse o el dedo)</span>
                <canvas
                  ref={canvasRef}
                  className="eis-ag-canvas"
                  width={560}
                  height={160}
                  onPointerDown={start}
                  onPointerMove={move}
                  onPointerUp={end}
                  onPointerLeave={end}
                />
                {sigUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={sigUrl} alt="Firma" className="eis-ag-sig-preview" />
                )}
                <button type="button" className="eis-ag-clear" onClick={clearSig}>
                  Limpiar firma
                </button>
              </div>
            </div>
          </div>
          <p className="eis-ag-accept">
            Al completar nombre, correo, teléfono y firma, el Cliente acepta todos
            los términos y condiciones de este acuerdo, incluyendo el compromiso
            de pago establecido.
          </p>
          <label className="eis-ag-check">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
            />
            <span>
              <b>Acepto los términos y condiciones del acuerdo</b> — he leído y
              acepto el alcance, los precios, la forma de pago (70% inicio / 30%
              contra entrega), la confidencialidad y todas las cláusulas del
              documento.
            </span>
          </label>
        </section>
      </article>

      <div className="eis-ag-actions no-print">
        <button
          type="button"
          className="eis-ag-submit"
          onClick={submit}
          disabled={!valid || status === "sending"}
        >
          {status === "sending"
            ? "Enviando…"
            : "✓ Firmar y enviar acuerdo"}
        </button>
        <p className="eis-ag-hint">
          Completa nombre, correo, teléfono, firma y marca la casilla de
          aceptación para habilitar el envío.
        </p>
        <Link className="eis-btn" href="/propuestas/energy-injection-systems">
          ← Volver a la propuesta
        </Link>
      </div>
      {status === "sent" && (
        <p className="eis-ag-status eis-ag-status--ok no-print">
          ✓ Acuerdo firmado — tu copia en PDF se está descargando y ya enviamos una copia a EnsorLogs. Gracias.
        </p>
      )}
      {status === "error" && (
        <p className="eis-ag-status eis-ag-status--err no-print">
          No se pudo enviar la copia. Inténtalo de nuevo o escríbenos a ensorlogs@gmail.com.
        </p>
      )}

      <footer className="eis-ag-foot no-print">
        Documento generado por EnsorLogs — ensorlogs.com · Grupo Snap Publicidad 11, SRL · RNC 131178081
      </footer>
    </div>
  );
}
