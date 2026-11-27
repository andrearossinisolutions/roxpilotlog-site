// Titoli e description delle pagine: una sola fonte, usata sia dai metadati sia dall'<h1>.
// Limiti: title <= 70 caratteri, description <= 160 (vedi `npm run check:seo`).
export const seo = {
  home: {
    title: "RoxPilotLog – Video di volo VDS e podcast di aviazione",
    description:
      "Pensavo che volare fosse un beneficio per pochi, e poi… Io sono Andrea, benvenuto nel mio video-diario di volo, dal Savannah al podcast Chiacchiere Sottovento.",
  },
  campoVolo: {
    title: "Vieni a trovarmi a Dovera",
    description:
      "Tutto quello che ti serve per organizzare una visita: informazioni sulla pista, meteo del weekend e traffico aereo in tempo reale.",
  },
  podcast: {
    title: "Chiacchiere Sottovento, il podcast di aviazione leggera",
    description:
      "Parliamo di attualità aeronautica direttamente dal campo volo e cerchiamo di capire cosa possiamo portarci a casa noi piloti di piccoli aerei e ultraleggeri.",
  },
  ep1: {
    title: "Incidente aereo di MIAMI: Una lezione per NOI piccoli piloti?",
    description:
      "L'incidente del Boeing 767 cargo Amazon Prime Air a Miami: cosa possiamo portarci a casa noi piloti di piccoli aerei leggeri e ultraleggeri.",
  },
  ep2: {
    title: "Come costruirsi uno Stratux con meno di 100 euro!",
    description:
      "Cos'è lo Stratux, come costruirlo da soli con meno di 100 euro e come integrarlo con SafeSky e con il vostro EFB per avere il quadro del traffico.",
  },
} as const;

const ogImage = (url: string, alt: string) => [{ url, width: 1200, height: 630, alt }];

// Metadati Open Graph e Twitter di una pagina (Next non unisce `openGraph` con quello del layout).
export function pageSocial(path: string, title: string, description: string, image = "/og-default.png", alt = "RoxPilotLog") {
  return {
    openGraph: {
      type: "website" as const,
      siteName: "RoxPilotLog",
      locale: "it_IT",
      url: path,
      title,
      description,
      images: ogImage(image, alt),
    },
    twitter: { card: "summary_large_image" as const, title, description, images: [image] },
  };
}

// Data di ultima modifica del contenuto di ogni pagina (per la sitemap), da aggiornare a mano.
export const updated = {
  home: "2026-11-24",
  campoVolo: "2026-11-24",
  podcast: "2026-11-24",
  ep1: "2026-10-22",
  ep2: "2026-11-25",
} as const;
