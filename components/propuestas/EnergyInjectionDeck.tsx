"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Lang = "es" | "en";

/* ============================================================
   CONTENIDO — ES / EN
   ============================================================ */

const TXT = {
  es: {
    slides: [
      "Portada",
      "Diagnóstico",
      "Presencia digital",
      "Propuesta de valor",
      "Propuesta de diseño",
      "Inversión",
      "Cierre",
    ],
    nav: {
      prev: "← Anterior",
      next: "Siguiente →",
      exportPdf: "Exportar PDF",
      prevAria: "Anterior",
      nextAria: "Siguiente",
      gotoAria: "Ir a slide",
    },
    brandSub: "Propuesta · Energy Injection Systems, LLC",
    bubble: "¿Interesado? Escríbeme — agendemos 30 min",
    footerClient: "Energy Injection Systems, LLC — Brookshire, TX",
    footerBy: "Preparado por EnsorLogs",
    kicker: "Propuesta",
    confidential: "Confidencial — solo para Energy Injection Systems",
    cover: {
      tag: "Propuesta comercial · Confidencial · Diciembre 2026",
      h1: "Una web que fortalece su marca y convierte visitas en ventas",
      sub: "Energy Injection Systems, LLC — una marca de larga trayectoria en equipos de inyección y tanques. Le proponemos una presencia digital a la altura de su historia: más visible, más confiable y diseñada para generar ventas — Brookshire, Texas.",
      site: "Sitio:",
      preparedBy: "Preparado por:",
      caption: "Fabricación propia",
    },
    diag: {
      h2: "Diagnóstico: qué está frenando oportunidades",
      sub: "Auditoría del sitio actual — cada punto marcado con evidencia visual.",
      lose: "Cada mes sin cambiar: más prospectos que llegan y se van con la competencia — sin que usted llegue a enterarse.",
      issueOf: "Problema",
      of: "de",
      consequence: "Consecuencia:",
    },
    presence: {
      h2: "Presencia digital & oportunidad",
      sub: "La base existe — hay margen claro para convertirla en canal comercial.",
      cards: [
        {
          tag: "Google Business Profile",
          img: "/propuestas/eis/social-google.png",
          alt: "Ficha de Google Business de Energy Injection Systems",
          h3: "Calificación 5.0 · solo 2 reseñas",
          p: "30025 FM 529, Brookshire, TX 77423 · +1 832-971-5188. Buena calificación pero poca tracción: gran oportunidad con mejores fotos, categorías precisas y publicaciones regulares.",
        },
        {
          tag: "LinkedIn",
          img: "/propuestas/eis/social-linkedin.png",
          alt: "Página de LinkedIn de Energy Injection Systems",
          h3: "68 seguidores · presentación genérica",
          p: "Único canal social visible — y la página principal ni siquiera enlaza a él. Perfil mejorable: propuesta de valor clara, casos y contenido técnico orientado a decisores industriales.",
        },
        {
          tag: "Alcance internacional",
          img: "/propuestas/eis/social-idioma.png",
          alt: "Sitio actual solo disponible en inglés",
          h3: "Hoy solo en inglés",
          p: "Sin marcas de idioma alterno ni estructura multiidioma: los compradores que no leen inglés no pueden ni entender ni contactar la oferta. Nuevos mercados bloqueados.",
          accent: true,
        },
      ],
    },
    wire: {
      h2: "Propuesta de valor: la nueva plataforma",
      sub: "Cada módulo de la maqueta trae beneficios concretos — avanza solo o selecciónelos para verlos en detalle.",
      includesTitle: "Qué incluye",
      alsoLabel: "También incluido",
      integLabel: "Integraciones preparadas",

      included: [
        "Multiidioma",
        "Monitoreo y respaldos",
        "Mantenimiento continuo",
        "Preparado para redes sociales",
        "Código entregado en repositorio privado",
      ],
    },
    design: {
      h2: "Propuesta de diseño — cómo se vería",
      sub: "Wireframe completo de la página principal en tres dispositivos. Cada sección responde a un problema real detectado en la auditoría: conversión, confianza y SEO.",
      cap: "Vista previa del diseño propuesto — contenido real de EIS, estructura nueva",
    },
    invest: {
      h2: "Inversión por fases & esquema de pago",
      p1tag: "Fase 1 · plataforma completa",
      p1title: "Nueva plataforma comercial",
      p1price: "$1,950",
      p1note: "Todo lo necesario para verse profesional, captar clientes y gestionarlo usted mismo:",
      p1list: [
        "Sitio rápido (<2s) y 100% adaptable a móviles",
        "Portada con marca y propuesta de valor",
        "Catálogo de equipos con fotos y especificaciones",
        "Cotizador interactivo con captura de datos",
        "Panel de control propio (catálogo, páginas, blog)",
        "Gestión de cotizaciones con estados",
        "Páginas de servicio + Nosotros con fotos + mapa",
        "Blog técnico con primeras publicaciones incluidas",
        "Email marketing y captación de correos",
        "Google Reviews e invitación a clientes",
        "Asistente de preguntas frecuentes 24/7",
        "Multiidioma, cookies, privacidad y términos",
      ],
      p2tag: "Fase 2 · CRM",
      p2title: "CRM & Seguimiento de Clientes",
      p2price: "$800",
      p2list: [
        "Seguimiento del cliente y su pedido",
        "Historial comercial en el mismo panel",
        "Mejoras avanzadas del asistente",
      ],
      p2note: "Se implementa sobre el mismo panel después de la Fase 1.",
      notes: [
        { b: "Forma de pago por fase:", t: "60% al inicio para comenzar el desarrollo · 40% contra entrega antes de la publicación final." },
        { b: "Alojamiento incluido:", t: "el primer año de hosting profesional está incluido; a partir del segundo año, $20 USD/mes." },
        { b: "Mantenimiento del primer año incluido:", t: "rendimiento, seguridad y SEO continuo." },
        { b: "Publicaciones del blog:", t: "las primeras publicaciones optimizadas para Google vienen incluidas con el desarrollo; después puede crearlas usted mismo desde el panel o solicitarnos el servicio como trabajo adicional acordado." },
        { b: "Costos adicionales (acordados antes):", t: "nuevas secciones o ampliaciones mayores se cotizan por separado cuando usted lo solicite." },
        { b: "Material del cliente:", t: "al concretar el acuerdo puede enviarnos toda la información y fotos adicionales de los equipos y requerimientos para dejar el sitio completo desde el inicio." },
        { b: "Facturación internacional:", t: "emisión de factura desde Punta Cana, República Dominicana." },
      ],
    },
    close: {
      kicker: "Cierre",
      h2: "¿Por qué EnsorLogs?",
      sub: "No somos una agencia que subcontrata: la misma persona que diseña, construye y acompaña es quien responde por el resultado.",
      creds: [
        { strong: "Trayectoria real", rest: "— años construyendo productos que hoy están en producción: apps, webs y sistemas funcionando para clientes reales." },
        { strong: "Responsabilidad de punta a punta", rest: "— un solo responsable del diagnóstico al mantenimiento, sin intermediarios ni sorpresas." },
        { strong: "Velocidad y comunicación directa", rest: "— entregas por fases, avances visibles y respuestas rápidas en cada etapa." },
        { strong: "Acompañamiento posterior", rest: "— el sitio no se entrega y se olvida: monitoreo, mejoras y soporte continuo." },
      ],
      photos: [
        ["ponencia-wordcamp.jpg", "Ponencia · WordCamp Madrid"],
        ["jornada.jpg", "Jornada técnica"],
        ["ubuntu-loco.jpg", "Evento Ubuntu"],
        ["ubuntu-ve.jpg", "Evento · Ubuntu VE"],
      ],
      role: "Ing. en Sistemas · más de 10 años de experiencia",
      expLabel: "Experiencia",
      roomAlt: "El escritorio de EnsorLogs",
      roomCap: "El taller de EnsorLogs — donde se construye cada proyecto",
      portfolioCap: "Portfolio completo: ensorlogs.com/proyectos ↗",
      schedule: "Agendar reunión (30 min) ↗",
      clientsLabel: "Experiencia con clientes en EE.UU. y el mundo",
      clients: [
        ["ezepermits.com", "Plataforma web · Estados Unidos"],
        ["ninamarquina.com", "Arquitecta · diseño web"],
        ["gruposnap.com", "Plataforma para clientes · mercado hispano"],
      ],
    },
    problems: [
      { n: "01", shot: "desk", t: "Plataforma cerrada: no es dueño de su web", d: "El sitio vive dentro de un constructor tipo Wix: paga mensualidad permanente, no puede llevarse el código ni los datos, depende de la plataforma para cualquier cambio y la personalización queda limitada a plantillas. Si la plataforma sube precios o cambia reglas, el sitio queda atrapado.", c: "Pagos recurrentes sin patrimonio: cada cambio depende de terceros, el contenido no le pertenece y el crecimiento queda limitado por una plantilla ajena." },
      { n: "02", shot: "desk", t: "Carga pesada y lenta", d: "La plataforma arrastra más de 1 MB en recursos y 26 scripts de terceros. La página no termina de estabilizarse ni en 60 segundos — cada visitante espera antes de ver nada y muchos se van.", c: "Visitantes que abandonan antes de ver el contenido: cada segundo de espera cuesta leads y posiciones en Google." },
      { n: "03", shot: "mob", t: "Móvil roto: la página no se adapta", d: "En pantallas de 390 px el sitio completo se renderiza a 980 px de ancho fijo: el contenido queda cortado a la derecha y hay que deslizar horizontalmente. La mayoría del tráfico B2B hoy es móvil.", c: "La mitad del mercado potencial — ingenieros y compradores revisando desde el celular — ve una página rota y se va." },
      { n: "04", shot: "prod", t: "Sin canal de conversión", d: "No existe formulario de cotización en la página principal, el teléfono no es clicable y el único contacto es un correo genérico. Cada interesado que no llama por teléfono se pierde — y con él, la venta.", c: "Tráfico que no se convierte: visitas reales que se van sin dejar datos ni forma de contactarlos después." },
      { n: "05", shot: "desk", t: "Imagen visual anticuada", d: "Colores saturados de bajo contraste, tipografía genérica de plantilla, una cita decorativa ocupando el lugar de la propuesta de valor y bloques de producto desordenados sin jerarquía.", c: "Una primera impresión que resta credibilidad a una empresa con décadas de trayectoria industrial." },
      { n: "06", shot: "desk", t: "SEO técnico débil", d: "La página no tiene etiqueta H1, el contenido visible ronda las 800 palabras de texto real y faltan datos estructurados completos. Google y los buscadores con IA no pueden entender ni posicionar la oferta.", c: "Compradores que buscan 'DRA injection equipment' o proveedores en Texas no encuentran a EIS — el sitio es invisible para búsquedas." },
      { n: "07", shot: "mob", t: "Confianza y alcance limitados", d: "Sin política de privacidad ni gestión de cookies visible, sin versión en otros idiomas y con presencia descuidada en buscadores de negocios. Compradores internacionales no encuentran ni confían.", c: "Oportunidades internacionales bloqueadas: sin confianza legal ni idioma, el cliente enterprise no avanza." },
    ],
    shots: {
      desk: { src: "/propuestas/eis/actual-desktop.png", alt: "Captura del sitio actual de Energy Injection Systems en escritorio", label: "Sitio actual · escritorio" },
      prod: { src: "/propuestas/eis/actual-productos.png", alt: "Sección de productos del sitio actual", label: "Bloques de producto" },
      mob: { src: "/propuestas/eis/actual-mobile.png", alt: "Captura del sitio actual en móvil — contenido cortado", label: "Móvil · contenido cortado" },
    },
    modules: [
      { name: "Su código, sus reglas", benefit: "Desarrollado con las mejores tecnologías de programación y entregado en un repositorio privado a nombre del cliente, con todos los accesos — la web, el contenido y el código le pertenecen 100%, sin plataformas cerradas.", includes: ["Todo el código fuente en repositorio privado a su nombre", "Accesos completos: puede migrar o cambiar de proveedor cuando quiera", "Desarrollo con las mejores tecnologías, no plantillas", "La web y su contenido le pertenecen por completo", "Sin dependencia de plataformas cerradas"] },
      { name: "Portada", benefit: "Primera impresión profesional que carga en menos de 2 segundos y se adapta a cualquier pantalla: titular claro, propuesta de valor visible en 5 segundos y contacto directo por teléfono, chat o cotización.", includes: ["Titular y propuesta de valor en el primer pantallazo", "Carga en menos de 2 segundos", "100% responsive: celular, tablet y escritorio por igual", "Teléfono, chat y cotización siempre visibles", "Identidad visual propia de EIS, no de plantilla"] },
      { name: "Catálogo y Cotizador", benefit: "Cada equipo con foto y especificaciones, y una cotización interactiva que captura nombre, empresa, email, teléfono y requerimiento — cada lead llega ordenado al panel y a su correo, listo para responder.", includes: ["Ficha por equipo con foto y especificaciones", "Botón Cotizar en cada producto", "Formulario que captura nombre, empresa, email, teléfono y requerimiento", "Cada lead llega ordenado al panel y al correo"] },
      { name: "Páginas de servicio", benefit: "Una página dedicada por equipo o servicio con especificaciones y llamado a cotizar. Cada servicio rankea en Google por separado y responde mejor a compradores específicos.", includes: ["Una página dedicada por equipo o servicio", "Especificaciones, casos de uso y llamado a cotizar", "Cada servicio rankea en Google por separado", "Responde mejor a compradores específicos"] },
      { name: "Nosotros + Mapa", benefit: "Sección con historia, equipo y fotos reales de oficina e instalaciones, más mapa de Google con la ubicación exacta. Genera confianza B2B y refuerza el SEO local.", includes: ["Historia, equipo y fotos reales de oficina e instalaciones", "Mapa de Google con la ubicación exacta", "Datos de contacto y horario visibles", "Confianza B2B y SEO local"] },
      { name: "Panel de Control", benefit: "Centro de mando propio: usted edita catálogo, precios, páginas y blog, y gestiona cada cotización recibida con su estado (nuevo, contactado, ganado). Todo sin depender de terceros.", includes: ["Editar catálogo, precios, páginas y blog usted mismo", "Gestión de cotizaciones con estados: nuevo, contactado, ganado", "Publicar cambios al instante, sin depender de terceros", "Todo el contenido respaldado y bajo su control"] },
      { name: "Blog y SEO", benefit: "Artículos técnicos que posicionan en Google y en buscadores con IA. Estructura correcta y datos para buscadores: contenido que trabaja solo y atrae compradores calificados.", includes: ["Artículos técnicos con estructura correcta", "Datos para buscadores y posicionamiento en Google", "Visibilidad en buscadores con IA", "Contenido que atrae compradores calificados"] },
      { name: "Captación y confianza", benefit: "Captura de correos para email marketing, integración con Google Reviews para multiplicar reseñas, y cumplimiento de cookies, privacidad y términos — todo lo que un comprador corporativo espera ver.", includes: ["Captura de correos y campañas de email enviadas desde el mismo panel", "Google Reviews con invitación automática a clientes", "Cookies, privacidad y términos visibles y en regla", "Sin pagar servicios externos adicionales de email marketing", "Preparado para conectar redes sociales"] },
      { name: "Rendimiento y Seguridad", benefit: "Velocidad de carga menor a 2 segundos en cualquier dispositivo, certificado de seguridad, copias de respaldo automáticas y monitoreo continuo — rendimiento, seguridad y SEO incluidos durante el primer año.", includes: ["Carga en menos de 2 segundos en celular, tablet y escritorio", "Certificado de seguridad y cifrado de datos", "Respaldos automáticos del sitio y el contenido", "Monitoreo de disponibilidad 24/7", "Rendimiento, seguridad y SEO incluidos el primer año"] },
      { name: "Asistente 24/7", benefit: "Responde preguntas frecuentes de noche y fines de semana, califica al visitante y lo deriva a cotización cuando está listo. Atención inmediata sin personal adicional.", includes: ["Responde preguntas frecuentes de noche y fines de semana", "Califica al visitante y deriva a cotización", "Nunca deja un prospecto sin respuesta", "Sin costo de personal adicional"] },
    ],
    wf: {
      quote: "Cotizar",
      requestQuote: "Solicitar cotización",
      viewEquip: "Ver equipos",
      mainEquip: "Equipo principal",
      cats: ["Todos", "DRA", "Tanques", "Automatización"],
      quoteReq: "Solicitud de cotización",
      fields: ["Nombre", "Empresa", "Email", "Teléfono", "Equipo de interés", "Requerimiento"],
      sendQuote: "Enviar cotización →",
      svcTag: "Servicio / DRA Injection Skids",
      specs: "Especificaciones",
      useCases: "Casos de uso",
      about: "Nosotros",
      team: "El equipo",
      decade: "Más de una década fabricando equipos de inyección",
      location: "Ubicación",
      side: ["Inicio", "Catálogo", "Cotizaciones", "Blog", "Páginas", "Correos"],
      nav: ["Inicio", "Equipos", "Servicios", "Nosotros", "Blog", "Contacto"],
      footCols: ["Productos", "Empresa", "Legal"],
      footBlog: "Blog técnico",
      panelTag: "Panel de control — energyinjectionsystems.com",
      stats: ["Cotizaciones nuevas", "Visitas del mes", "Tasa de respuesta"],
      quotesRecv: "Cotizaciones recibidas",
      stNew: "Nuevo",
      stContacted: "Contactado",
      stWon: "Ganado",
      blogTag: "Blog técnico",
      published: "Publicado · posicionado en Google",
      related: "Artículos relacionados",
      trustTag: "Confianza",
      newsletter: "Reciba novedades técnicas",
      subscribe: "Suscribirme",
      privacy: "Privacidad",
      terms: "Términos",
      cookies: "Cookies",
      assistant: "Asistente EIS",
      send: "Enviar",
      assistantNote: "Responde 24/7 y deriva a cotización cuando el cliente está listo",
      perfTag: "Rendimiento y seguridad",
      perfStats: ["Velocidad de carga", "Disponibilidad", "Respaldos", "Certificado SSL"],
      perfValues: ["<2s", "99.9%", "Auto", "Activo"],
      shieldNote: "Monitoreo continuo y actualizaciones de seguridad incluidas",
      emailTag: "Email marketing",
      emailNote: "Campañas y newsletters enviados desde el mismo panel — sin servicios externos",
      campaign: "Campaña: nuevo catálogo de equipos",
      responsiveNote: "Se ve perfecto en celular, tablet y escritorio",
    },
  },
  en: {
    slides: [
      "Cover",
      "Diagnosis",
      "Digital presence",
      "Value proposition",
      "Design proposal",
      "Investment",
      "Next steps",
    ],
    nav: {
      prev: "← Back",
      next: "Next →",
      exportPdf: "Export PDF",
      prevAria: "Previous",
      nextAria: "Next",
      gotoAria: "Go to slide",
    },
    brandSub: "Proposal · Energy Injection Systems, LLC",
    bubble: "Interested? Message me — let's book 30 min",
    footerClient: "Energy Injection Systems, LLC — Brookshire, TX",
    footerBy: "Prepared by EnsorLogs",
    kicker: "Proposal",
    confidential: "Confidential — for Energy Injection Systems only",
    cover: {
      tag: "Business proposal · Confidential · December 2026",
      h1: "A website that strengthens your brand and turns visits into sales",
      sub: "Energy Injection Systems, LLC — a long-standing brand in injection equipment and tanks. We propose a digital presence worthy of your history: more visible, more trustworthy, and built to generate sales — Brookshire, Texas.",
      site: "Website:",
      preparedBy: "Prepared by:",
      caption: "Own manufacturing",
    },
    diag: {
      h2: "Diagnosis: what's holding back opportunities",
      sub: "Audit of the current website — every point marked with visual evidence.",
      lose: "Every month without change: more prospects arrive and leave for the competition — without you ever finding out.",
      issueOf: "Issue",
      of: "of",
      consequence: "Consequence:",
    },
    presence: {
      h2: "Digital presence & opportunity",
      sub: "The foundation exists — there's clear room to turn it into a sales channel.",
      cards: [
        {
          tag: "Google Business Profile",
          img: "/propuestas/eis/social-google.png",
          alt: "Google Business listing of Energy Injection Systems",
          h3: "5.0 rating · only 2 reviews",
          p: "30025 FM 529, Brookshire, TX 77423 · +1 832-971-5188. Good rating but little traction: a big opportunity with better photos, precise categories and regular posts.",
        },
        {
          tag: "LinkedIn",
          img: "/propuestas/eis/social-linkedin.png",
          alt: "LinkedIn page of Energy Injection Systems",
          h3: "68 followers · generic presentation",
          p: "Only visible social channel — and the homepage doesn't even link to it. An improvable profile: clear value proposition, cases and technical content aimed at industrial decision-makers.",
        },
        {
          tag: "International reach",
          img: "/propuestas/eis/social-idioma.png",
          alt: "Current site only available in English",
          h3: "English only today",
          p: "No alternate-language tags or multilingual structure: buyers who don't read English can't even understand or contact the offer. New markets blocked.",
          accent: true,
        },
      ],
    },
    wire: {
      h2: "Value proposition: the new platform",
      sub: "Every module in the mockup carries concrete benefits — it advances on its own or select them to see details.",
      includesTitle: "What's included",
      alsoLabel: "Also included",
      integLabel: "Ready integrations",

      included: [
        "Multilingual",
        "Monitoring & backups",
        "Ongoing maintenance",
        "Social-media ready",
        "Code delivered in a private repository",
      ],
    },
    design: {
      h2: "Design proposal — how it would look",
      sub: "Full wireframe of the homepage across three devices. Every section answers a real problem found in the audit: conversion, trust and SEO.",
      cap: "Preview of the proposed design — real EIS content, new structure",
    },
    invest: {
      h2: "Phased investment & payment schedule",
      p1tag: "Phase 1 · full platform",
      p1title: "New commercial platform",
      p1price: "$1,950",
      p1note: "Everything needed to look professional, win clients and manage it yourself:",
      p1list: [
        "Fast site (<2s) and 100% mobile-adaptive",
        "Homepage with brand and value proposition",
        "Equipment catalog with photos and specs",
        "Interactive quoter with data capture",
        "Own control panel (catalog, pages, blog)",
        "Quote management with statuses",
        "Service pages + About with photos + map",
        "Technical blog with first posts included",
        "Email marketing and email capture",
        "Google Reviews and client invitations",
        "24/7 FAQ assistant",
        "Multilingual, cookies, privacy and terms",
      ],
      p2tag: "Phase 2 · CRM",
      p2title: "CRM & Customer Follow-up",
      p2price: "$800",
      p2list: [
        "Customer and order follow-up",
        "Commercial history in the same panel",
        "Advanced assistant improvements",
      ],
      p2note: "Implemented on the same panel after Phase 1.",
      notes: [
        { b: "Payment per phase:", t: "60% upfront to start development · 40% on delivery before final publication." },
        { b: "Hosting included:", t: "the first year of professional hosting is included; from year two, $20 USD/month." },
        { b: "First-year maintenance included:", t: "performance, security and ongoing SEO." },
        { b: "Blog posts:", t: "the first Google-optimized posts are included with the development; afterwards you can create them yourself from the panel or request the service as agreed additional work." },
        { b: "Additional costs (agreed beforehand):", t: "new sections or major expansions are quoted separately whenever you request them." },
        { b: "Client materials:", t: "when the agreement is signed you can send us all information and additional photos of the equipment and requirements so the site is complete from day one." },
        { b: "International invoicing:", t: "invoice issued from Punta Cana, Dominican Republic." },
      ],
    },
    close: {
      kicker: "Next steps",
      h2: "Why EnsorLogs?",
      sub: "We're not an agency that outsources: the same person who designs, builds and supports is the one accountable for the result.",
      creds: [
        { strong: "Real track record", rest: "— years building products now in production: apps, websites and systems running for real clients." },
        { strong: "End-to-end accountability", rest: "— a single owner from diagnosis to maintenance, no intermediaries or surprises." },
        { strong: "Speed and direct communication", rest: "— delivery by phases, visible progress and fast answers at every stage." },
        { strong: "Ongoing support", rest: "— the site isn't delivered and forgotten: monitoring, improvements and continuous support." },
      ],
      photos: [
        ["ponencia-wordcamp.jpg", "Talk · WordCamp Madrid"],
        ["jornada.jpg", "Tech meetup"],
        ["ubuntu-loco.jpg", "Ubuntu event"],
        ["ubuntu-ve.jpg", "Event · Ubuntu VE"],
      ],
      role: "Systems Engineer · 10+ years of experience",
      expLabel: "Experience",
      roomAlt: "The EnsorLogs desk",
      roomCap: "The EnsorLogs workshop — where every project is built",
      portfolioCap: "Full portfolio: ensorlogs.com/proyectos ↗",
      schedule: "Book a meeting (30 min) ↗",
      clientsLabel: "Experience with clients in the U.S. and worldwide",
      clients: [
        ["ezepermits.com", "Web platform · United States"],
        ["ninamarquina.com", "Architect · website design"],
        ["gruposnap.com", "Client platform · Spanish-speaking market"],
      ],
    },
    problems: [
      { n: "01", shot: "desk", t: "Closed platform: you don't own your website", d: "The site lives inside a builder like Wix: a perpetual monthly fee, no way to take the code or data, dependence on the platform for any change, and customization limited to templates. If the platform raises prices or changes rules, the site is trapped.", c: "Recurring payments with no equity: every change depends on third parties, the content isn't yours, and growth is capped by someone else's template." },
      { n: "02", shot: "desk", t: "Heavy, slow load", d: "The platform drags over 1 MB of resources and 26 third-party scripts. The page doesn't stabilize even after 60 seconds — every visitor waits before seeing anything, and many leave.", c: "Visitors abandoning before seeing content: every second of waiting costs leads and Google rankings." },
      { n: "03", shot: "mob", t: "Broken mobile: the page doesn't adapt", d: "On 390px screens the whole site renders at a fixed 980px width: content is cut off on the right and requires horizontal scrolling. Most B2B traffic today is mobile.", c: "Half your potential market — engineers and buyers checking from their phones — sees a broken page and leaves." },
      { n: "04", shot: "prod", t: "No conversion channel", d: "There's no quote form on the main page, the phone number isn't clickable, and the only contact is a generic email. Every prospect who doesn't call by phone is lost — and with it, the sale.", c: "Traffic that doesn't convert: real visits that leave without leaving data or any way to reach them later." },
      { n: "05", shot: "desk", t: "Dated visual image", d: "Saturated low-contrast colors, generic template typography, a decorative quote taking the place of the value proposition, and disorganized product blocks without hierarchy.", c: "A first impression that undermines the credibility of a company with decades of industrial track record." },
      { n: "06", shot: "desk", t: "Weak technical SEO", d: "The page has no H1 tag, visible content is around 800 words of real text, and structured data is incomplete. Google and AI search engines can't understand or rank the offering.", c: "Buyers searching 'DRA injection equipment' or Texas suppliers won't find EIS — the site is invisible to search." },
      { n: "07", shot: "mob", t: "Limited trust and reach", d: "No visible privacy policy or cookie management, no other-language version, and a neglected business-search presence. International buyers can't find or trust you.", c: "International opportunities blocked: without legal trust or language, enterprise clients don't move forward." },
    ],
    shots: {
      desk: { src: "/propuestas/eis/actual-desktop.png", alt: "Screenshot of Energy Injection Systems' current website on desktop", label: "Current site · desktop" },
      prod: { src: "/propuestas/eis/actual-productos.png", alt: "Product section of the current website", label: "Product blocks" },
      mob: { src: "/propuestas/eis/actual-mobile.png", alt: "Current website on mobile — cut-off content", label: "Mobile · cut-off content" },
    },
    modules: [
      { name: "Your code, your rules", benefit: "Built with the best programming technologies and delivered in a private repository under the client's name, with full access — the website, content and code belong 100% to you, no closed platforms.", includes: ["All source code in a private repository under your name", "Full access: migrate or switch providers anytime", "Built with the best technologies, not templates", "The website and its content belong entirely to you", "No dependence on closed platforms"] },
      { name: "Home", benefit: "A professional first impression that loads in under 2 seconds and adapts to any screen: clear headline, value proposition visible in 5 seconds, and direct contact by phone, chat or quote.", includes: ["Headline and value proposition above the fold", "Loads in under 2 seconds", "100% responsive: phone, tablet and desktop equally", "Phone, chat and quote always visible", "EIS's own visual identity, not a template"] },
      { name: "Catalog & Quoter", benefit: "Every unit with photo and specifications, plus an interactive quote form capturing name, company, email, phone and requirements — every lead arrives organized in the panel and your inbox, ready to answer.", includes: ["Spec sheet per unit with photo and specifications", "Quote button on every product", "Form capturing name, company, email, phone and requirements", "Every lead arrives organized in the panel and inbox"] },
      { name: "Service pages", benefit: "A dedicated page per unit or service with specifications and a quote call-to-action. Each service ranks on Google separately and answers specific buyers better.", includes: ["A dedicated page per unit or service", "Specifications, use cases and quote CTA", "Each service ranks on Google separately", "Answers specific buyers better"] },
      { name: "About + Map", benefit: "A section with history, team and real office/facility photos, plus a Google Map with the exact location. Builds B2B trust and strengthens local SEO.", includes: ["History, team and real office/facility photos", "Google Map with the exact location", "Visible contact details and hours", "B2B trust and local SEO"] },
      { name: "Control Panel", benefit: "Your own command center: you edit catalog, prices, pages and blog, and manage every quote received with its status (new, contacted, won). All without depending on third parties.", includes: ["Edit catalog, prices, pages and blog yourself", "Quote management with statuses: new, contacted, won", "Publish changes instantly, no third parties", "All content backed up and under your control"] },
      { name: "Blog & SEO", benefit: "Technical articles that rank on Google and AI search engines. Correct structure and search-engine data: content that works on its own and attracts qualified buyers.", includes: ["Technical articles with correct structure", "Search-engine data and Google ranking", "Visibility in AI search engines", "Content that attracts qualified buyers"] },
      { name: "Capture & trust", benefit: "Email capture for email marketing, Google Reviews integration to multiply reviews, and cookies, privacy and terms compliance — everything a corporate buyer expects to see.", includes: ["Email capture and campaigns sent from the same panel", "Google Reviews with automatic client invitations", "Cookies, privacy and terms visible and compliant", "No extra paid email-marketing service needed", "Ready to connect social networks"] },
      { name: "Performance & Security", benefit: "Load times under 2 seconds on any device, security certificate, automatic backups and continuous monitoring — performance, security and SEO included during the first year.", includes: ["Loads in under 2 seconds on phone, tablet and desktop", "Security certificate and encrypted data", "Automatic site and content backups", "24/7 availability monitoring", "Performance, security and SEO included the first year"] },
      { name: "24/7 Assistant", benefit: "Answers frequently asked questions at night and on weekends, qualifies the visitor and routes them to a quote when ready. Immediate attention with no extra staff.", includes: ["Answers FAQs at night and on weekends", "Qualifies the visitor and routes to a quote", "Never leaves a prospect unanswered", "No extra staffing cost"] },
    ],
    wf: {
      quote: "Quote",
      requestQuote: "Request a quote",
      viewEquip: "View equipment",
      mainEquip: "Main equipment",
      cats: ["All", "DRA", "Tanks", "Automation"],
      quoteReq: "Quote request",
      fields: ["Name", "Company", "Email", "Phone", "Equipment of interest", "Requirements"],
      sendQuote: "Send quote →",
      svcTag: "Service / DRA Injection Skids",
      specs: "Specifications",
      useCases: "Use cases",
      about: "About us",
      team: "The team",
      decade: "Over a decade manufacturing injection equipment",
      location: "Location",
      side: ["Home", "Catalog", "Quotes", "Blog", "Pages", "Emails"],
      nav: ["Home", "Equipment", "Services", "About", "Blog", "Contact"],
      footCols: ["Products", "Company", "Legal"],
      footBlog: "Technical blog",
      panelTag: "Control panel — energyinjectionsystems.com",
      stats: ["New quotes", "Visits this month", "Response rate"],
      quotesRecv: "Quotes received",
      stNew: "New",
      stContacted: "Contacted",
      stWon: "Won",
      blogTag: "Technical blog",
      published: "Published · ranking on Google",
      related: "Related articles",
      trustTag: "Trust",
      newsletter: "Get technical updates",
      subscribe: "Subscribe",
      privacy: "Privacy",
      terms: "Terms",
      cookies: "Cookies",
      assistant: "EIS Assistant",
      send: "Send",
      assistantNote: "Answers 24/7 and routes to a quote when the client is ready",
      perfTag: "Performance & security",
      perfStats: ["Load speed", "Uptime", "Backups", "SSL certificate"],
      perfValues: ["<2s", "99.9%", "Auto", "Active"],
      shieldNote: "Continuous monitoring and security updates included",
      emailTag: "Email marketing",
      emailNote: "Campaigns and newsletters sent from the same panel — no external services",
      campaign: "Campaign: new equipment catalog",
      responsiveNote: "Looks perfect on phone, tablet and desktop",
    },
  },
} as const;

