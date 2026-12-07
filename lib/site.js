// Adresse publique du site. Quand le nom de domaine sera branché, il suffira de
// définir NEXT_PUBLIC_SITE_URL dans Vercel (ex. https://www.otnielgalerie.com)
// ou de changer la valeur ci-dessous.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://otniel-website.vercel.app').replace(/\/$/, '');
export const SITE_NAME = 'Otniel Galerie';
export const OG_IMAGE = { url: '/og-image.jpg', width: 1200, height: 630, alt: 'Otniel Galerie — art africain contemporain à Abidjan' };

export function pageMeta(path, title, description, extra = {}) {
  const full = `${title} · ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: 'website', locale: 'fr_FR', siteName: SITE_NAME, url: path, title: full, description, images: [OG_IMAGE] },
    twitter: { card: 'summary_large_image', title: full, description, images: [OG_IMAGE.url] },
    ...extra
  };
}

export const ORG_JSONLD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['ArtGallery', 'Store'],
      '@id': `${SITE_URL}/#galerie`,
      name: SITE_NAME,
      alternateName: 'Otniel Designer',
      url: SITE_URL,
      logo: `${SITE_URL}/icon-512.png`,
      image: `${SITE_URL}/og-image.jpg`,
      description: "Galerie d'art africain contemporain à Abidjan : statues-lampes, masques muraux, lampes en wax, mobilier et décoration faits main par l'artiste Sadia Guy Otniel.",
      telephone: '+2250584863213',
      priceRange: '15000 - 180000 FCFA',
      currenciesAccepted: 'XOF',
      paymentAccepted: 'Orange Money, MTN MoMo, Moov Money, Wave, Espèces',
      address: { '@type': 'PostalAddress', addressLocality: 'Abidjan', addressCountry: 'CI' },
      areaServed: { '@type': 'Country', name: "Côte d'Ivoire" },
      founder: { '@id': `${SITE_URL}/#artiste` },
      sameAs: ['https://web.facebook.com/otnieldesigner01', 'https://www.tiktok.com/@otnielgalerie.03']
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#artiste`,
      name: 'Sadia Guy Otniel',
      jobTitle: 'Artiste plasticien',
      url: `${SITE_URL}/artiste`,
      worksFor: { '@id': `${SITE_URL}/#galerie` },
      nationality: { '@type': 'Country', name: "Côte d'Ivoire" }
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#site`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: 'fr',
      publisher: { '@id': `${SITE_URL}/#galerie` }
    }
  ]
};
