import { NextResponse } from 'next/server';
import { adminDb } from '../../../../lib/saspay';

export const dynamic = 'force-dynamic';

// Gestion des comptes de l'espace administrateur (réservée au propriétaire).
// Le mot de passe saisi par le propriétaire est provisoire : le collaborateur
// doit le remplacer à sa première connexion (user_metadata.must_change_pw).

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function caller(req, db) {
  const auth = req.headers.get('authorization') || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : '';
  if (!token) return null;
  const { data, error } = await db.auth.getUser(token);
  if (error || !data || !data.user || !data.user.email) return null;
  const email = data.user.email.toLowerCase();
  const { data: row } = await db.from('admins').select('email, role').eq('email', email).maybeSingle();
  return row ? { email, role: row.role || 'collaborateur' } : null;
}

const fail = (error, status) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req) {
  const db = adminDb();
  if (!db) return fail('non_configure', 503);
  const me = await caller(req, db);
  if (!me) return fail('non_autorise', 401);
  if (me.role !== 'proprietaire') return fail('reserve_proprietaire', 403);

  let b = {};
  try { b = await req.json(); } catch (e) { return fail('requete_invalide', 400); }
  const nom = String(b.nom || '').trim().slice(0, 80);
  const email = String(b.email || '').trim().toLowerCase();
  const password = String(b.password || '');
  if (nom.length < 2) return fail('nom_requis', 400);
  if (!EMAIL.test(email)) return fail('email_invalide', 400);
  if (password.length < 8) return fail('mdp_trop_court', 400);

  const { data: exist } = await db.from('admins').select('email').eq('email', email).maybeSingle();
  if (exist) return fail('deja_admin', 409);

  const { data: created, error } = await db.auth.admin.createUser({
    email, password, email_confirm: true,
    user_metadata: { nom, must_change_pw: true }
  });
  if (error) {
    const dup = /already|registered|exists/i.test(error.message || '');
    return fail(dup ? 'compte_existe' : 'creation_impossible', dup ? 409 : 502);
  }
  const { error: e2 } = await db.from('admins').insert({ email, nom, role: 'collaborateur' });
  if (e2) {
    try { await db.auth.admin.deleteUser(created.user.id); } catch (e) {}
    return fail('creation_impossible', 502);
  }
  return NextResponse.json({ ok: true, email, nom });
}

export async function DELETE(req) {
  const db = adminDb();
  if (!db) return fail('non_configure', 503);
  const me = await caller(req, db);
  if (!me) return fail('non_autorise', 401);
  if (me.role !== 'proprietaire') return fail('reserve_proprietaire', 403);
  let b = {};
  try { b = await req.json(); } catch (e) { return fail('requete_invalide', 400); }
  const email = String(b.email || '').trim().toLowerCase();
  if (!email || email === me.email) return fail('suppression_impossible', 400);
  const { data: row } = await db.from('admins').select('email, role').eq('email', email).maybeSingle();
  if (!row) return fail('introuvable', 404);
  if (row.role === 'proprietaire') return fail('suppression_impossible', 400);

  // 1. Retrait de l'accès à l'admin, 2. suppression du compte de connexion.
  await db.from('admins').delete().eq('email', email);
  try {
    for (let page = 1; page <= 10; page++) {
      const { data } = await db.auth.admin.listUsers({ page, perPage: 200 });
      const users = (data && data.users) || [];
      const u = users.find((x) => (x.email || '').toLowerCase() === email);
      if (u) { await db.auth.admin.deleteUser(u.id); break; }
      if (users.length < 200) break;
    }
  } catch (e) { /* l'accès est déjà retiré */ }
  return NextResponse.json({ ok: true });
}
