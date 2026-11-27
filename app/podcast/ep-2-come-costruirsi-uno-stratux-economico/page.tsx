import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/config";
import { seo, pageSocial, updated } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import EpisodeNav from "@/components/EpisodeNav";
import { getPlaylistVideos } from "@/lib/youtube";
import SiteBrand from "@/components/SiteBrand";
import NavMenu from "@/components/NavMenu";
import SideProgress, { type ProgressSection } from "@/components/SideProgress";
import Image from "next/image";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: seo.ep2.title,
  alternates: { canonical: "/podcast/ep-2-come-costruirsi-uno-stratux-economico" },
  description: seo.ep2.description,
  ...pageSocial("/podcast/ep-2-come-costruirsi-uno-stratux-economico", seo.ep2.title, seo.ep2.description, "/podcast/ep2-cover.webp", "Copertina di Chiacchiere Sottovento, episodio 2"),
};

const sections: ProgressSection[] = [
  { id: "top", label: "Episodio 2" },
  { id: "video", label: "Guarda l'episodio" },
  { id: "iniziamo", label: "Iniziamo" },
  { id: "stratux", label: "Lo Stratux" },
  { id: "componenti", label: "Cosa serve acquistare" },
  { id: "montaggio", label: "Montaggio" },
  { id: "safesky", label: "SafeSky" },
  { id: "conclusione", label: "Conclusione" },
];

const parts = [
  { name: "Case", note: "Stampabile in 3D, oppure qualsiasi contenitore adatto", url: "https://www.thingiverse.com/thing:1489389/files", price: "Gratis" },
  { name: "RTL-SDR", note: "Chip RTL2832U", url: "https://it.aliexpress.com/item/1005009774079836.html", price: "€ 18,49" },
  { name: "Antenna 1090 MHz", note: "Attacco SMA", url: "https://it.aliexpress.com/item/1005010335422338.html", price: "€ 6,61" },
  { name: "Raspberry Pi 3B", note: "Da rivenditore autorizzato", url: "https://www.melopero.com/shop/boards/pi3/raspberrypi3modelb-2/", price: "€ 38,00" },
  { name: "Micro SD", note: "8 GB bastano, meglio SanDisk o Kingston", url: "https://www.amazon.it/SanDisk-Ultra-microSDHC-Adapter-100MB/dp/B08HVWJM8C", price: "€ 21,69" },
  { name: "Cavo Micro-USB", note: "Micro-USB → USB-A", url: "https://it.aliexpress.com/item/1005006861660989.html", price: "€ 1,69" },
];

