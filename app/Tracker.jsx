'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Mesure d'audience anonyme d'Otniel Galerie (vers /api/track, puis l'onglet Statistiques de l'admin).
// Pas de cookie : un identifiant de visite aléatoire est gardé le temps de l'onglet (sessionStorage).

function store(k, v) {
  try { if (v === undefined) return window.sessionStorage.getItem(k); window.sessionStorage.setItem(k, v); } catch (e) {}
  return null;
}

function session() {
  let sid = store('og_sid');
  if (!sid) {
    sid = (Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10));
    store('og_sid', sid);
    // Origine de la visite, figée au premier chargement.
    let ref = '';
    try { const r = document.referrer ? new URL(document.referrer) : null; if (r && r.host !== window.location.host) ref = r.host; } catch (e) {}
    let utm = '';
    try { utm = new URLSearchParams(window.location.search).get('utm_source') || ''; } catch (e) {}
    store('og_ref', ref);
    store('og_utm', utm);
  }
  return { s: sid, r: store('og_ref') || '', u: store('og_utm') || '' };
}

function excluded() {
  try { return window.localStorage.getItem('og_admin') === '1' || window.location.pathname.startsWith('/admin'); } catch (e) { return false; }
}

export function track(e, data) {
  if (typeof window === 'undefined' || excluded()) return;
  const body = JSON.stringify(Object.assign({ e, p: window.location.pathname }, session(), data || {}));
  try {
    if (navigator.sendBeacon && navigator.sendBeacon('/api/track', new Blob([body], { type: 'application/json' }))) return;
  } catch (err) {}
  try { fetch('/api/track', { method: 'POST', body, keepalive: true, headers: { 'Content-Type': 'application/json' } }); } catch (err) {}
}

export default function Tracker() {
  const path = usePathname();
  useEffect(() => { window.ogTrack = track; }, []);
  useEffect(() => {
    if (!path || path.startsWith('/admin')) return undefined;
    track('page');
    let start = Date.now(), visible = document.visibilityState !== 'hidden', sent = false;
    let spent = 0;
    const flush = () => {
      if (visible) spent += Date.now() - start;
      start = Date.now();
      const d = Math.round(spent / 1000);
      if (d >= 2) { track('duree', { d, p: path }); spent = 0; }
    };
    const onVis = () => {
      if (document.visibilityState === 'hidden') { flush(); visible = false; }
      else { visible = true; start = Date.now(); }
    };
    const onHide = () => { if (!sent) { sent = true; flush(); } };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('pagehide', onHide);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pagehide', onHide);
      flush();
    };
  }, [path]);
  return null;
}
