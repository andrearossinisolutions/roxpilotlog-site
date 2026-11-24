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
