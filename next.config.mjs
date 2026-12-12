/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  // heyfinla.com/fatura-kontrol is a separate app (fatura-validator repo), served via multi-zones.
  async rewrites() {
    const zone = process.env.FATURA_KONTROL_URL;
    if (!zone) return [];
    return [
      // Vercel serves analytics at the zone's root, not under its basePath; must come first.
      { source: "/fatura-kontrol/_vercel/:path+", destination: `${zone}/_vercel/:path+` },
      { source: "/fatura-kontrol", destination: `${zone}/fatura-kontrol` },
      { source: "/fatura-kontrol/:path+", destination: `${zone}/fatura-kontrol/:path+` },
    ];
  },
};
export default nextConfig;
