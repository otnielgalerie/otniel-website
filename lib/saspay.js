// Paiement en ligne SasPay — code exécuté UNIQUEMENT côté serveur (routes /api).
// Les clés secrètes viennent des variables d'environnement Vercel, jamais du code.
import crypto from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL } from './config';

export function saspayKey() {
  return process.env.SASPAY_SECRET_KEY || '';
}

function baseUrl() {
  return saspayKey().startsWith('sk_test_') ? 'https://sandbox-api.saspay.me/api/v1' : 'https://api.saspay.me/api/v1';
}

export async function saspay(path, { method = 'GET', body } = {}) {
  const res = await fetch(baseUrl() + path, {
    method,
    headers: { Authorization: 'Bearer ' + saspayKey(), 'Content-Type': 'application/json', Accept: 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store'
  });
  let json = null;
  try { json = await res.json(); } catch (e) { json = null; }
  // Les réponses SasPay peuvent être enveloppées dans { success, data } ou renvoyées telles quelles.
  const data = json && typeof json === 'object' && 'data' in json && json.data ? json.data : json;
  return { ok: res.ok, status: res.status, data, raw: json };
}

export function adminDb() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) return null;
  return createClient(SUPABASE_URL, key, { auth: { persistSession: false, autoRefreshToken: false } });
}

// Vérifie l'état d'une session de checkout et met la commande à jour si elle est payée.
export async function syncCommande(db, cmd) {
  if (!cmd || !cmd.saspay_session_id) return { paiement_statut: cmd ? cmd.paiement_statut : null };
  if (cmd.paiement_statut === 'payee') return { paiement_statut: 'payee' };
  const r = await saspay('/checkout-sessions/' + encodeURIComponent(cmd.saspay_session_id) + '/status/');
  if (!r.ok || !r.data) return { paiement_statut: cmd.paiement_statut, erreur: 'statut_indisponible' };
  const st = String(r.data.status || '').toUpperCase();
  const tx = String(r.data.transaction_status || '').toUpperCase();
  let next = cmd.paiement_statut;
  if (st === 'PAID' || tx === 'SUCCESS') next = 'payee';
  else if (tx === 'FAILED') next = 'echouee';
  else if (st === 'EXPIRED' || st === 'CANCELLED' || st === 'CANCELED') next = 'annulee';
  if (next !== cmd.paiement_statut) {
    const patch = { paiement_statut: next, saspay_transaction_id: r.data.transaction_id || null };
    if (next === 'payee') {
      patch.paye_le = new Date().toISOString();
      if (cmd.statut === 'nouvelle') patch.statut = 'payee';
    }
    await db.from('commandes').update(patch).eq('id', cmd.id);
  }
  return { paiement_statut: next };
}

export function signatureValide(rawBody, timestamp, signature, secret) {
  if (!secret || !timestamp || !signature) return false;
  const ts = Number(timestamp);
  if (!Number.isFinite(ts) || Math.abs(Date.now() / 1000 - ts) > 300) return false;
  const expected = crypto.createHmac('sha256', secret).update(String(timestamp) + '.' + rawBody).digest('hex');
  const a = Buffer.from(expected, 'utf8');
  const b = Buffer.from(String(signature).toLowerCase(), 'utf8');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
