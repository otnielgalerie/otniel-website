import './mobile.css';
export const metadata = {
  title: { default: 'Otniel Galerie — Art africain contemporain à Abidjan', template: '%s · Otniel Galerie' },
  description: "Statues lumineuses, masques monumentaux, lampes en wax : découvrez et achetez les œuvres de Sadia Guy Otniel, à Abidjan.",
  icons: { icon: '/favicon.svg' },
  openGraph: { title: 'Otniel Galerie', description: "Art africain contemporain à Abidjan — boutique en ligne.", locale: 'fr_FR', type: 'website' }
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#FBF5EE' };

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
