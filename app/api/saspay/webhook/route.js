import { NextResponse } from 'next/server';
import { adminDb, syncCommande, signatureValide } from '../../../../lib/saspay';

export const dynamic = 'force-dynamic';

// Notifications SasPay (à déclarer dans app.saspay.me → Webhooks).
// La signature est vérifiée ; on revérifie ensuite chaque commande en attente auprès de SasPay.
export async function POST(req) {
  const raw = await req.text();
  const ok = signatureValide(
    raw,
    req.headers.get('x-webhook-timestamp'),
    req.headers.get('x-webhook-signature'),
    process.env.SASPAY_WEBHOOK_SECRET
  );
  if (!ok) return NextResponse.json({ ok: false }, { status: 403 });

  let evt = {};
  try { evt = JSON.parse(raw); } catch (e) { evt = {}; }
  const type = evt.event || req.headers.get('x-webhook-event') || '';
  if (!/^transaction\./.test(type)) return NextResponse.json({ ok: true, ignore: type });

  const db = adminDb();
  if (!db) return NextResponse.json({ ok: false }, { status: 503 });
  const since = new Date(Date.now() - 3 * 24 * 3600 * 1000).toISOString();
  const { data: pending } = await db.from('commandes')
    .select('id, ref, statut, paiement_statut, saspay_session_id')
    .eq('paiement_statut', 'en_attente').not('saspay_session_id', 'is', null)
    .gte('created_at', since).limit(25);
  let maj = 0;
  for (const c of pending || []) {
    const s = await syncCommande(db, c);
    if (s.paiement_statut !== c.paiement_statut) maj++;
  }
  return NextResponse.json({ ok: true, maj });
}
