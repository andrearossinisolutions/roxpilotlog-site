import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/config";
import { seo, pageSocial, updated } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import SiteBrand from "@/components/SiteBrand";
import OfficialSheet, { SheetLink } from "@/components/OfficialSheet";
import SideProgress, { type ProgressSection } from "@/components/SideProgress";

export const metadata: Metadata = {
  title: seo.campoVolo.title,
  alternates: { canonical: "/campo-volo" },
  description: seo.campoVolo.description,
  ...pageSocial("/campo-volo", seo.campoVolo.title, seo.campoVolo.description, "/dovera-map.webp", "Cartina aeronautica con la posizione del campo volo JFK Dovera Airfield"),
};

const sections: ProgressSection[] = [
  { id: "top", label: "Il campo volo" },
  { id: "pista", label: "Info pista" },
  { id: "webcam", label: "Webcam" },
  { id: "meteo", label: "Meteo weekend" },
  { id: "radar", label: "Radar" },
];

export default function CampoVolo() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Place",
          name: "Campo volo JFK Dovera Airfield",
          description: seo.campoVolo.description,
          url: `${site.url}/campo-volo`,
          address: { "@type": "PostalAddress", addressLocality: "Dovera", addressRegion: "Lombardia", addressCountry: "IT" },
          dateModified: updated.campoVolo,
        }}
      />
      <header className="nav">
        <div className="nav-inner">
          <SiteBrand />
          <nav>
            <Link href="/">← Torna al sito</Link>
          </nav>
        </div>
      </header>

      <SideProgress sections={sections} autoAdvance={false} />

      <main id="top" className="article wide">
        <section className="ep-hero">
          <p className="eyebrow">Il mio campo volo</p>
          <h1>{seo.campoVolo.title}</h1>
          <p className="lead">{seo.campoVolo.description}</p>
          <Image src="/dovera-map.webp" alt="Cartina aeronautica con la posizione del campo volo JFK Dovera Airfield" width={2000} height={1148} priority style={{ width: "100%", height: "auto", borderRadius: 12, marginTop: 24 }} />
        </section>

        <section id="pista">
          <h2>Info pista</h2>
          <ul className="field-info">
            <li>📐 <b>Pista in erba</b> di 380 m, orientamento <b>16 / 34</b></li>
            <li>⛰️ <b>Altitudine pista:</b> 253 ft</li>
            <li>🔁 <b>Circuiti standard SX</b> a 1000 ft QNH</li>
            <li>↗️ <b>Verticale pista</b> a 1500 ft QNH</li>
            <li>📍 <b>Punti di riporto per l'avvicinamento:</b> N1 (Spino/Pandino), E1 (Monte Cremasco), S1 (Sud Dovera), W1(Fracchia/Fracina). <SheetLink sheet="chart">🗺️ Consultare la mappa AvioPortolano</SheetLink></li>
            <li>🅿️ <b>Parcheggio</b> sul piazzale in erba sempre disponibile</li>
            <li>🏠 <b>Hangar:</b> difficile, ma consiglio di sentire comunque il gestore al bisogno. <SheetLink sheet="scheda">📞 Contatti sulla scheda AvioPortolano</SheetLink> o qui sotto</li>
            <li>🍝 <b>Pranzo nei weekend</b> quasi sempre disponibile, consigliata prenotazione. <SheetLink sheet="scheda">📞 Contatti sulla scheda AvioPortolano</SheetLink> o qui sotto</li>
            <li>⚠️ <b>Pista 09/27, di 200 m, solo per paramotore</b> e simili!</li>
          </ul>
          <OfficialSheet />
        </section>

        <section id="webcam">
          <h2>Webcam sul campo</h2>
          <p className="muted">📹 <b>Guarda il campo volo in diretta</b> e controlla com'è la situazione prima di partire.</p>
          <div className="live">
            <iframe src={site.webcamUrl} title="Webcam del campo volo" loading="lazy" allow="fullscreen" allowFullScreen />
          </div>
        </section>

        <section id="meteo">
          <h2>Meteo del weekend</h2>
          <div className="weather-embed">
            <iframe src={site.weekendWeatherUrl} title="Meteo Weekend" loading="lazy" />
          </div>
        </section>

        <section id="radar">
          <h2>Traffico aereo sul campo</h2>
          <p className="muted">🛬 <b>Gli aeromobili attorno al mio campo volo</b> in tempo reale, grazie a SafeSky.</p>
          <div className="live clickable">
            <iframe src={site.safeskyUrl} title="Traffico aereo in tempo reale (SafeSky)" loading="lazy" tabIndex={-1} />
            <a className="map-overlay" href={site.safeskyUrl} target="_blank" rel="noopener noreferrer" aria-label="Apri il radar del campo volo a schermo intero">
              <span>Apri il radar →</span>
            </a>
          </div>
          <a className="more" href={site.safeskyUrl} target="_blank" rel="noopener noreferrer">Apri a schermo intero →</a>
        </section>

        <section className="field-outro">
          <Image src="/logo.png" alt="Logo RoxPilotLog" width={160} height={160} />
          <h2>Ti aspetto a Dovera!</h2>
          <p className="muted">Prima di partire controlla meteo e NOTAM, e scrivimi per qualsiasi dubbio: sarò felice di accoglierti. 🛩️☀️</p>
          <div className="actions">
            <a className="btn primary" href={`mailto:${site.email}`}>✉️ Scrivimi una mail</a>
            <a className="btn" href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a className="btn" href={site.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
            <a className="btn" href={site.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
          </div>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} RoxPilotLog</footer>
    </>
  );
}
