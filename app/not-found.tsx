import type { Metadata } from "next";
import Link from "next/link";
import SiteBrand from "@/components/SiteBrand";
import NavMenu from "@/components/NavMenu";

export const metadata: Metadata = { title: "Pagina non trovata" };

export default function NotFound() {
  return (
    <>
      <header className="nav">
        <div className="nav-inner">
          <SiteBrand />
          <NavMenu />
        </div>
      </header>
      <main id="top" className="article">
        <section className="ep-hero">
          <p className="eyebrow">Errore 404</p>
          <h1>Questa pagina non esiste</h1>
          <p className="lead">Il link potrebbe essere vecchio o scritto male. Da qui puoi ripartire.</p>
          <div className="actions">
            <Link className="btn primary" href="/">Torna al sito</Link>
            <Link className="btn" href="/podcast">Gli episodi del podcast</Link>
            <Link className="btn" href="/campo-volo">Il campo volo</Link>
          </div>
        </section>
      </main>
    </>
  );
}
