import { SITE_URL } from '../lib/site';
export default function sitemap() {
  const now = new Date();
  const pages = [
    ['', 1.0, 'weekly'],
    ['/boutique', 0.9, 'daily'],
    ['/artiste', 0.8, 'monthly'],
    ['/actualites', 0.7, 'weekly'],
    ['/photographie', 0.6, 'monthly'],
    ['/contact', 0.7, 'yearly']
  ];
  return pages.map(([p, priority, changeFrequency]) => ({ url: `${SITE_URL}${p || '/'}`, lastModified: now, changeFrequency, priority }));
}
