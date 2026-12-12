import { NextResponse } from 'next/server';
import { adminDb, syncCommande, signatureValide } from '../../../../lib/saspay';

export const dynamic = 'force-dynamic';

// Notifications SasPay (déclarées dans app.saspay.me → Webhooks).
// Sécurité : le webhook ne fait que déclencher une revérification ; le statut de chaque
// commande est toujours relu directement auprès de l'API SasPay (clé secrète côté serveur).
// On répond donc 200 aux pings de test de SasPay (même avant que le secret soit configuré).

export async function GET() {
  return NextResponse.json({ ok: true, service: 'otniel-saspay-webhook' });
}

export async function HEAD() {
  return new Response(null, { status: 200 });
}

export async function POST(req) {
  const raw = await req.text();
  let evt = {};
  try { evt = JSON.parse(raw); } catch (e) { evt = {}; }
  const type = String(evt.event || evt.type || req.headers.get('x-webhook-event') || '');

  // Ping / test de SasPay ou événement non lié à un paiement : on accuse réception.
  if (!/^transaction\./.test(type)) return NextResponse.json({ ok: true, ignore: type || 'ping' });

  const secret = process.env.SASPAY_WEBHOOK_SECRET;
  if (secret) {
    const ok = signatureValide(
      raw,
      req.headers.get('x-webhook-timestamp'),
      req.headers.get('x-webhook-signature'),
      secret
    );
    if (!ok) return NextResponse.json({ ok: false }, { status: 401 });
  }

  const db = adminDb();
  if (!db) return NextResponse.json({ ok: true, maj: 0, note: 'non_configure' });
  const since = new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString();
  const { data: pending } = await db.from('commandes')
    .select('id, ref, statut, paiement_statut, saspay_session_id')
    .eq('paiement_statut', 'en_attente').not('saspay_session_id', 'is', null)
    .gte('created_at', since).limit(25);
  let maj = 0;
  for (const c of pending || []) {
    try {
      const s = await syncCommande(db, c);
      if (s && s.paiement_statut !== c.paiement_statut) maj++;
    } catch (e) { /* on continue avec les autres commandes */ }
  }
  return NextResponse.json({ ok: true, maj });
}
