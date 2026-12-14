import { NextResponse } from 'next/server';
import { saspay, saspayKey, adminDb } from '../../../lib/saspay';
import { SITE_URL } from '../../../lib/site';

export const dynamic = 'force-dynamic';

const txt = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

function newRef() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return 'OG-' + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) + '-' + Math.random().toString(36).slice(2, 6).toUpperCase();
}

// Indique au site si le paiement en ligne est activé (clés présentes dans Vercel).
export async function GET() {
  return NextResponse.json({ actif: Boolean(saspayKey() && process.env.SUPABASE_SERVICE_ROLE_KEY) });
}

// Crée la commande puis une session de paiement SasPay ; renvoie l'adresse de paiement.
export async function POST(req) {
  if (!saspayKey()) return NextResponse.json({ ok: false, error: 'paiement_non_configure' }, { status: 503 });
  const db = adminDb();
  if (!db) return NextResponse.json({ ok: false, error: 'paiement_non_configure' }, { status: 503 });

  let b;
  try { b = await req.json(); } catch (e) { return NextResponse.json({ ok: false, error: 'requete_invalide' }, { status: 400 }); }

  const nom = txt(b.client_nom, 120), tel = txt(b.client_tel, 30), email = txt(b.client_email, 160);
  const livraison = b.livraison === 'pickup' ? 'pickup' : 'home';
  if (nom.length < 2 || tel.length < 6 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: 'coordonnees_invalides' }, { status: 400 });
  }
  const items = Array.isArray(b.articles) ? b.articles.slice(0, 30) : [];
  if (!items.length) return NextResponse.json({ ok: false, error: 'panier_vide' }, { status: 400 });

  // Les prix sont relus dans la base : le navigateur ne peut pas les modifier.
  const ids = [...new Set(items.map((x) => x && x.id).filter((x) => typeof x === 'string'))];
  if (ids.length === 0 || items.some((x) => !x || typeof x.id !== 'string')) {
    return NextResponse.json({ ok: false, error: 'prix_sur_demande' }, { status: 400 });
  }
  const { data: rows, error: e1 } = await db.from('oeuvres').select('id, nom, prix, prix_promo, statut, visible').in('id', ids);
  if (e1) return NextResponse.json({ ok: false, error: 'base_indisponible', detail: String(e1.message || '').slice(0, 200) }, { status: 502 });
  const map = new Map((rows || []).map((r) => [r.id, r]));
  let total = 0;
  const articles = [];
  for (const it of items) {
    const o = map.get(it.id);
    if (o && o.prix_promo > 0 && o.prix_promo < o.prix) o.prix = o.prix_promo;
    if (!o || !o.visible || !o.prix) return NextResponse.json({ ok: false, error: 'prix_sur_demande', oeuvre: it.id }, { status: 400 });
    if (o.statut === 'vendue') return NextResponse.json({ ok: false, error: 'oeuvre_vendue', oeuvre: o.nom }, { status: 409 });
    total += o.prix;
    articles.push({ id: o.id, nom: o.nom, detail: txt(it.detail, 200), prix: o.prix, img: txt(it.img, 300) });
  }

  const ref = newRef();
  const row = {
    ref, client_nom: nom, client_tel: tel, client_email: email,
    commune: livraison === 'home' ? txt(b.commune, 80) || null : null,
    adresse: livraison === 'home' ? txt(b.adresse, 300) || null : null,
    livraison, paiement: 'Paiement en ligne (SasPay)', note: txt(b.note, 1000) || null,
    total_connu: total, articles, paiement_statut: 'en_attente'
  };
  const { data: cmd, error: e2 } = await db.from('commandes').insert(row).select('id').single();
  if (e2 || !cmd) return NextResponse.json({ ok: false, error: 'commande_non_enregistree', detail: String((e2 && e2.message) || '').slice(0, 200) }, { status: 502 });

  let r;
  try {
    r = await saspay('/checkout-sessions/', {
    method: 'POST',
    body: {
      amount: total.toFixed(2),
      currency: 'XOF',
      country: 'CI',
      description: 'Otniel Galerie — commande ' + ref,
      customer_name: nom,
      customer_email: email,
      customer_phone: tel,
      return_url: SITE_URL + '/panier/retour?ref=' + encodeURIComponent(ref),
      metadata: { ref, commande_id: cmd.id }
    }
    });
  } catch (e) {
    r = { ok: false, status: 0, data: null, raw: { message: String(e && e.message || e) } };
  }
  const url = r.data && r.data.checkout_url;
  if (!r.ok || !url) {
    await db.from('commandes').update({ paiement_statut: 'echouee', note: (row.note ? row.note + ' — ' : '') + 'Session SasPay non créée (' + r.status + ')' }).eq('id', cmd.id);
    const raw = r.raw || {};
    const msg = raw.message || raw.detail || raw.error || (raw.errors && JSON.stringify(raw.errors)) || '';
    const detail = 'SasPay ' + r.status + (msg ? ' : ' + (typeof msg === 'string' ? msg : JSON.stringify(msg)) : '');
    console.error('[saspay] checkout', r.status, JSON.stringify(raw).slice(0, 500));
    return NextResponse.json({ ok: false, error: 'saspay_indisponible', ref, detail: detail.slice(0, 240) }, { status: 502 });
  }
  await db.from('commandes').update({ saspay_session_id: r.data.id || null }).eq('id', cmd.id);
  return NextResponse.json({ ok: true, ref, total, checkout_url: url });
}
