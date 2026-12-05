/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [{ source: '/produit', destination: '/boutique', permanent: false }];
  },
  async headers() {
    return [
      { source: '/img/:id', headers: [{ key: 'Content-Type', value: 'image/jpeg' }, { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/img/79385cc195dfcbbf4cde3e72aa9e1112', headers: [{ key: 'Content-Type', value: 'image/png' }] },
      { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }
    ];
  }
};
export default nextConfig;
