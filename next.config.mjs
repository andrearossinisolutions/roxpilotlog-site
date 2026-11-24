/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }] },
  async redirects() {
    return [
      { source: "/podcast/ep-1", destination: "/podcast/ep-1-incidente-aereo-di-miami-una-lezione-per-noi-piccoli-piloti", permanent: true },
      { source: "/podcast/ep-2", destination: "/podcast/ep-2-come-costruirsi-uno-stratux-economico", permanent: true },
    ];
  },
};
export default nextConfig;
