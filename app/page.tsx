import { site } from "@/lib/config";
import { getChannelVideos, getPlaylistVideos } from "@/lib/youtube";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import { seo } from "@/lib/seo";
import Link from "next/link";
import VideoGrid from "@/components/VideoGrid";
import LatestCarousel from "@/components/LatestCarousel";
import SiteBrand from "@/components/SiteBrand";
import NavMenu from "@/components/NavMenu";
import SideProgress from "@/components/SideProgress";

export const revalidate = 3600;

export default async function Home() {
  const [latest, pilotLog, podcast] = await Promise.all([
    getChannelVideos(site.channelId, 5),
    getPlaylistVideos(site.pilotLogPlaylistId, 4),
    getPlaylistVideos(site.podcastPlaylistId, 4),
  ]);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "WebSite", name: "RoxPilotLog", url: site.url, inLanguage: "it", description: seo.home.description },
            {
              "@type": "Person",
              name: "Andrea Rossini",
              url: site.url,
              sameAs: [site.youtube, site.instagram, site.tiktok, site.spotifyUrl],
            },
          ],
        }}
      />
      <header className="nav">
        <div className="nav-inner">
          <SiteBrand />
          <NavMenu />
        </div>
      </header>

      <SideProgress />

      <main id="top">
        <section className="hero">
          <div className="hero-text">
          <p className="eyebrow">Andrea Rossini</p>
          <h1>RoxPilotLog</h1>
          <p className="lead">
            Pensavo che volare fosse un beneficio per pochi, e poi…
            Io sono Andrea, benvenuto nel mio video-diario di volo!
            Dall'esperienza di pilota per un giorno, al mio aereo, ed a tutto quello che verrà... 🛩️☀️
          </p>
          <div className="actions">
            <a className="btn primary" href={site.youtube} target="_blank" rel="noopener noreferrer">Iscriviti su YouTube</a>
            <a className="btn" href={site.instagram} target="_blank" rel="noopener noreferrer">Seguimi su Instagram</a>
            <a className="btn" href={site.tiktok} target="_blank" rel="noopener noreferrer">Guardami su TikTok</a>
          </div>
          </div>
          <Image className="hero-logo" src="/logo.png" alt="Logo RoxPilotLog" width={900} height={900} priority />
        </section>

        <section id="chi-sono" className="about">
          <h2>Ciao a tutti!</h2>
          <p>
            Mi chiamo <b>Andrea</b>, sono un <b>pilota VDS</b>, e volo un <b>Savannah</b> basato ad est di Milano. ✈️
          </p>
          <p>
            Sul mio canale, e su questo sito, racconto le mie <b>avventure in giro per l'Italia</b>: troverai il racconto di voli emozionanti, avventure e sventure aeronautiche, passeggeri speciali, paesaggi mozzafiato, e tutto quello che si impara volando con un aereo ultraleggero.
          </p>
          <p>
            Trovi i miei <b>video di volo</b> su YouTube, ed il nuovo podcast <b>Chiacchiere Sottovento</b>, in cui parliamo di attualità aeronautica direttamente dal campo volo.
            Buona visione, e cieli sereni! 🛩️☀️
          </p>
        </section>

        <section id="voli">
          <h2>I miei voli</h2>
          <p className="muted">🗺️ <b>Tutte le rotte che ho volato</b>, dal campo volo ai posti più lontani, e quelle che sto già pianificando per il prossimo decollo.</p>
          <div className="legend">
            <span><i className="line done" /> Voli fatti</span>
            <span><i className="line planned" /> Voli pianificati</span>
          </div>
          <div className="live map">
            <iframe src={site.flightsMapUrl} title="Mappa dei miei voli" loading="lazy" tabIndex={-1} />
            <a className="map-overlay" href={site.flightsMapUrl} target="_blank" rel="noopener noreferrer" aria-label="Apri la mappa dei voli a schermo intero">
              <span>Apri la mappa →</span>
            </a>
          </div>
          <a className="more" href={site.flightsMapUrl} target="_blank" rel="noopener noreferrer">Apri la mappa a schermo intero →</a>
        </section>

        <section id="ultime">
          <h2>Ultime pubblicazioni</h2>
          <LatestCarousel videos={latest.slice(0, 5)} />
          <a className="more" href={site.youtube} target="_blank" rel="noopener noreferrer">Guarda tutti i video →</a>
          <div className="actions">
            <a className="btn primary" href={site.youtube} target="_blank" rel="noopener noreferrer">Iscriviti su YouTube</a>
            <a className="btn" href={site.instagram} target="_blank" rel="noopener noreferrer">Seguimi su Instagram</a>
            <a className="btn" href={site.tiktok} target="_blank" rel="noopener noreferrer">Guardami su TikTok</a>
          </div>
        </section>

        <section id="pilotlog">
          <h2>Pilot Log</h2>
          <p className="muted">🎥 <b>I miei ultimi voli</b> più significativi: paesaggi mozzafiato, e passeggeri speciali. Non perderli!</p>
          <VideoGrid videos={pilotLog} />
          <a className="more" href={`https://www.youtube.com/playlist?list=${site.pilotLogPlaylistId}`} target="_blank" rel="noopener noreferrer">Guarda tutta la playlist →</a>
        </section>

        <section id="podcast">
          <p className="eyebrow">Nuovo podcast</p>
          <h2>Chiacchiere Sottovento</h2>
          <p className="muted">🛩️ <b>Parliamo di attualità aeronautica</b> direttamente dal campo volo mentre ci teniamo allenati con l'aereo, con l'obiettivo di cercare di capire insieme cosa possiamo portarci a casa da quello che succede nel mondo del volo, e che possa essere utile anche a noi piloti di piccoli aerei leggeri, o come nel mio caso addirittura ultraleggeri. 🛬</p>
          {site.podcastPlaylistId && (
            <>
              <h3 className="ep-list-title">Gli episodi su YouTube</h3>
              <VideoGrid videos={podcast} emptyMessage="Presto la prima puntata!" />
            </>
          )}
          <h3 className="ep-list-title">Gli episodi su Spotify</h3>
          <div className="podcast">
            <iframe
              title="Chiacchiere Sottovento su Spotify"
              src={`https://open.spotify.com/embed/show/${site.spotifyShowId}`}
              height="352" loading="lazy" allow="encrypted-media; clipboard-write; fullscreen"
            />
            <div className="actions">
              <a className="btn primary" href={site.spotifyUrl} target="_blank" rel="noopener noreferrer">Ascolta su Spotify</a>
              {site.podcastPlaylistId && (
                <a className="btn" href={`https://www.youtube.com/playlist?list=${site.podcastPlaylistId}`} target="_blank" rel="noopener noreferrer">Playlist su YouTube</a>
              )}
            </div>
          </div>
          <h3 className="ep-list-title">Tutti gli episodi, da leggere</h3>
          <ul className="ep-list">
            {site.episodes.map((e) => (
              <li key={e.n}>
                <Link href={e.href}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={e.cover} alt={`Copertina dell'episodio ${e.n}: ${e.title}`} loading="lazy" />
                  <div>
                    <span className="eyebrow">Episodio {e.n}</span>
                    <h4>{e.title}</h4>
                    <p>{e.summary}</p>
                    <span className="more">Leggi l'articolo →</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="campo">
          <p className="eyebrow">Il mio campo volo</p>
          <h2>Vieni a trovarmi a Dovera</h2>
          <p className="muted">🛬 Pista in erba, circuito standard e parcheggio sempre disponibile: qui trovi <b>radar del traffico in tempo reale</b>, <b>meteo del weekend</b> e tutte le info per venirmi a trovare.</p>
          <div className="actions">
            <Link className="btn primary" href="/campo-volo">Scopri il campo volo</Link>
            <a className="btn" href={site.youtube} target="_blank" rel="noopener noreferrer">Iscriviti su YouTube</a>
            <a className="btn" href={site.instagram} target="_blank" rel="noopener noreferrer">Seguimi su Instagram</a>
            <a className="btn" href={site.tiktok} target="_blank" rel="noopener noreferrer">Guardami su TikTok</a>
          </div>
        </section>

        <section id="progetti">
          <h2>I miei progetti</h2>
          <p className="muted">🛠️ <b>Strumenti che ho creato</b> per chi vola.</p>
          <div className="projects">
            {site.projects.map((p) => (
              <a key={p.url} className="project" href={p.url} target="_blank" rel="noopener noreferrer">
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <span className="more">Apri →</span>
              </a>
            ))}
          </div>
        </section>

        <section id="contatti" className="contacts">
          <h2>Contatti</h2>
          <p className="muted">📱 <b>Seguimi sui social</b> e mandami un messaggio, oppure scrivimi a <a className="more" href={`mailto:${site.email}`}>{site.email}</a>.</p>
          <div className="actions">
            <a className="btn" href={site.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
            <a className="btn" href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a className="btn" href={site.tiktok} target="_blank" rel="noopener noreferrer">TikTok</a>
            <a className="btn" href={site.spotifyUrl} target="_blank" rel="noopener noreferrer">Spotify</a>
            <a className="btn primary" href={`mailto:${site.email}`}>✉️ Scrivimi una mail</a>
          </div>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} RoxPilotLog</footer>
    </>
  );
}
