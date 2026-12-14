import './mobile.css';
import Tracker from './Tracker';
import { SITE_URL, SITE_NAME, OG_IMAGE, ORG_JSONLD } from '../lib/site';

const DESC = "Galerie d'art africain contemporain à Abidjan : statues-lampes, masques muraux, lampes en wax et mobilier faits main par Sadia Guy Otniel. Boutique en ligne, livraison en Côte d'Ivoire.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Otniel Galerie — Art africain contemporain à Abidjan", template: '%s · Otniel Galerie' },
  description: DESC,
  applicationName: SITE_NAME,
  authors: [{ name: 'Sadia Guy Otniel' }],
  creator: 'Sadia Guy Otniel',
  publisher: SITE_NAME,
  keywords: ['Otniel Galerie', 'Otniel Designer', 'Sadia Guy Otniel', 'galerie d’art Abidjan', 'art africain contemporain', 'statue lampe africaine', 'masque mural africain', 'lampe wax', 'décoration africaine', 'artisanat ivoirien', 'œuvre d’art Côte d’Ivoire', 'acheter art africain en ligne'],
  category: 'art',
  alternates: { canonical: '/' },
  icons: {
    icon: [{ url: '/favicon.ico', sizes: '48x48' }, { url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }]
  },
  manifest: '/manifest.webmanifest',
  openGraph: { type: 'website', locale: 'fr_FR', siteName: SITE_NAME, url: '/', title: "Otniel Galerie — Art africain contemporain à Abidjan", description: DESC, images: [OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: "Otniel Galerie — Art africain contemporain à Abidjan", description: DESC, images: [OG_IMAGE.url] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  formatDetection: { telephone: true, email: false, address: false },
  other: { 'geo.region': 'CI', 'geo.placename': 'Abidjan' }
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#FBF5EE' };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }} />
      </head>
      <body style={{ margin: 0 }}>{children}<Tracker /></body>
    </html>
  );
}