export default async function Episode2() {
  const videos = await getPlaylistVideos(site.podcastPlaylistId, 50);
  const video = videos.find((v) => /Ep\.?\s*2\b/i.test(v.title)) ?? videos.find((v) => /stratux/i.test(v.title));
  const playlistUrl = `https://www.youtube.com/playlist?list=${site.podcastPlaylistId}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "PodcastEpisode",
          name: seo.ep2.title,
          description: seo.ep2.description,
          url: `${site.url}/podcast/ep-2-come-costruirsi-uno-stratux-economico`,
          image: `${site.url}/podcast/ep2-cover.webp`,
          inLanguage: "it",
          episodeNumber: 2,
          dateModified: updated.ep2,
          author: { "@type": "Person", name: "Andrea Rossini" },
          partOfSeries: { "@type": "PodcastSeries", name: "Chiacchiere Sottovento", url: site.spotifyUrl },
        }}
      />
      <header className="nav">
        <div className="nav-inner">
          <SiteBrand />
          <NavMenu />
        </div>
      </header>

      <SideProgress sections={sections} autoAdvance={false} />

      <main id="top" className="article">
        <section className="ep-hero">
          <p className="eyebrow">Chiacchiere Sottovento · Episodio 2</p>
          <h1>{seo.ep2.title}</h1>
          <p className="lead">
            Ciao a tutti, mi chiamo Andrea, sono un pilota VDS, e volo un Savannah basato ad est di Milano. Uno degli incidenti più temuti in aviazione è la <b>collisione in volo</b>, e tra i sistemi che ci possono aiutare ce n'è uno molto sottovalutato nel mondo dell'aeronautica non certificata: oggi vi mostro come costruirvelo in casa, <b>spendendo davvero pochissimo</b>!
          </p>

          {video ? (
            <div className="live" id="video">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                title={video.title}
                loading="lazy"
                allow="accelerometer; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            </div>
          ) : (
            <Image className="ep-cover" src="/podcast/ep2-cover.webp" alt="Chiacchiere Sottovento – Episodio 2: Stratux" width={1280} height={720} priority />
          )}
          <div className="actions">
            {video && <a className="btn primary" href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">Guarda su YouTube</a>}
            <a className="btn" href={site.spotifyUrl} target="_blank" rel="noopener noreferrer">Ascolta su Spotify</a>
            <a className="btn" href={playlistUrl} target="_blank" rel="noopener noreferrer">Playlist su YouTube</a>
          </div>
          <p className="lead">
            L'idea di <b>Chiacchiere Sottovento</b> è quella di <b>parlare di attualità aeronautica direttamente dal campo volo</b> mentre ci teniamo allenati con l'aereo, così da non sembrare un professorino dietro a una scrivania, anche perché, soprattutto in aviazione, sono solamente un pivello! Il mio obiettivo è cercare di <b>capire insieme cosa possiamo portarci a casa da quello che succede nel mondo del volo</b>, e che possa essere utile anche a noi piloti di piccoli aerei leggeri, o come nel mio caso addirittura ultraleggeri.
          </p>
          <p className="lead">
            Oggi partiamo da un fatto di cronaca recente, una <b>collisione in volo tra due velivoli</b> in fase di atterraggio, per parlare di uno strumento che può aiutarci a prevenire situazioni simili: lo <b>Stratux</b>. Vedremo cos'è, come costruirlo da soli con <b>meno di €100</b>, e come integrarlo con SafeSky e con il vostro EFB per avere un quadro del traffico ancora più completo.
          </p>
        </section>

        <section id="iniziamo">
          <h2>Iniziamo</h2>
          <p>
            Sabato 10 ottobre 2026 un aereo acrobatico e un ultraleggero <b>si sono scontrati in volo</b> durante la fase di atterraggio. Il primo è riuscito comunque a completare l'atterraggio in pista. Il pilota dell'ultraleggero, invece, ha perso il controllo del mezzo e ha azionato il <b>paracadute balistico</b>, che porta a terra non il singolo pilota ma l'intero aereo. Si è salvato, e alla stampa si è definito come un "miracolato".
          </p>
          <figure className="ep-figure">
            <Image src="/podcast/ep2-incidente.webp" alt="I resti dell'ultraleggero dopo la collisione in volo" width={774} height={516} />
            <figcaption className="ep-credit">
              Foto: <a className="ep-link" href="https://www.ansa.it/sito/notizie/cronaca/2026/10/10/due-ultraleggeri-si-scontrano-in-volo-a-sassuolo-uno-precipita_8c68ccaf-ca10-4f67-a633-53f42ad6e3e0.html" target="_blank" rel="noopener noreferrer">ANSA</a>
            </figcaption>
          </figure>
          <p>
            Ovviamente non abbiamo ancora notizie ufficiali sulla dinamica dell'evento, e non sta a noi ipotizzarne le cause. Possiamo però dire che senza il paracadute, probabilmente, l'esito sarebbe stato ben peggiore. Ma <b>il paracadute è l'ultima barriera</b>, quella che interviene quando tutto il resto non ha funzionato. E non esiste miglior medicina della prevenzione: <b>sapere dove si trovano gli altri velivoli intorno a noi</b> è uno strumento sempre più essenziale.
          </p>
        </section>

        <section id="stratux">
          <h2>Lo Stratux</h2>
          <p>
            Lo Stratux è un piccolo <b>ricevitore ADS-B</b> che vi portate in cabina e che mostra sul vostro tablet, tramite l'app di navigazione che usate, il traffico intorno a voi: un aiuto in più per la situational awareness.
          </p>
          <p className="ep-quote">
            Lo Stratux è <b>solo un ricevitore</b>: ascolta quello che trasmettono gli altri, ma non trasmette nulla. Non vi rende visibili, ma solo consapevoli. È un ausilio non certificato: non va confuso con transponder o TCAS, e non va mai considerato l'unico riferimento per la separazione dal traffico.
          </p>
          <figure className="ep-figure">
            <Image src="/podcast/ep2-stratux.jpg" alt="Un ricevitore Stratux assemblato in case bianco con antenne" width={1500} height={994} />
          </figure>
          <p>
            Il progetto è un software libero e open source, nato nel 2015 e portato avanti da una comunità di piloti e sviluppatori. Da pochi giorni è entrato nella sua <b>versione stabile</b>, e ci tenevo a pubblicare qualcosa di completamente aggiornato, quindi scusate il ritardo. È stato anche rifatto il <a className="ep-link" href="https://stratux.com" target="_blank" rel="noopener noreferrer">sito ufficiale</a>, ora molto esaustivo, anche nella descrizione dei componenti necessari. Lì trovate anche link per acquistare i prodotti già assemblati, ma costano parecchio di più e spesso includono componenti che a noi non servono.
          </p>
          <p>
            I kit già montati costano <b>300-400 euro</b>, e ci sono prodotti commerciali con la stessa funzione di base che arrivano anche a più di 500. Costruendolo da soli la spesa scende a <b>circa un centinaio di euro</b>, e chiunque, seguendo questa guida passo per passo, è in grado di farlo.
          </p>
        </section>

        <section id="componenti">
          <h2>Cosa serve acquistare</h2>

          <h3>Raspberry Pi</h3>
          <p>
            È la mente del sistema, il computerino su cui gira tutto il software. Io avevo scelto lo <b>Zero 2W</b>, che con le versioni precedenti di Stratux sembrava ben supportato, ma con la nuova versione stabile non è tra i modelli consigliati, quindi sto migrando su un vecchio <b>Pi 3B+</b> (praticamente uguale al 3B) che avevo in casa. Il <b>4B</b> funziona, ma scalda e consuma di più. Il <b>Pi 5</b> è sconsigliato dal progetto stesso: performance molto superiori al necessario, più calore, costo più alto e procedure di installazione diverse da quelle di questo video. Il 3B costa 40-50 euro: prendetelo dai rivenditori autorizzati elencati sul sito Raspberry Pi e diffidate dei prezzi molto più alti di certi marketplace.
          </p>

          <h3>RTL-SDR</h3>
          <p>
            SDR sta per "Software Defined Radio": una piccola radio USB che lascia al software il compito di decodificare il segnale. Le economiche cinesi con chip <b>RTL2832U</b> vanno benissimo, e potete cercare proprio questa sigla. Evitate i kit con due chiavette e due antenne: costano di più e la seconda coppia serve per l'UAT, che è americano e in Europa non serve. Se in futuro vi servisse, la comprate a parte e la collegate.
          </p>

          <h3>Antenna 1090 MHz</h3>
          <p>
            Deve essere ottimizzata per i <b>1090 MHz</b>. A volte si trova in bundle con la chiavetta: se il prezzo è accettabile conviene prenderle insieme. Se le acquistate separate, scegliete il classico attacco <b>SMA</b>, maschio sulla chiavetta e femmina lato antenna, così le sostituite facilmente in futuro.
          </p>

          <h3>Micro SD</h3>
          <p>
            Bastano <b>8 GB</b>, ma non risparmiate sulla marca: meglio SanDisk o Kingston, perché una scheda scadente rischia di corrompersi con le continue scritture del sistema.
          </p>

          <h3>Alimentazione e case</h3>
          <p>
            Per il 3B serve un cavo <b>micro-USB → USB-A</b>, quello dei vecchi caricatori dei telefoni, con la forma un po' a trapezio da un lato e una normalissima USB "grande" dall'altro (il 4B si alimenta invece con un cavo USB-C). Collegatelo a una porta che eroghi <b>almeno 2 ampere</b>, con particolare attenzione ai power bank: con meno, lo Stratux può riavviarsi di continuo. Per il case, in rete ce ne sono parecchi già pronti o da stampare in 3D; in alternativa va bene qualsiasi contenitore con un buco per il cavo e, meglio, per l'antenna. Io per iniziare ho usato il case del Raspberry che avevo già, con la chiavetta attaccata con dello scotch: non è bello, ma funziona.
          </p>

          <h3>Dove comprare</h3>
          <p>
            La microSD conviene prenderla su Amazon, dove la qualità è garantita e arriva subito. Per dongle SDR e antenna si risparmia parecchio ordinando dalla Cina, ad esempio su AliExpress, mettendo in conto qualche settimana di attesa.
          </p>

          <h3>L'elenco dei componenti che ho trovato per voi</h3>
          <div className="ep-table-wrap">
            <table className="ep-table">
              <thead>
                <tr><th>Componente</th><th>Link</th><th>Prezzo</th></tr>
              </thead>
              <tbody>
                {parts.map((p) => (
                  <tr key={p.name}>
                    <td><b>{p.name}</b><small>{p.note}</small></td>
                    <td><a href={p.url} target="_blank" rel="noopener noreferrer">Apri il link ↗</a></td>
                    <td>{p.price}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr><td><b>Totale</b></td><td></td><td><b>€ 86,48</b></td></tr>
              </tfoot>
            </table>
          </div>
          <p className="muted">Se alcuni componenti dovessero diventare indisponibili, scrivetemelo nei commenti del video che trovate qui in alto, e provvederò ad aggiornarli o a suggerirvene di alternativi!</p>
        </section>

        <section id="montaggio">
          <h2>Montaggio</h2>
          <ol className="ep-causes">
            <li><b>Scaricate l'immagine</b> già pronta del sistema da <a className="ep-link" href="https://stratux.com/download/" target="_blank" rel="noopener noreferrer">stratux.com/download</a>.</li>
            <li><b>Scrivetela sulla micro SD</b> con il Raspberry Pi Imager (specificando l'immagine custom appena scaricata), con <a className="ep-link" href="https://etcher.balena.io/#download-etcher" target="_blank" rel="noopener noreferrer">balenaEtcher</a> o con qualsiasi altro programma per scrivere immagini disco. Pochi minuti e fatto.</li>
            <li><b>Inserite la micro SD</b> nello slot del Raspberry Pi ancora spento, collegate la chiavetta RTL-SDR con l'antenna 1090 già avvitata, e infine l'alimentazione.</li>
            <li><b>Collegatevi alla rete Wi-Fi "stratux"</b> dal tablet, che il sistema crea da solo dopo un minuto o due. Lasciatela com'è, senza nemmeno impostare password. Il dispositivo vi avviserà che non c'è internet: è normale, ignorate l'avviso e restate collegati.</li>
            <li><b>Attivate lo Stratux nell'app EFB</b> (SkyDemon, ForeFlight o quella che preferite), scegliendo il dispositivo Stratux o un generico dispositivo <b>GDL-90</b>. Il GDL-90 è il protocollo, il "linguaggio" comune con cui i ricevitori di traffico mandano i dati alle app di navigazione.</li>
          </ol>
          <p>
            E qui la parte bella: <b>niente terminale, niente comandi strani, niente setup da nerd</b>. Il sistema parte da solo e inizierete a vedere il traffico intorno a voi.
          </p>
          <p>
            C'è anche un'<b>interfaccia web di configurazione</b>: collegati alla rete "stratux", aprite dal browser <a className="ep-link" href="http://192.168.10.1" target="_blank" rel="noopener noreferrer"><b>192.168.10.1</b></a> per controllare lo stato dei componenti, fare aggiornamenti software senza terminale o vedere i traffici rilevati su una semplice mappa. Io, prima di portarlo sull'aereo, l'avevo appoggiato sul davanzale di casa, e una volta rilevati un po' di aerei sopra la Svizzera ho detto "ok, funziona".
          </p>
          <p>In cabina, due consigli pratici:</p>
          <div className="ep-takeaways">
            <div>
              <span>1</span>
              <p><b>Alimentazione:</b> un normale power bank va bene, oppure la presa USB dell'aereo, se ce l'avete.</p>
            </div>
            <div>
              <span>2</span>
              <p><b>Antenna e posizionamento:</b> antenna in verticale e con buona vista del cielo, per esempio sul cruscotto. Fissate bene cavi e dispositivo lontano dai comandi.</p>
            </div>
          </div>
        </section>

        <section id="safesky">
          <h2>SafeSky</h2>
          <p>
            Spingiamoci oltre. Se collegate lo Stratux direttamente all'EFB vedrete solo il traffico che capta da solo, cioè essenzialmente aerei con <b>transponder Mode S</b> che trasmettono la propria posizione a 1090 MHz. Chi non ha un transponder Mode S, o non ha proprio un transponder, e magari usa <b>SafeSky</b> per trasmettere la propria posizione, non verrà mai visto dallo Stratux, perché quei dati viaggiano via internet.
          </p>
          <p>
            La mia soluzione: invece di collegare lo Stratux all'EFB, l'ho collegato a SafeSky. Serve la versione <b>SafeSky Premium</b>, un abbonamento annuale dal costo ridicolo, poche decine di euro l'anno. SafeSky aggrega il traffico ADS-B dello Stratux e quello via internet degli altri piloti, e da lì ho fatto un secondo collegamento verso SkyDemon, il mio EFB.
          </p>
          <p>
            Non è obbligatorio: c'è chi preferisce tenere le due app separate, magari SafeSky sul telefono e l'EFB su un tablet dedicato. Io preferisco far confluire tutto su SkyDemon e tenere comunque SafeSky in vista in una piccola porzione di schermo.
          </p>
          <ol className="ep-causes">
            <li>In SafeSky, con abbonamento attivo, abilitate nelle impostazioni la <b>condivisione del traffico verso SkyDemon</b> (o l'EFB che usate).</li>
            <li>Nella sezione dei <b>rilevatori di traffico</b> di SafeSky aggiungete il vostro Stratux, restando connessi al Wi-Fi "stratux".</li>
            <li>Prima del volo, attivate l'impostazione <b>"Forza posizione SafeSky"</b> nel menù generale dei dispositivi esterni (vedi il box qui sotto).</li>
            <li>In SkyDemon, nelle impostazioni di connettività, abilitate <b>GDL-90</b> e avviate il volo scegliendo la stessa fonte di dati, che invia SafeSky: la mappa si centra sulla vostra posizione e compaiono tutti i traffici, sia quelli captati dallo Stratux sia quelli della rete SafeSky, filtrati secondo i criteri che avete impostato (distanza, differenza di quota).</li>
          </ol>
          <p>
            Un dettaglio importante sulla <b>posizione</b>. Il mio Stratux non ha un modulo GPS: non l'ho acquistato perché ho già quello dell'iPad. Il problema è che, quando collegate un dispositivo esterno, a quanto hanno spiegato gli sviluppatori di SafeSky sui loro forum, SkyDemon si aspetta che anche la posizione arrivi dall'esterno, e non riesce a localizzarci se lo Stratux non ha il suo modulo GPS. Per evitarlo, il team di SafeSky ha predisposto un'impostazione ad hoc nel menù generale dei dispositivi esterni, che si chiama <b>"Forza posizione SafeSky"</b>: quando SafeSky invia i dati a SkyDemon, prende il traffico dallo Stratux ma la <b>posizione dal GPS interno</b> del tablet (o del telefono).
          </p>
          <p>
            In questi giorni SafeSky si è aggiornato: oltre al layout, è cambiata la modalità di volo e l'interfaccia verso i dispositivi esterni, e da utilizzatore e sviluppatore software di professione posso dire che ora è <b>molto meglio</b>. Prima, cliccando su Vola, bisognava scegliere tra "Location services" e "Stratux", ma selezionando Stratux SkyDemon non riceveva la posizione, quindi sceglievo Location services, di fatto interrompendo la comunicazione con lo Stratux. Ora è tutto integrato: c'è un solo tasto <b>Vola</b>, che recupera in automatico i dati dai dispositivi esterni, e con "Forza posizione SafeSky" si risolve anche il problema della posizione su SkyDemon.
          </p>
          <p className="ep-quote">
            Per il traffico via internet di SafeSky serve una connessione. Il dispositivo su cui gira SafeSky deve quindi essere connesso <b>contemporaneamente</b> al Wi-Fi dello Stratux e a internet tramite SIM: un tablet con SIM dati, oppure SafeSky sul telefono. I dispositivi moderni gestiscono la doppia connessione senza configurazioni particolari.
          </p>
          <p>
            Il risultato è un quadro molto più completo, perché non vedete più soltanto i traffici con transponder Mode S. La mia opinione personale: <b>credo fermamente nella situational awareness aggiuntiva di SafeSky</b>. Nel volo da diporto sportivo, dove tantissimi velivoli non hanno e non avranno mai un transponder Mode S, potersi vedere a vicenda fa davvero la differenza. Non sostituisce l'occhio fuori, ma è un livello di sicurezza in più, e con lo Stratux collegato si limitano anche i problemi di connettività in volo di cui spesso ci si lamenta. Per me vale ampiamente il piccolo investimento.
          </p>
        </section>

        <section id="conclusione">
          <h2>Conclusione</h2>
          <p>
            Spero vi sia piaciuto entrare un po' nel dettaglio tecnico di come costruire il vostro Stratux economico, e di come integrarlo nel vostro EFB per avere una situational awareness più completa in cabina, a un prezzo abbordabile.
          </p>
          <p>
            Scrivetemi nei commenti: avete già sentito parlare, o addirittura costruito, uno Stratux? Usate SafeSky o altre soluzioni simili? Avete domande su passaggi che non ho chiarito abbastanza? Vi risponderò molto volentieri! Grazie per essere stati qui, e… alla prossima!
          </p>
          <EpisodeNav n={2} />
          <Image className="ep-logo" src="/logo.png" alt="Logo RoxPilotLog" width={900} height={900} sizes="(max-width: 440px) 90vw, 400px" />
          <div className="actions">
            <a className="btn primary" href={site.youtube} target="_blank" rel="noopener noreferrer">Iscriviti su YouTube</a>
            <a className="btn" href={site.instagram} target="_blank" rel="noopener noreferrer">Seguimi su Instagram</a>
            <a className="btn" href={site.tiktok} target="_blank" rel="noopener noreferrer">Guardami su TikTok</a>
            <Link className="btn" href="/">Torna al sito</Link>
          </div>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} RoxPilotLog</footer>
    </>
  );
}
