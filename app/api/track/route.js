import { NextResponse } from 'next/server';
import { adminDb } from '../../../lib/saspay';

export const dynamic = 'force-dynamic';

// Mesure d'audience anonyme : aucune adresse IP ni donnée personnelle n'est enregistrée.
const EVTS = new Set(['page', 'duree', 'oeuvre', 'acheter', 'ajout', 'commande', 'paye']);
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp\/|headless|lighthouse|pingdom|monitor/i;

const cut = (v, n) => (typeof v === 'string' && v ? v.slice(0, n) : null);

function appareil(ua) {
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(ua)) return 'Tablette';
  if (/mobi|iphone|ipod|android/i.test(ua)) return 'Mobile';
  return 'Ordinateur';
}

// Canal d'arrivée : paramètre utm_source, sinon site d'origine, sinon navigateur intégré d'une appli.
function canal(ref, utm, ua) {
  const s = String(utm || '').toLowerCase();
  const h = String(ref || '').toLowerCase();
  const test = (re) => re.test(s) || re.test(h);
  if (test(/tiktok/)) return 'TikTok';
  if (test(/instagram/)) return 'Instagram';
  if (test(/facebook|^fb$|fb\.|messenger/)) return 'Facebook';
  if (test(/whatsapp|wa\.me/)) return 'WhatsApp';
  if (test(/google/)) return 'Google';
  if (test(/bing|yahoo|duckduckgo|ecosia|qwant|yandex/)) return 'Autres moteurs';
  if (test(/linkedin|lnkd/)) return 'LinkedIn';
  if (test(/twitter|^x$|t\.co/)) return 'X (Twitter)';
  if (test(/youtube/)) return 'YouTube';
  if (/musical_ly|bytedance|tiktok/i.test(ua)) return 'TikTok';
  if (/instagram/i.test(ua)) return 'Instagram';
  if (/fban|fbav|fb_iab/i.test(ua)) return 'Facebook';
  if (s) return s.slice(0, 40);
  if (h) return 'Autres sites';
  return 'Direct';
}

export async function POST(req) {
  const ua = req.headers.get('user-agent') || '';
  if (BOT.test(ua)) return new NextResponse(null, { status: 204 });
  let b = {};
  try { b = JSON.parse(await req.text()); } catch (e) { return new NextResponse(null, { status: 204 }); }
  const evt = String(b.e || '');
  const sid = cut(b.s, 40);
  if (!EVTS.has(evt) || !sid || !/^[a-z0-9-]{8,40}$/i.test(sid)) return new NextResponse(null, { status: 204 });
  const page = cut(b.p, 120);
  if (page && page.startsWith('/admin')) return new NextResponse(null, { status: 204 });

  const db = adminDb();
  if (!db) return new NextResponse(null, { status: 204 });
  let ville = req.headers.get('x-vercel-ip-city');
  try { ville = ville ? decodeURIComponent(ville) : null; } catch (e) { ville = null; }
  const row = {
    sid,
    evt,
    page,
    oeuvre_id: cut(b.o, 40),
    canal: canal(cut(b.r, 200), cut(b.u, 60), ua),
    pays: cut(req.headers.get('x-vercel-ip-country'), 2),
    ville: cut(ville, 60),
    appareil: appareil(ua),
    duree: evt === 'duree' ? Math.max(0, Math.min(1800, Math.round(Number(b.d) || 0))) : null
  };
  if (evt === 'duree' && !row.duree) return new NextResponse(null, { status: 204 });
  try { await db.from('visites').insert(row); } catch (e) { /* la mesure ne doit jamais gêner le site */ }
  return new NextResponse(null, { status: 204 });
}
