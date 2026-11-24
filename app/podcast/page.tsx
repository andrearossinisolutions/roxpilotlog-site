import type { Metadata } from "next";
import { site } from "@/lib/config";
import { seo, pageSocial, updated } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import SiteBrand from "@/components/SiteBrand";
import NavMenu from "@/components/NavMenu";
import EpisodeList from "@/components/EpisodeList";

export const metadata: Metadata = {
  title: seo.podcast.title,
  description: seo.podcast.description,
  alternates: { canonical: "/podcast" },
  ...pageSocial("/podcast", seo.podcast.title, seo.podcast.description, "/podcast/ep2-cover.webp", "Copertina di Chiacchiere Sottovento"),
};

export default function PodcastIndex() {
  const playlistUrl = `https://www.youtube.com/playlist?list=${site.podcastPlaylistId}`;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "PodcastSeries",
          name: "Chiacchiere Sottovento",
          description: seo.podcast.description,
          url: `${site.url}/podcast`,
          inLanguage: "it",
          author: { "@type": "Person", name: "Andrea Rossini" },
          sameAs: [site.spotifyUrl, playlistUrl],
          dateModified: updated.podcast,
        }}
      />
      <header className="nav">
        <div className="nav-inner">
          <SiteBrand />
          <NavMenu />
        </div>
      </header>

      <main id="top" className="article">
        <section className="ep-hero">
          <p className="eyebrow">Podcast</p>
          <h1>{seo.podcast.title}</h1>
          <p className="lead">{seo.podcast.description}</p>
          <div className="actions">
            <a className="btn primary" href={site.spotifyUrl} target="_blank" rel="noopener noreferrer">Ascolta su Spotify</a>
            <a className="btn" href={playlistUrl} target="_blank" rel="noopener noreferrer">Playlist su YouTube</a>
          </div>
        </section>
        <section>
          <h2>Gli episodi</h2>
          <EpisodeList />
        </section>
      </main>
    </>
  );
}
