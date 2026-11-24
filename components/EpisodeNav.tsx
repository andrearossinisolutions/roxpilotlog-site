import Link from "next/link";
import { site } from "@/lib/config";

// Collegamenti all'episodio precedente e al successivo (gli episodi in config sono dal più recente).
export default function EpisodeNav({ n }: { n: number }) {
  const prev = site.episodes.find((e) => e.n === n - 1);
  const next = site.episodes.find((e) => e.n === n + 1);
  return (
    <nav className="ep-nav" aria-label="Altri episodi">
      {prev ? (
        <Link className="ep-nav-prev" href={prev.href} rel="prev">
          <span className="eyebrow">← Episodio precedente</span>
          <strong>{prev.title}</strong>
        </Link>
      ) : <span />}
      {next ? (
        <Link className="ep-nav-next" href={next.href} rel="next">
          <span className="eyebrow">Episodio successivo →</span>
          <strong>{next.title}</strong>
        </Link>
      ) : <span />}
      <Link className="ep-nav-all" href="/podcast">Tutti gli episodi di Chiacchiere Sottovento</Link>
    </nav>
  );
}
