import { NextResponse } from 'next/server';
import { adminDb, syncCommande } from '../../../../lib/saspay';

export const dynamic = 'force-dynamic';

// Le site appelle cette adresse au retour de SasPay : on redemande l'état réel du paiement.
export async function GET(req) {
  const ref = (new URL(req.url).searchParams.get('ref') || '').slice(0, 40);
  if (!/^OG-[0-9A-Z-]+$/.test(ref)) return NextResponse.json({ ok: false, error: 'reference_invalide' }, { status: 400 });
  const db = adminDb();
  if (!db) return NextResponse.json({ ok: false, error: 'paiement_non_configure' }, { status: 503 });
  const { data: cmd } = await db.from('commandes')
    .select('id, ref, statut, paiement_statut, saspay_session_id, total_connu, client_nom')
    .eq('ref', ref).maybeSingle();
  if (!cmd) return NextResponse.json({ ok: false, error: 'commande_introuvable' }, { status: 404 });
  const s = await syncCommande(db, cmd);
  return NextResponse.json({
    ok: true, ref: cmd.ref, total: cmd.total_connu,
    prenom: (cmd.client_nom || '').split(/\s+/)[0] || '',
    paiement_statut: s.paiement_statut
  });
}
