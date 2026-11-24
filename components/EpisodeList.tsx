import Link from "next/link";
import { site } from "@/lib/config";

export default function EpisodeList() {
  return (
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
  );
}
