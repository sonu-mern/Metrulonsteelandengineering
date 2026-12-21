export default function manifest() {
  return {
    name: 'Metrulon Steel and Engineering Pvt. Ltd.',
    short_name: 'Metrulon Steel',
    description: 'Steel pipes, fittings and flanges manufacturer and exporter in Mumbai.',
    start_url: '/',
    display: 'standalone',
    background_color: '#061A44',
    theme_color: '#0A2E73',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  }
}
