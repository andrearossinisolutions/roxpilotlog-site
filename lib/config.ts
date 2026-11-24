export const site = {
  name: "RoxPilotLog",
  url: "https://roxpilotlog.com",
  youtube: "https://www.youtube.com/@RoxPilotLog",
  instagram: "https://www.instagram.com/roxpilotlog/",
  tiktok: "https://www.tiktok.com/@roxpilotlog",
  spotifyShowId: "1lbtzgmdJ8aFvNBxlDo0Go",
  email: "andrea@rossinisolutions.com",
  spotifyUrl: "https://open.spotify.com/show/1lbtzgmdJ8aFvNBxlDo0Go?si=vnZA_sDZSUGqcfwIzCUyeA",
  safeskyUrl: "https://live-next.safesky.app/tv/FqWmtvIOeoo6Kf8tMa1tFA",
  weekendWeatherUrl: "https://logbook.rossinisolutions.com/embed/weekend-weather/IoXXMj2jLnvaUGCqpZYvjKEkOa10mu9I",
  webcamUrl: "https://rtsp.me/embed/7dR3n4dy/",
  projects: [
    { name: "Logbook", url: "https://logbook.rossinisolutions.com/", description: "Gestione logbook smart per noleggiatori ed aerei in comproprietà" },
    { name: "GPX Overfly", url: "https://gpxoverfly.rossinisolutions.com/", description: "Sorvola i tuoi voli pianificati prima di decollare" },
  ],
  episodes: [
    { n: 2, href: "/podcast/ep-2-come-costruirsi-uno-stratux-economico", title: "Come costruirsi uno Stratux economico", summary: "Ricevitore ADS-B fai da te con circa 100 euro, da collegare a SafeSky e SkyDemon.", cover: "/podcast/ep2-cover.webp" },
    { n: 1, href: "/podcast/ep-1-incidente-aereo-di-miami-una-lezione-per-noi-piccoli-piloti", title: "Incidente aereo di Miami: una lezione per noi piccoli piloti?", summary: "Approccio non stabilizzato, plan continuation bias e il coraggio di riattaccare.", cover: "/podcast/ep1-cover.webp" },
  ],
  flightsMapUrl: "https://logbook.rossinisolutions.com/public-map/i-kQlnl4YYlmB0BxcAEbqniQLC3DCxKZ",
  channelId: "UCO8OHa7V3ngRAfjzNR25P4g",
  pilotLogPlaylistId: "PLVwu8xWOTXDMzy8DIBlLEr-wYTGGN4EFC",
  // ID della playlist YouTube di "Chiacchiere Sottovento" (https://www.youtube.com/playlist?list=<ID>).
  // Imposta NEXT_PUBLIC_PODCAST_PLAYLIST_ID in .env.local oppure scrivilo qui.
  podcastPlaylistId: process.env.NEXT_PUBLIC_PODCAST_PLAYLIST_ID ?? "PLZVr68rKYZ0M",
};