type Txt = (typeof TXT)[keyof typeof TXT];

/* ============================================================
   PINS — coordenadas en % de cada captura
   ============================================================ */
const PINS = [
  { img: "desk", n: 1, x: 50, y: 58 },
  { img: "desk", n: 5, x: 68, y: 80 },
  { img: "prod", n: 4, x: 25, y: 72 },
  { img: "mob", n: 3, x: 90, y: 35 },
  { img: "mob", n: 3, x: 84, y: 62 },
];

/* ============================================================
   PRIMITIVAS
   ============================================================ */

function SlideShell({
  index,
  active,
  t,
  children,
}: {
  index: number;
  active: boolean;
  t: Txt;
  children: React.ReactNode;
}) {
  return (
    <section
      className={`eis-slide${active ? " is-active" : ""}`}
      aria-hidden={!active}
    >
      <span className="eis-kicker">
        {t.kicker} · {String(index + 1).padStart(2, "0")} /{" "}
        {String(TXT.es.slides.length).padStart(2, "0")}
      </span>
      {children}
      <div className="eis-foot">
        <span className="eis-foot-client">{t.footerClient}</span>
        <span className="eis-foot-conf">{t.confidential}</span>
        <span>{t.footerBy}</span>
      </div>
    </section>
  );
}

function Shot({
  src,
  alt,
  cls,
  label,
  id,
  only,
}: {
  src: string;
  alt: string;
  cls: string;
  label: string;
  id: string;
  only?: number;
}) {
  return (
    <figure className={`eis-shot ${cls}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} />
      <figcaption className="eis-shot-label">{label}</figcaption>
      {PINS.filter(
        (p) => p.img === id && (only === undefined || Number(p.n) === only),
      ).map((p) => (
        <span
          key={`${id}-${p.n}-${p.x}`}
          className="eis-pin"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        >
          {p.n}
        </span>
      ))}
    </figure>
  );
}

/* ============================================================
   MOCKUPS DEL WIREFRAME — identidad EIS (azul + amarillo)
   ============================================================ */
const BLUE = "#1e5aa8";
const BLUE_D = "#16467f";
const YEL = "#ffd60a";

/* ---------- iconos de integraciones ---------- */
const ic = {
  width: 14,
  height: 14,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const INTEGRATIONS = [
  {
    k: "node",
    es: "Node.js",
    en: "Node.js",
    color: "#5FA04E",
    icon: (
      <svg {...ic}>
        <path d="M12 2 3.5 7v10L12 22l8.5-5V7z" />
        <path d="M12 12 3.5 7m8.5 5L20.5 7m-8.5 5v10" opacity="0.55" />
      </svg>
    ),
  },
  {
    k: "email",
    es: "Email Marketing",
    en: "Email Marketing",
    color: BLUE,
    icon: (
      <svg {...ic}>
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m3.5 7.5 8.5 6 8.5-6" />
      </svg>
    ),
  },
  {
    k: "maps",
    es: "Google Maps",
    en: "Google Maps",
    color: "#EA4335",
    icon: (
      <svg {...ic}>
        <path d="M12 21s-6.5-5.2-6.5-10.5a6.5 6.5 0 1 1 13 0C18.5 15.8 12 21 12 21z" />
        <circle cx="12" cy="10.5" r="2.3" />
      </svg>
    ),
  },
  {
    k: "linkedin",
    es: "LinkedIn",
    en: "LinkedIn",
    color: "#0A66C2",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24">
        <rect width="24" height="24" rx="4" fill="#0A66C2" />
        <text
          x="12"
          y="17.5"
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="800"
          fill="#fff"
          fontFamily="inherit"
        >
          in
        </text>
      </svg>
    ),
  },
  {
    k: "whatsapp",
    es: "WhatsApp Business",
    en: "WhatsApp Business",
    color: "#25D366",
    icon: (
      <svg {...ic}>
        <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.8L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5z" />
        <path d="M9.2 8.8c.4 1.9 2.3 3.8 4.2 4.2l1-1.4 1.9.9c-.2.9-.9 1.6-1.8 1.6-2.8 0-6.3-3.5-6.3-6.3 0-.9.7-1.6 1.6-1.8l.9 1.8z" />
      </svg>
    ),
  },
  {
    k: "reviews",
    es: "Google Reviews",
    en: "Google Reviews",
    color: "#F4B400",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="#F4B400">
        <path d="M12 2.6l2.8 5.9 6.4.8-4.7 4.4 1.2 6.3L12 17l-5.7 3.1 1.2-6.3-4.7-4.4 6.4-.8z" />
      </svg>
    ),
  },
  {
    k: "social",
    es: "Redes sociales",
    en: "Social media",
    color: BLUE,
    icon: (
      <svg {...ic}>
        <circle cx="6" cy="12" r="2.6" />
        <circle cx="18" cy="5.5" r="2.6" />
        <circle cx="18" cy="18.5" r="2.6" />
        <path d="m8.3 10.9 7.4-4M8.3 13.1l7.4 4" />
      </svg>
    ),
  },
];

const NAVL: React.CSSProperties = {
  fontSize: 9,
  fontWeight: 700,
  color: "rgba(255,255,255,0.85)",
  letterSpacing: "0.05em",
  textTransform: "uppercase",
  whiteSpace: "nowrap",
};

function WfNav({ w, active }: { w: Txt["wf"]; active?: number }) {
  return (
    <div
      className="wf-row"
      style={{
        background: BLUE,
        padding: "9px 14px",
        gap: 14,
        flex: "none",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: 30,
          height: 18,
          background: "#fff",
          flex: "none",
          display: "grid",
          placeItems: "center",
        }}
      >
        <div style={{ width: 10, height: 10, background: BLUE }} />
      </div>
      {w.nav.map((l, k) => (
        <span key={l} style={{ ...NAVL, color: k === active ? "#fff" : "rgba(255,255,255,0.6))", borderBottom: k === active ? `2px solid ${YEL}` : "none", paddingBottom: 2 }}>
          {l}
        </span>
      ))}
      <span
        className="wf-btn wf-btn--y"
        style={{ marginLeft: "auto", fontSize: 10, padding: "5px 12px", flex: "none" }}
      >
        {w.quote}
      </span>
    </div>
  );
}

function WfFoot({ w }: { w: Txt["wf"] }) {
  return (
    <div
      className="wf-col"
      style={{
        flex: "none",
        borderTop: "1px solid #dde3ee",
        background: "#fff",
        padding: "10px 14px",
        gap: 8,
      }}
    >
      <div className="wf-row" style={{ gap: 22 }}>
        {w.footCols.map((c, ci) => (
          <div key={c} className="wf-col" style={{ gap: 5, flex: 1 }}>
            <div className="wf-tag" style={{ fontSize: 8, padding: "2px 6px" }}>{c}</div>
            {[0, 1, 2, 3].map((k) => (
              <div
                key={k}
                className="wf-line wf-line--sm"
                style={{ width: `${72 - k * 11 - ci * 6}%` }}
              />
            ))}
          </div>
        ))}
      </div>
      <div
        className="wf-row"
        style={{
          justifyContent: "space-between",
          borderTop: "1px solid #eef1f6",
          paddingTop: 8,
          alignItems: "center",
        }}
      >
        <div className="wf-line wf-line--sm" style={{ width: 130 }} />
        <span style={{ ...NAVL, color: BLUE, fontSize: 8 }}>{w.footBlog} · SEO · Google</span>
      </div>
    </div>
  );
}

// posición del módulo → maqueta del switch (0=código/propiedad primero)
const MOCK_ORDER = [9, 0, 1, 2, 3, 4, 5, 6, 7, 8];

function ModuleMock({ i, w }: { i: number; w: Txt["wf"] }) {
  const badge = (st: number) =>
    st === 0 ? w.stNew : st === 1 ? w.stContacted : w.stWon;
  switch (MOCK_ORDER[i] ?? i) {
    case 0: // Portada
      return (
        <div className="wf">
          <WfNav w={w} active={0} />
          <div className="wf-row" style={{ flex: 1, padding: "16px 16px 10px", gap: 16 }}>
            <div className="wf-col" style={{ flex: 1.15, justifyContent: "center", gap: 9 }}>
              <div className="wf-tag" style={{ color: BLUE, borderColor: BLUE, background: "#eef3fb", alignSelf: "flex-start" }}>Energy Injection Systems · Est. 2013</div>
              <div className="wf-line" style={{ height: 15, width: "88%" }} />
              <div className="wf-line" style={{ height: 15, width: "62%" }} />
              <div className="wf-line" style={{ height: 7, width: "92%", background: "#c4cad6" }} />
              <div className="wf-line" style={{ height: 7, width: "78%", background: "#c4cad6" }} />
              <div className="wf-line" style={{ height: 7, width: "55%", background: "#c4cad6" }} />
              <div className="wf-row" style={{ marginTop: 4, gap: 8 }}>
                <span className="wf-btn" style={{ background: BLUE, color: "#fff", borderColor: BLUE }}>{w.requestQuote}</span>
                <span className="wf-btn wf-btn--ghost">{w.viewEquip}</span>
              </div>
            </div>
            <div className="wf-box wf-box--blue" style={{ flex: 0.85, position: "relative", minHeight: 130, borderColor: YEL }}>
              <span style={{ position: "absolute", left: 10, bottom: 8, fontSize: 8, fontWeight: 700, color: "#fff", background: BLUE, padding: "3px 7px", textTransform: "uppercase", letterSpacing: "0.08em" }}>{w.mainEquip}</span>
            </div>
          </div>
          <div className="wf-row" style={{ flex: "none", borderTop: "1px solid #dde3ee", background: "#fff", padding: "8px 16px", gap: 18 }}>
            {["+10 años", "100+ proyectos", "TX · USA"].map((s) => (
              <span key={s} style={{ fontSize: 8.5, fontWeight: 700, color: "#4a5568", letterSpacing: "0.06em", textTransform: "uppercase" }}>{s}</span>
            ))}
            <span style={{ marginLeft: "auto", fontSize: 8, fontWeight: 600, color: BLUE, letterSpacing: "0.05em", textTransform: "uppercase" }}>{w.responsiveNote}</span>
          </div>
          <WfFoot w={w} />
        </div>
      );
    case 1: // Catálogo y cotizador
      return (
        <div className="wf">
          <WfNav w={w} active={1} />
          <div className="wf-row" style={{ padding: "10px 14px 6px", gap: 8, flex: "none", alignItems: "center" }}>
            <div className="wf-line" style={{ height: 12, width: 110 }} />
            {w.cats.map((c, k) => (
              <span key={c} className="wf-tag" style={{ border: "none", padding: "4px 10px", background: k === 0 ? YEL : "#eef1f6", color: k === 0 ? "#171a1f" : "#4a5568", fontWeight: 700, fontSize: 9 }}>{c}</span>
            ))}
            <div className="wf-input" style={{ marginLeft: "auto", width: 90, height: 20 }} />
          </div>
          <div className="wf-row" style={{ flex: 1, padding: "4px 14px 10px", gap: 10 }}>
            <div className="wf-col" style={{ flex: 1.55, gap: 8 }}>
              {[0, 1].map((row) => (
                <div key={row} className="wf-row" style={{ gap: 8, flex: 1 }}>
                  {[0, 1, 2].map((k) => (
                    <div key={k} className="wf-card" style={{ flex: 1, padding: 8, gap: 5 }}>
                      <div className="wf-box wf-box--blue" style={{ height: 44, flex: "none" }} />
                      <div className="wf-line" style={{ width: "75%" }} />
                      <div className="wf-row" style={{ justifyContent: "space-between", alignItems: "center" }}>
                        <div className="wf-line wf-line--sm" style={{ width: "40%" }} />
                        <span className="wf-btn wf-btn--y" style={{ fontSize: 9, padding: "3px 9px" }}>{w.quote}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
            <div className="wf-card" style={{ flex: 0.75, borderColor: YEL, background: "#fffbe8", padding: 12, gap: 7 }}>
              <div className="wf-tag" style={{ color: "#8a6d00", alignSelf: "flex-start" }}>{w.quoteReq}</div>
              {w.fields.map((f) => (
                <div key={f} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                  <div className="wf-line wf-line--sm" style={{ width: "45%" }} />
                  <div className="wf-input" style={{ height: 18 }} />
                </div>
              ))}
              <span className="wf-btn" style={{ background: BLUE, color: "#fff", borderColor: BLUE, alignSelf: "stretch", textAlign: "center" }}>{w.sendQuote}</span>
              <div className="wf-line wf-line--sm" style={{ width: "80%" }} />
            </div>
          </div>
        </div>
      );
    case 2: // Páginas de servicio
      return (
        <div className="wf">
          <WfNav w={w} active={2} />
          <div className="wf-col" style={{ flex: 1, padding: "10px 14px", gap: 8, minHeight: 0 }}>
            <div className="wf-row" style={{ gap: 6, alignItems: "center" }}>
              <div className="wf-line wf-line--sm" style={{ width: 34 }} />
              <span style={{ fontSize: 8, color: "#8a93a3" }}>/</span>
              <div className="wf-line wf-line--sm" style={{ width: 90 }} />
              <span className="wf-tag" style={{ marginLeft: "auto", color: BLUE, borderColor: BLUE, background: "#eef3fb" }}>{w.svcTag}</span>
            </div>
            <div className="wf-row" style={{ flex: 1.2, gap: 12, minHeight: 0 }}>
              <div className="wf-col" style={{ flex: 1.25, justifyContent: "center", gap: 7 }}>
                <div className="wf-line" style={{ height: 14, width: "80%" }} />
                <div className="wf-line" style={{ height: 14, width: "58%" }} />
                <div className="wf-line" style={{ width: "92%", background: "#c4cad6" }} />
                <div className="wf-line" style={{ width: "84%", background: "#c4cad6" }} />
                <div className="wf-row" style={{ gap: 8, marginTop: 3 }}>
                  <span className="wf-btn" style={{ background: BLUE, color: "#fff", borderColor: BLUE, fontSize: 10 }}>{w.requestQuote}</span>
                  <span className="wf-btn wf-btn--ghost" style={{ fontSize: 10 }}>{w.viewEquip}</span>
                </div>
              </div>
              <div className="wf-box wf-box--blue" style={{ flex: 0.75, borderColor: YEL, minHeight: 90 }} />
            </div>
            <div className="wf-tag" style={{ alignSelf: "flex-start" }}>{w.specs}</div>
            <div className="wf-row" style={{ gap: 8, flex: "none" }}>
              {[0, 1, 2].map((k) => (
                <div key={k} className="wf-card" style={{ flex: 1, padding: 8, gap: 5 }}>
                  <div className="wf-box" style={{ height: 8, width: 30, background: BLUE, border: "none" }} />
                  <div className="wf-line" style={{ width: "85%" }} />
                  <div className="wf-line wf-line--sm" style={{ width: "60%" }} />
                  <div className="wf-line wf-line--sm" style={{ width: "45%" }} />
                </div>
              ))}
            </div>
            <div className="wf-row" style={{ gap: 8, flex: "none" }}>
              <div className="wf-card" style={{ flex: 1.4, padding: 8, gap: 5 }}>
                <div className="wf-tag">{w.useCases}</div>
                {[0, 1, 2].map((k) => (
                  <div key={k} className="wf-row" style={{ gap: 6, alignItems: "center" }}>
                    <div className="wf-box" style={{ width: 8, height: 8, flex: "none", borderRadius: "50%", background: YEL, border: "none" }} />
                    <div className="wf-line" style={{ flex: 1 }} />
                  </div>
                ))}
              </div>
              <div className="wf-card" style={{ flex: 1, padding: 8, gap: 5, borderColor: BLUE, background: "#eef3fb" }}>
                <div className="wf-tag" style={{ color: BLUE, borderColor: BLUE, background: "#fff" }}>¿Preguntas?</div>
                <div className="wf-line" />
                <div className="wf-line wf-line--sm" style={{ width: "70%" }} />
                <span className="wf-btn wf-btn--y" style={{ alignSelf: "flex-start", fontSize: 9 }}>{w.assistant}</span>
              </div>
            </div>
          </div>
          <WfFoot w={w} />
        </div>
      );
    case 3: // Nosotros + mapa
      return (
        <div className="wf">
          <div className="wf-row" style={{ background: BLUE, padding: "8px 12px", borderRadius: 4 }}>
            <div className="wf-box" style={{ maxWidth: 55, flex: "0 0 55px", background: "#fff" }} />
            {[70, 60, 55].map((wd, k) => (
              <div key={k} className="wf-line" style={{ width: wd, alignSelf: "center", background: "rgba(255,255,255,0.55)", height: 6 }} />
            ))}
          </div>
          <div className="wf-row">
            <div className="wf-line" style={{ height: 12, width: 140 }} />
            <span className="wf-tag" style={{ marginLeft: "auto", color: BLUE, borderColor: BLUE, background: "#eef3fb" }}>{w.about}</span>
          </div>
          <div className="wf-row" style={{ flex: 1 }}>
            <div className="wf-col" style={{ flex: 1.2, gap: 7 }}>
              <div className="wf-row">
                {[0, 1, 2].map((k) => (
                  <div key={k} className="wf-box wf-box--fill" style={{ flex: 1, height: 52 }} />
                ))}
              </div>
              <div className="wf-tag">{w.team}</div>
              <div className="wf-line" />
              <div className="wf-line" style={{ width: "88%" }} />
              <div className="wf-line" style={{ width: "70%" }} />
              <div className="wf-tag" style={{ marginTop: 2, color: BLUE, borderColor: BLUE, background: "#eef3fb" }}>{w.decade}</div>
            </div>
            <div className="wf-col" style={{ flex: 0.9 }}>
              <div className="wf-box" style={{ flex: 1, position: "relative", background: "#f4f7fd" }}>
                <div style={{ position: "absolute", left: "50%", top: "45%", transform: "translate(-50%,-50%)" }}>
                  <div className="wf-pin" />
                </div>
                <div className="wf-line" style={{ position: "absolute", left: 12, bottom: 10, width: "60%" }} />
                <div className="wf-line wf-line--sm" style={{ position: "absolute", left: 12, bottom: 22, width: "40%" }} />
              </div>
              <div className="wf-card">
                <div className="wf-tag">{w.location}</div>
                <div className="wf-line" style={{ width: "85%" }} />
                <div className="wf-line wf-line--sm" style={{ width: "60%" }} />
              </div>
            </div>
          </div>
        </div>
      );
    case 4: // Panel de control
      return (
        <div className="wf" style={{ flexDirection: "row", gap: 10, padding: 12 }}>
          <div className="wf-side" style={{ background: BLUE_D }}>
            <div className="wf-line" style={{ height: 10, width: 34, background: YEL }} />
            {w.side.map((s, k) => (
              <i key={s} className={k === 2 ? "on" : undefined}>{s}</i>
            ))}
          </div>
          <div className="wf-col" style={{ flex: 1 }}>
            <div className="wf-tag" style={{ color: BLUE, borderColor: BLUE, background: "#eef3fb" }}>{w.panelTag}</div>
            <div className="wf-row">
              {w.stats.map((s) => (
                <div key={s} className="wf-card" style={{ flex: 1, padding: 7 }}>
                  <div className="wf-line wf-line--sm" style={{ width: "55%" }} />
                  <div className="wf-line" style={{ height: 13, width: "40%" }} />
                </div>
              ))}
            </div>
            <div className="wf-tag">{w.quotesRecv}</div>
            <div className="wf-table">
              {[0, 1, 2].map((st, k) => (
                <div key={k} className="wf-tr">
                  <div className="wf-line" style={{ width: "80%" }} />
                  <div className="wf-line wf-line--sm" style={{ width: "65%" }} />
                  <span className={`wf-badge wf-badge--${st === 0 ? "y" : st === 1 ? "b" : "g"}`} style={{ justifySelf: "start" }}>
                    {badge(st)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    case 5: // Blog y SEO
      return (
        <div className="wf">
          <div className="wf-row" style={{ background: BLUE, padding: "8px 12px", borderRadius: 4 }}>
            <div className="wf-box" style={{ maxWidth: 55, flex: "0 0 55px", background: "#fff" }} />
            {[70, 60, 55].map((wd, k) => (
              <div key={k} className="wf-line" style={{ width: wd, alignSelf: "center", background: "rgba(255,255,255,0.55)", height: 6 }} />
            ))}
          </div>
          <div className="wf-row">
            <div className="wf-line" style={{ height: 13, width: "55%" }} />
            <span className="wf-tag" style={{ marginLeft: "auto", color: BLUE, borderColor: BLUE, background: "#eef3fb" }}>{w.blogTag}</span>
          </div>
          <div className="wf-row" style={{ flex: 1 }}>
            <div className="wf-col" style={{ flex: 1.4, gap: 6 }}>
              <div className="wf-box wf-box--fill" style={{ height: 60, flex: "none", borderColor: YEL }} />
              {[100, 92, 96, 60].map((wd, k) => (
                <div key={k} className="wf-line" style={{ width: `${wd}%` }} />
              ))}
              <div className="wf-tag" style={{ color: "#15803d", borderColor: "#bbf7d0", background: "#f0fdf4" }}>{w.published}</div>
            </div>
            <div className="wf-col" style={{ flex: 0.7, gap: 8 }}>
              <div className="wf-tag">{w.related}</div>
              {[0, 1, 2].map((k) => (
                <div key={k} className="wf-card">
                  <div className="wf-box" style={{ height: 26, flex: "none", background: "#eef3fb", borderColor: BLUE }} />
                  <div className="wf-line" style={{ width: "80%" }} />
                  <div className="wf-line wf-line--sm" style={{ width: "55%" }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    case 6: // Captación y confianza (+ email marketing)
      return (
        <div className="wf">
          <div className="wf-row" style={{ background: BLUE, padding: "8px 12px", borderRadius: 4 }}>
            <div className="wf-box" style={{ maxWidth: 55, flex: "0 0 55px", background: "#fff" }} />
            {[70, 60, 55].map((wd, k) => (
              <div key={k} className="wf-line" style={{ width: wd, alignSelf: "center", background: "rgba(255,255,255,0.55)", height: 6 }} />
            ))}
          </div>
          <div className="wf-row">
            <div className="wf-line" style={{ height: 12, width: 150 }} />
            <span className="wf-tag" style={{ marginLeft: "auto", color: BLUE, borderColor: BLUE, background: "#eef3fb" }}>{w.trustTag}</span>
          </div>
          <div className="wf-row" style={{ flex: 1 }}>
            <div className="wf-col" style={{ flex: 1, gap: 10, justifyContent: "center" }}>
              <div className="wf-card" style={{ borderColor: YEL, background: "#fffbe8" }}>
                <div className="wf-tag" style={{ color: "#8a6d00" }}>{w.newsletter}</div>
                <div className="wf-row">
                  <div className="wf-input" style={{ flex: 1 }} />
                  <span className="wf-btn wf-btn--y">{w.subscribe}</span>
                </div>
                <div className="wf-tag" style={{ color: BLUE, borderColor: BLUE, background: "#eef3fb" }}>{w.emailTag}: {w.campaign}</div>
                <div className="wf-line wf-line--sm" style={{ width: "85%" }} />
              </div>
              <div className="wf-card">
                <div className="wf-row">
                  <span className="wf-stars">★★★★★</span>
                  <span className="wf-tag" style={{ marginLeft: "auto" }}>Google Reviews</span>
                </div>
                <div className="wf-line" style={{ width: "85%" }} />
                <div className="wf-line wf-line--sm" style={{ width: "60%" }} />
              </div>
              <div className="wf-row">
                {[w.privacy, w.terms, w.cookies].map((l) => (
                  <span key={l} className="wf-tag" style={{ border: "1px solid #d4dae6", padding: "3px 8px", background: "#fff" }}>{l}</span>
                ))}
              </div>
              <div className="wf-tag" style={{ color: "#15803d", borderColor: "#bbf7d0", background: "#f0fdf4", alignSelf: "flex-start" }}>{w.emailNote}</div>
            </div>
          </div>
        </div>
      );
    case 7: // Rendimiento y seguridad
      return (
        <div className="wf">
          <div className="wf-row" style={{ background: BLUE, padding: "8px 12px", borderRadius: 4 }}>
            <div className="wf-box" style={{ maxWidth: 55, flex: "0 0 55px", background: "#fff" }} />
            {[70, 60, 55].map((wd, k) => (
              <div key={k} className="wf-line" style={{ width: wd, alignSelf: "center", background: "rgba(255,255,255,0.55)", height: 6 }} />
            ))}
          </div>
          <div className="wf-row">
            <div className="wf-line" style={{ height: 12, width: 160 }} />
            <span className="wf-tag" style={{ marginLeft: "auto", color: BLUE, borderColor: BLUE, background: "#eef3fb" }}>{w.perfTag}</span>
          </div>
          <div className="wf-row" style={{ flex: 1 }}>
            <div className="wf-col" style={{ flex: 1.4, gap: 8, justifyContent: "center" }}>
              <div className="wf-row">
                {w.perfStats.map((s, k) => (
                  <div key={s} className="wf-card" style={{ flex: 1, padding: 8, borderColor: k === 0 ? YEL : undefined }}>
                    <div className="wf-line wf-line--sm" style={{ width: "60%" }} />
                    <div className="wf-line" style={{ height: 14, width: "45%", color: BLUE }} />
                  </div>
                ))}
              </div>
              <div className="wf-card" style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>
                <div className="wf-box" style={{ width: 34, height: 34, flex: "none", borderRadius: "50%", borderColor: "#15803d", background: "#f0fdf4" }} />
                <div className="wf-col" style={{ gap: 4, flex: 1 }}>
                  <div className="wf-line" style={{ width: "70%" }} />
                  <div className="wf-line wf-line--sm" style={{ width: "50%" }} />
                </div>
                <span className="wf-badge wf-badge--g">SSL</span>
              </div>
              <div className="wf-tag" style={{ color: "#15803d", borderColor: "#bbf7d0", background: "#f0fdf4", alignSelf: "flex-start" }}>{w.shieldNote}</div>
            </div>
            <div className="wf-col" style={{ flex: 0.8, justifyContent: "center" }}>
              <div className="wf-card" style={{ alignItems: "center", gap: 8, borderColor: BLUE }}>
                <div className="wf-box" style={{ width: 54, height: 54, borderRadius: "50%", borderColor: BLUE, background: "#eef3fb" }} />
                <div className="wf-line" style={{ width: "80%" }} />
                <div className="wf-line wf-line--sm" style={{ width: "55%" }} />
              </div>
              {[0, 1].map((k) => (
                <div key={k} className="wf-row">
                  <div className="wf-line wf-line--sm" style={{ flex: 1 }} />
                  <span className="wf-badge wf-badge--g">OK</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    case 8: // Asistente 24/7
      return (
        <div className="wf">
          <div className="wf-row" style={{ background: BLUE, padding: "8px 12px", borderRadius: 4 }}>
            <div className="wf-box" style={{ maxWidth: 55, flex: "0 0 55px", background: "#fff" }} />
            {[70, 60, 55].map((wd, k) => (
              <div key={k} className="wf-line" style={{ width: wd, alignSelf: "center", background: "rgba(255,255,255,0.55)", height: 6 }} />
            ))}
          </div>
          <div className="wf-row">
            <div className="wf-box" style={{ maxWidth: 60, flex: "0 0 60px" }} />
            <div className="wf-col" style={{ gap: 4 }}>
              <div className="wf-line" style={{ width: 90 }} />
              <div className="wf-line wf-line--sm" style={{ width: 60 }} />
            </div>
            <span className="wf-tag" style={{ marginLeft: "auto", color: BLUE, borderColor: BLUE, background: "#eef3fb" }}>{w.assistant}</span>
          </div>
          <div className="wf-col" style={{ flex: 1, justifyContent: "flex-end", gap: 8 }}>
            <div className="wf-bubble">
              <div className="wf-line" style={{ width: "85%" }} />
              <div className="wf-line" style={{ width: "60%" }} />
            </div>
            <div className="wf-bubble wf-bubble--me">
              <div className="wf-line" style={{ width: "70%" }} />
            </div>
            <div className="wf-bubble">
              <div className="wf-line" style={{ width: "90%" }} />
              <div className="wf-line" style={{ width: "75%" }} />
              <div className="wf-line" style={{ width: "50%" }} />
            </div>
            <div className="wf-card" style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
              <div className="wf-line" style={{ flex: 1 }} />
              <span className="wf-btn" style={{ background: BLUE, color: "#fff", borderColor: BLUE }}>{w.send}</span>
            </div>
          </div>
          <div className="wf-tag" style={{ textAlign: "center" }}>
            {w.assistantNote}
          </div>
        </div>
      );
    default: // 9 — Su código, sus reglas (repositorio privado)
      return (
        <div className="wf">
          <div className="wf-row" style={{ background: BLUE_D, padding: "8px 14px", gap: 10, flex: "none", alignItems: "center" }}>
            <div className="wf-box" style={{ width: 22, height: 14, background: "rgba(255,255,255,0.2)", border: "none" }} />
            <div className="wf-line" style={{ width: 120, background: "rgba(255,255,255,0.55)", height: 7 }} />
            <span className="wf-tag" style={{ marginLeft: "auto", color: YEL, borderColor: YEL, background: "rgba(255,214,10,0.12)" }}>Privado</span>
          </div>
          <div className="wf-row" style={{ flex: 1, gap: 0, minHeight: 0 }}>
            <div className="wf-col" style={{ flex: 0.9, background: "#f7f8fb", borderRight: "1px solid #dde3ee", padding: "10px 8px", gap: 6 }}>
              {["src", "public", "app", "components", "lib"].map((f, k) => (
                <div key={f} className="wf-row" style={{ gap: 6, alignItems: "center", paddingLeft: k * 8 }}>
                  <div className="wf-box" style={{ width: 8, height: 8, flex: "none", borderColor: BLUE }} />
                  <div className="wf-line wf-line--sm" style={{ width: 52 + k * 6 }} />
                </div>
              ))}
            </div>
            <div className="wf-col" style={{ flex: 1.4, padding: "10px 14px", gap: 6, justifyContent: "center" }}>
              <div className="wf-row" style={{ gap: 8, alignItems: "center" }}>
                <div className="wf-line" style={{ height: 11, width: "55%" }} />
                <span className="wf-badge wf-badge--g">100%</span>
              </div>
              {[0, 1, 2, 3, 4].map((k) => (
                <div key={k} className="wf-line" style={{ width: `${88 - k * 9}%`, background: k % 2 ? "#dbe4f5" : "#c9d6ee", height: 6 }} />
              ))}
              <div className="wf-card" style={{ flexDirection: "row", alignItems: "center", gap: 10, borderColor: YEL, background: "#fffbe8", padding: 10 }}>
                <div className="wf-box" style={{ width: 26, height: 26, flex: "none", borderRadius: "50%", borderColor: BLUE, background: "#eef3fb" }} />
                <div className="wf-col" style={{ gap: 4, flex: 1 }}>
                  <div className="wf-line" style={{ width: "75%" }} />
                  <div className="wf-line wf-line--sm" style={{ width: "50%" }} />
                </div>
                <span className="wf-btn wf-btn--y" style={{ fontSize: 9 }}>Accesos</span>
              </div>
            </div>
          </div>
          <div className="wf-row" style={{ flex: "none", borderTop: "1px solid #dde3ee", background: "#fff", padding: "8px 14px", gap: 16, alignItems: "center" }}>
            <span style={{ fontSize: 8.5, fontWeight: 700, color: BLUE, letterSpacing: "0.06em", textTransform: "uppercase" }}>energy-injection-systems/web</span>
            <div className="wf-line wf-line--sm" style={{ flex: 1 }} />
            <span className="wf-tag" style={{ color: "#15803d", borderColor: "#bbf7d0", background: "#f0fdf4" }}>Propiedad del cliente</span>
          </div>
        </div>
      );
  }
}

/* ============================================================
   AUTO-AVANCE
   ============================================================ */
function useAutoAdvance(
  active: boolean,
  count: number,
  ms: number,
  sel: number,
  setSel: (i: number) => void,
  paused: boolean,
) {
  useEffect(() => {
    if (!active || paused) return;
    const t = setInterval(() => setSel((sel + 1) % count), ms);
    return () => clearInterval(t);
  }, [active, paused, sel, count, ms, setSel]);
}

/* ============================================================
   SLIDES COMPUESTAS
   ============================================================ */

function DiagnosisSlide({ active, t }: { active: boolean; t: Txt }) {
  const [sel, setSel] = useState(0);
  const [paused, setPaused] = useState(false);
  useAutoAdvance(active, t.problems.length, 5000, sel, setSel, paused);
  const p = t.problems[sel];
  const shot = t.shots[p.shot as keyof Txt["shots"]];
  return (
    <div
      className="eis-diag"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="eis-problems">
        {t.problems.map((pr, i) => (
          <button
            key={pr.n}
            type="button"
            className={`eis-problem${i === sel ? " is-active" : ""}`}
            onClick={() => setSel(i)}
            aria-pressed={i === sel}
          >
            <span className="eis-problem-n">{pr.n}</span>
            <span className="eis-problem-t">{pr.t}</span>
          </button>
        ))}
        <div className="eis-lose">{t.diag.lose}</div>
      </div>
      <div className="eis-diag-detail">
        <span className="eis-tag">
          {t.diag.issueOf} {p.n} {t.diag.of} {t.problems.length}
        </span>
        <h3>{p.t}</h3>
        <p className="eis-diag-cons">
          <b>{t.diag.consequence}</b> {p.c}
        </p>
        <p className="eis-diag-desc">{p.d}</p>
        <Shot
          id={p.shot}
          cls=""
          src={shot.src}
          alt={shot.alt}
          label={shot.label}
          only={Number(p.n)}
        />
      </div>
    </div>
  );
}

function WireframeSlide({ active, t }: { active: boolean; t: Txt }) {
  const [activeMod, setActiveMod] = useState(0);
  const [paused, setPaused] = useState(false);
  useAutoAdvance(active, t.modules.length, 6000, activeMod, setActiveMod, paused);
  const mod = t.modules[activeMod];
  return (
    <div
      className="eis-wire"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="eis-browser">
        <div className="eis-browser-bar">
          <i />
          <i />
          <i />
          <span className="eis-url">energyinjectionsystems.com</span>
        </div>
        <div className="eis-browser-body">
          <ModuleMock i={activeMod} w={t.wf} />
        </div>
      </div>

      <div className="eis-wire-side">
        <div className="eis-mod-list">
          {t.modules.map((m, i) => (
            <button
              key={m.name}
              type="button"
              className={`eis-mod${i === activeMod ? " is-active" : ""}`}
              onClick={() => setActiveMod(i)}
              aria-pressed={i === activeMod}
            >
              <span className="eis-mod-idx">{String(i + 1).padStart(2, "0")}</span>
              <span className="eis-mod-name">{m.name}</span>
              <span className="eis-mod-arrow">→</span>
            </button>
          ))}
        </div>
        <div className="eis-wire-detail">
          <span className="eis-tag">{mod.name}</span>
          <h3>{t.wire.includesTitle}</h3>
          <p>{mod.benefit}</p>
          <ul className="eis-list" style={{ marginTop: 4 }}>
            {mod.includes.map((inc) => (
              <li key={inc} style={{ fontSize: 13 }}>{inc}</li>
            ))}
          </ul>
        </div>
        <div className="eis-incl">
          <span className="eis-incl-label">{t.wire.alsoLabel}</span>
          <div className="eis-incl-chips">
            {t.wire.included.map((c) => (
              <span key={c} className="eis-incl-chip">
                {c}
              </span>
            ))}
          </div>
          <span className="eis-incl-label">{t.wire.integLabel}</span>
          <div className="eis-incl-chips">
            {INTEGRATIONS.map((g) => (
              <span key={g.k} className="eis-incl-chip eis-incl-chip--integ">
                <span className="eis-integ-icon" style={{ color: g.color }}>
                  {g.icon}
                </span>
                {t === TXT.en ? g.en : g.es}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   DECK
   ============================================================ */
export default function EnergyInjectionDeck() {
  const [index, setIndex] = useState(0);
  const [lang, setLang] = useState<Lang>("es");
  const [bubble, setBubble] = useState(false);
  const [bubbleOff, setBubbleOff] = useState(false);
  const t = TXT[lang];
  const total = t.slides.length;

  useEffect(() => {
    if (bubbleOff) return;
    const timer = setTimeout(() => setBubble(true), 5000);
    return () => clearTimeout(timer);
  }, [bubbleOff]);

  const go = useCallback(
    (dir: number) =>
      setIndex((i) => Math.min(total - 1, Math.max(0, i + dir))),
    [total],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        go(1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        go(-1);
      } else if (e.key === "Home") {
        setIndex(0);
      } else if (e.key === "End") {
        setIndex(total - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, total]);

  const dragStart = useRef<{ x: number; y: number } | null>(null);
  const justDragged = useRef(false);
  const onPointerDown = (e: React.PointerEvent) => {
    dragStart.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = dragStart.current;
    dragStart.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      justDragged.current = true;
      go(dx < 0 ? 1 : -1);
    }
  };
  const onClickCapture = (e: React.MouseEvent) => {
    if (justDragged.current) {
      justDragged.current = false;
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <div
      className="eis-deck"
      style={{ "--slide-pct": ((index + 1) / total) * 100 } as React.CSSProperties}
    >
      <header className="eis-bar">
        <div className="eis-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ensor-logo.png" alt="EnsorLogs" />
          <div>
            <div className="eis-brand-name">EnsorLogs</div>
            <div className="eis-brand-sub">{t.brandSub}</div>
          </div>
        </div>
        <div className="eis-progress" aria-hidden>
          <i />
        </div>
        <div className="eis-nav">
          <div className="eis-lang" role="group" aria-label="Language / Idioma">
            {(["es", "en"] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                className={`eis-lang-btn${lang === l ? " is-active" : ""}`}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="eis-btn"
            onClick={() => go(-1)}
            disabled={index === 0}
            aria-label={t.nav.prevAria}
          >
            {t.nav.prev}
          </button>
          <select
            className="eis-btn"
            style={{ cursor: "pointer" }}
            value={index}
            onChange={(e) => setIndex(Number(e.target.value))}
            aria-label={t.nav.gotoAria}
          >
            {t.slides.map((s, i) => (
              <option key={s} value={i}>
                {String(i + 1).padStart(2, "0")} — {s}
              </option>
            ))}
          </select>
          <span className="eis-counter">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
          <button
            type="button"
            className="eis-btn"
            onClick={() => go(1)}
            disabled={index === total - 1}
            aria-label={t.nav.nextAria}
          >
            {t.nav.next}
          </button>
        </div>
      </header>

      <main
        className="eis-stage"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (dragStart.current = null)}
        onClickCapture={onClickCapture}
      >
        {/* 01 — Portada */}
        <SlideShell
          index={0}
          active={index === 0}
          t={t}
        >
          <div className="eis-cover">
            <div className="eis-cover-text">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="eis-cover-logo"
                src="/propuestas/eis/eis-logo.png"
                alt="Energy Injection Systems, LLC"
              />
              <span className="eis-tag">{t.cover.tag}</span>
              <h1 className="eis-h1" style={{ marginTop: 18 }}>
                {t.cover.h1}
              </h1>
              <p className="eis-h2-sub" style={{ marginBottom: 0, maxWidth: "56ch" }}>
                {t.cover.sub}
              </p>
              <div className="eis-cover-meta" style={{ marginTop: 30 }}>
                <span>
                  <b>{t.cover.site}</b> energyinjectionsystems.com
                </span>
                <span>
                  <b>{t.cover.preparedBy}</b>{" "}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/ensor-logo.png"
                    alt="EnsorLogs"
                    style={{ height: 20, verticalAlign: "-4px", marginRight: 6 }}
                  />
                  ensorlogs.com
                </span>
              </div>
            </div>
            <figure className="eis-cover-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/propuestas/eis/eis-hero.jpg" alt="Equipo de Energy Injection Systems" />
              <figcaption>
                <span>{t.cover.caption}</span>
                <b>Brookshire, TX</b>
              </figcaption>
            </figure>
          </div>
        </SlideShell>

        {/* 02 — Diagnóstico */}
        <SlideShell
          index={1}
          active={index === 1}
          t={t}
        >
          <h2 className="eis-h2">{t.diag.h2}</h2>
          <p className="eis-h2-sub">{t.diag.sub}</p>
          <DiagnosisSlide active={index === 1} t={t} />
        </SlideShell>

        {/* 03 — Presencia digital */}
        <SlideShell
          index={2}
          active={index === 2}
          t={t}
        >
          <h2 className="eis-h2">{t.presence.h2}</h2>
          <p className="eis-h2-sub">{t.presence.sub}</p>
          <div className="eis-grid eis-grid--3">
            {t.presence.cards.map((c) => (
              <div
                key={c.tag}
                className={`eis-card${"accent" in c && c.accent ? " eis-card--accent" : ""}`}
              >
                <span className="eis-tag">{c.tag}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="eis-card-img" src={c.img} alt={c.alt} />
                <h3>{c.h3}</h3>
                <p>{c.p}</p>
              </div>
            ))}
          </div>
        </SlideShell>

        {/* 04 — Propuesta de valor: wireframe interactivo */}
        <SlideShell
          index={3}
          active={index === 3}
          t={t}
        >
          <h2 className="eis-h2">{t.wire.h2}</h2>
          <p className="eis-h2-sub" style={{ marginBottom: 14 }}>
            {t.wire.sub}
          </p>
          <WireframeSlide active={index === 3} t={t} />
        </SlideShell>

        {/* 05 — Propuesta de diseño: dispositivos */}
        <SlideShell
          index={4}
          active={index === 4}
          t={t}
        >
          <h2 className="eis-h2">{t.design.h2}</h2>
          <p className="eis-h2-sub" style={{ marginBottom: 14 }}>
            {t.design.sub}
          </p>
          <figure className="eis-devices">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/propuestas/eis/devices.png" alt={t.design.cap} />
            <figcaption>{t.design.cap}</figcaption>
          </figure>
        </SlideShell>

        {/* 06 — Inversión */}
        <SlideShell
          index={5}
          active={index === 5}
          t={t}
        >
          <h2 className="eis-h2">{t.invest.h2}</h2>
          <div className="eis-grid eis-invest-grid" style={{ alignItems: "start" }}>
            <div className="eis-phase eis-phase--main">
              <span className="eis-tag">{t.invest.p1tag}</span>
              <h3 style={{ margin: 0, fontSize: 18 }}>{t.invest.p1title}</h3>
              <div className="eis-phase-price">
                <span className="eis-price-row">
                  <s className="eis-price-was">$2,500</s>
                  <span className="eis-disc">-22%</span>
                </span>
                {t.invest.p1price} <small>USD</small>
              </div>
              <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: "var(--eis-dim)" }}>
                {t.invest.p1note}
              </p>
              <ul className="eis-list eis-list--cols">
                {t.invest.p1list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            </div>
            <div className="eis-phase eis-phase--mini">
              <span className="eis-tag">{t.invest.p2tag}</span>
              <h3 style={{ margin: 0, fontSize: 15 }}>{t.invest.p2title}</h3>
              <div className="eis-phase-price" style={{ fontSize: 24 }}>
                {t.invest.p2price} <small>USD</small>
              </div>
              <ul className="eis-list">
                {t.invest.p2list.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
              <p
                style={{
                  margin: 0,
                  fontSize: 12,
                  fontWeight: 500,
                  color: "var(--eis-dim)",
                  lineHeight: 1.55,
                }}
              >
                {t.invest.p2note}
              </p>
            </div>
          </div>
          <div className="eis-note">
            {t.invest.notes.map((n, i) => (
              <span key={n.b}>
                {i > 0 && <br />}
                <b>{n.b}</b> {n.t}
              </span>
            ))}
          </div>
        </SlideShell>

        {/* 07 — Cierre */}
        <SlideShell
          index={6}
          active={index === 6}
          t={t}
        >
          <div className="eis-why">
            <div className="eis-why-left">
              <span className="eis-kicker">{t.close.kicker}</span>
              <h2 className="eis-h2" style={{ marginBottom: 6 }}>
                {t.close.h2}
              </h2>
              <p className="eis-h2-sub" style={{ marginBottom: 14 }}>
                {t.close.sub}
              </p>
              <div className="eis-why-role">{t.close.role}</div>
              <div className="eis-why-id">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="eis-why-avatar" src="/propuestas/ensor/avatar.webp" alt="EnsorLogs" />
                <ul className="eis-list eis-why-list">
                  {t.close.creds.map((c) => (
                    <li key={c.strong}>
                      <strong>{c.strong}</strong> {c.rest}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="eis-why-photos">
                {t.close.photos.map(([src, alt]) => (
                  <figure key={src}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/propuestas/ensor/${src}`} alt={alt} />
                    <figcaption>{alt}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
            <div className="eis-why-right">
              <a
                className="eis-portfolio"
                href="https://ensorlogs.com/proyectos"
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/propuestas/ensor/portfolio.png" alt="Portfolio de EnsorLogs — proyectos web y aplicaciones" />
                <span className="eis-portfolio-cap">{t.close.portfolioCap}</span>
              </a>
              <div className="eis-why-clients">
                <span className="eis-incl-label">{t.close.clientsLabel}</span>
                <div className="eis-clients">
                  {t.close.clients.map(([domain, desc]) => (
                    <a
                      key={domain}
                      className="eis-client"
                      href={`https://${domain}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <b>{domain}</b>
                      <span>{desc}</span>
                    </a>
                  ))}
                </div>
              </div>
              <div className="eis-close-actions">
                <a
                  className="eis-btn eis-btn--primary"
                  style={{
                    fontSize: 14,
                    padding: "12px 22px",
                    textDecoration: "none",
                  }}
                  href="https://calendly.com/ensorlogs/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.close.schedule}
                </a>
              </div>
              <div style={{ display: "flex", gap: 22 }}>
                <a
                  className="eis-close-link"
                  href="https://ensorlogs.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ensorlogs.com ↗
                </a>
                <a
                  className="eis-close-link"
                  href="https://ensorlogs.com/experience"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.close.expLabel} ↗
                </a>
                <a
                  className="eis-close-link"
                  href="https://github.com/ensorlogs"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
                <a
                  className="eis-close-link"
                  href="https://www.energyinjectionsystems.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  energyinjectionsystems.com ↗
                </a>
              </div>
            </div>
          </div>
        </SlideShell>

        <button
          type="button"
          className="eis-side-arrow eis-side-arrow--prev"
          onClick={() => go(-1)}
          disabled={index === 0}
          aria-label={t.nav.prevAria}
        >
          <span className="eis-side-arrow-txt">{t.nav.prev}</span>
        </button>
        <button
          type="button"
          className="eis-side-arrow eis-side-arrow--next"
          onClick={() => go(1)}
          disabled={index === total - 1}
          aria-label={t.nav.nextAria}
        >
          <span className="eis-side-arrow-txt">{t.nav.next}</span>
        </button>

        {bubble && !bubbleOff && index < total - 1 && (
          <button
            type="button"
            className="eis-bubble-widget"
            onClick={() => {
              setBubbleOff(true);
              setIndex(total - 1);
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="eis-bubble-logo" src="/ensor-logo.png" alt="EnsorLogs" />
            <span className="eis-bubble-text">{t.bubble}</span>
            <span
              className="eis-bubble-x"
              role="button"
              aria-label="Cerrar"
              onClick={(e) => {
                e.stopPropagation();
                setBubbleOff(true);
              }}
            >
              ×
            </span>
          </button>
        )}
      </main>
    </div>
  );
}
