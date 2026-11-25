import type { Locale } from "@/lib/types";

export interface FaqItem {
  q: Record<Locale, string>;
  a: Record<Locale, string>;
}

export const faq: FaqItem[] = [
  {
    q: {
      es: "¿Quién es Ensor y qué hace?",
      en: "Who is Ensor and what does he do?",
    },
    a: {
      es: "Soy ingeniero de sistemas con más de 10 años aplicando tecnología en sectores reales: data, inmobiliaria y turismo. Diseño y construyo sistemas que trabajan solos — desde webs y apps hasta agentes de IA, domótica e infraestructura propia.",
      en: "I'm a systems engineer with 10+ years applying technology to real-world sectors: data, real estate and tourism. I design and build systems that work on their own — from websites and apps to AI agents, domotics and self-hosted infrastructure.",
    },
  },
  {
    q: {
      es: "¿Qué servicios ofrece Ensor.Logs?",
      en: "What services does Ensor.Logs offer?",
    },
    a: {
      es: "Cinco líneas: IA aplicada a negocios (agentes, chatbots, automatización), desarrollo web y apps a medida, domótica e IoT, servidores y self-hosting, y data & marketing (dashboards, reportes automáticos).",
      en: "Five lines: applied AI for business (agents, chatbots, automation), custom web & app development, domotics & IoT, servers & self-hosting, and data & marketing (dashboards, automated reports).",
    },
  },
  {
    q: {
      es: "¿Cómo puede la IA ayudar a mi negocio?",
      en: "How can AI help my business?",
    },
    a: {
      es: "Automatizando lo repetitivo: chatbots que capturan leads 24/7, agentes que procesan documentos o cotizaciones, e IA integrada en los sistemas que ya usas. Menos trabajo manual, más velocidad — sin cambiar toda tu operación.",
      en: "By automating the repetitive: chatbots that capture leads 24/7, agents that process documents or quotes, and AI embedded in the systems you already use. Less manual work, more speed — without changing your whole operation.",
    },
  },
  {
    q: {
      es: "¿Haces agentes de IA para WhatsApp o Instagram?",
      en: "Do you build AI agents for WhatsApp or Instagram?",
    },
    a: {
      es: "Sí — agentes que responden, califican interesados y agendan citas 24/7 por WhatsApp, Instagram y hasta por teléfono. Se entrenan con la info de tu negocio y escalan a un humano cuando hace falta.",
      en: "Yes — agents that answer, qualify leads and book appointments 24/7 on WhatsApp, Instagram and even phone calls. They're trained on your business info and escalate to a human when needed.",
    },
  },
  {
    q: {
      es: "¿Haces páginas web y apps a medida?",
      en: "Do you build custom websites and apps?",
    },
    a: {
      es: "Sí — webs, apps y sistemas a medida con Next.js, Angular y Python. Desde una landing hasta plataformas con cotizadores, backends propios y paneles de administración. Rápidas, seguras y con SEO desde el día uno.",
      en: "Yes — custom websites, apps and systems with Next.js, Angular and Python. From a landing page to full platforms with quoting tools, custom backends and admin panels. Fast, secure, SEO-ready from day one.",
    },
  },
  {
    q: {
      es: "¿Qué es la domótica y para quién sirve?",
      en: "What is home automation and who is it for?",
    },
    a: {
      es: "Es hacer tu casa u oficina inteligente: luces, climas, cámaras, sensores y cerraduras controladas desde el teléfono o por voz. Sirve para hogares, airbnbs, oficinas y comercios — ahorra energía, suma seguridad y comodidad.",
      en: "It's making your home or office smart: lights, AC, cameras, sensors and locks controlled from your phone or by voice. Works for homes, Airbnbs, offices and shops — saves energy, adds security and comfort.",
    },
  },
  {
    q: {
      es: "¿Qué es el self-hosting y por qué me conviene?",
      en: "What is self-hosting and why is it worth it?",
    },
    a: {
      es: "Es correr tus servicios en tu propio servidor en vez de pagar suscripciones: archivos, correo, backups, apps. Tú controlas tus datos, nadie te sube el precio y a largo plazo cuesta menos. Yo lo monto, lo aseguro y te enseño a usarlo.",
      en: "It means running your services on your own server instead of paying subscriptions: files, email, backups, apps. You control your data, nobody raises your price, and long-term it costs less. I set it up, secure it and teach you to use it.",
    },
  },
  {
    q: {
      es: "¿En qué países trabajas?",
      en: "Which countries do you work in?",
    },
    a: {
      es: "Estoy en Venezuela (Caracas) y trabajo de forma presencial en Venezuela y República Dominicana — especialmente Punta Cana. Todo lo demás lo hago remoto: ya he construido sistemas para clientes en EE.UU. y otros países.",
      en: "I'm based in Caracas, Venezuela, and work on-site in Venezuela and the Dominican Republic — especially Punta Cana. Everything else is remote: I've already built systems for clients in the US and other countries.",
    },
  },
  {
    q: {
      es: "¿Cuánto cuesta un proyecto?",
      en: "How much does a project cost?",
    },
    a: {
      es: "Depende del alcance — una landing no cuesta lo mismo que una plataforma con cotizador. Por eso empiezo con un diagnóstico gratis: me cuentas la idea, te digo qué hace falta y te doy una cotización clara antes de escribir una línea de código.",
      en: "It depends on scope — a landing page doesn't cost the same as a platform with a quoting system. That's why I start with a free assessment: you tell me the idea, I tell you what's needed and give you a clear quote before writing a line of code.",
    },
  },
  {
    q: {
      es: "¿Cómo es el proceso de trabajo?",
      en: "What does the working process look like?",
    },
    a: {
      es: "Simple: 1) me cuentas la idea por el formulario o el chat, 2) diagnóstico y propuesta con alcance y precio cerrados, 3) construcción con avances que puedes ver, 4) entrega funcionando — y te enseño a usarlo.",
      en: "Simple: 1) you tell me the idea via the form or the chat, 2) assessment and a proposal with closed scope and price, 3) build with progress you can see, 4) working delivery — and I teach you how to use it.",
    },
  },
  {
    q: {
      es: "¿Das soporte después de entregar?",
      en: "Do you provide support after delivery?",
    },
    a: {
      es: "Sí. Todo lo que entrego queda funcionando y documentado, y ofrezco mantenimiento y mejoras continuas — actualizaciones, monitoreo, nuevas funciones. La idea es que el sistema siga trabajando solo, no que dependas de mí para todo.",
      en: "Yes. Everything I deliver works and is documented, and I offer ongoing maintenance and improvements — updates, monitoring, new features. The goal is a system that keeps working on its own, not one where you depend on me for everything.",
    },
  },
];
