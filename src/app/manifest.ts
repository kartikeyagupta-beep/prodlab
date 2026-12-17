import type { MetadataRoute } from 'next';
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Prodlab',
    short_name: 'Prodlab',
    description: 'Product management practice: library, cases and mock interviews.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F7F7F3',
    theme_color: '#14161A',
    icons: [
      { src: '/brand/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/brand/icon-512.png', sizes: '512x512', type: 'image/png' }
    ]
  };
}
