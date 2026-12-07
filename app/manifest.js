export default function manifest() {
  return {
    name: 'Otniel Galerie',
    short_name: 'Otniel',
    description: "Art africain contemporain à Abidjan — boutique en ligne.",
    start_url: '/',
    display: 'standalone',
    background_color: '#FBF5EE',
    theme_color: '#6B3626',
    lang: 'fr',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
    ]
  };
}
