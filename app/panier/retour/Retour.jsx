'use client';
import { useEffect, useState } from 'react';
import { setCart, fmt, waLink, track } from '../../../lib/og';

const C = { bg: '#FBF5EE', brown: '#6B3626', rust: '#B8461A', ink: '#3B2328', soft: '#6B4A4F', green: '#1F5E46' };
const serif = "'Cormorant Garamond', serif";

function Logo() {
  return (
    <a href="/" aria-label="Otniel Galerie — accueil" style={{ display: 'inline-flex', alignItems: 'center', gap: 12, color: C.brown, textDecoration: 'none' }}>
      <svg width="36" height="36" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" strokeWidth="14" /><circle cx="61" cy="39" r="8" fill={C.rust} /></svg>
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <span style={{ fontFamily: serif, fontWeight: 500, fontSize: 26 }}>Otniel</span>
        <span style={{ marginTop: 4, fontWeight: 700, fontSize: 8, letterSpacing: '.5em' }}>GALERIE</span>
      </span>
    </a>
  );
}

const btn = (bg, fg) => ({ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 52, padding: '0 26px', borderRadius: 999, background: bg, color: fg, fontWeight: 800, textDecoration: 'none', border: 0, cursor: 'pointer', fontSize: 15, fontFamily: 'inherit' });

export default function Retour() {
  const [ref, setRef] = useState('');
  const [etat, setEtat] = useState('verif'); // verif | payee | attente | echec | erreur
  const [info, setInfo] = useState({});
  const [essais, setEssais] = useState(0);

  useEffect(() => {
    const r = new URLSearchParams(window.location.search).get('ref') || '';
    setRef(r);
    if (!r) { setEtat('erreur'); return; }
    let stop = false, n = 0;
    const check = () => {
      n += 1; setEssais(n);
      fetch('/api/paiement/statut?ref=' + encodeURIComponent(r), { cache: 'no-store' })
        .then((x) => x.json()).then((j) => {
          if (stop) return;
          if (!j || !j.ok) { setEtat('erreur'); return; }
          setInfo(j);
          if (j.paiement_statut === 'payee') { setEtat('payee'); setCart([]); track('paye'); return; }
          if (j.paiement_statut === 'echouee' || j.paiement_statut === 'annulee') { setEtat('echec'); return; }
          setEtat('attente');
          if (n < 10) setTimeout(check, 4000);
        }).catch(() => { if (!stop) setEtat('erreur'); });
    };
    check();
    return () => { stop = true; };
  }, []);

  const wa = waLink('Bonjour OTNIEL GALERIE, je vous contacte au sujet du paiement de ma commande ' + ref + '.');
  let icon = null, titre = '', texte = null, actions = null;

  if (etat === 'verif' || etat === 'attente') {
    icon = <div aria-hidden="true" style={{ width: 72, height: 72, margin: '0 auto', borderRadius: '50%', border: '6px solid #EAD9C8', borderTopColor: C.rust, animation: 'og-spin 1s linear infinite' }} />;
    titre = 'Vérification du paiement…';
    texte = <>Nous confirmons votre paiement auprès de SasPay pour la commande <strong>{ref}</strong>. Gardez cette page ouverte quelques secondes.</>;
    if (etat === 'attente' && essais >= 10) {
      titre = 'Paiement en cours de confirmation';
      texte = <>Votre paiement pour la commande <strong>{ref}</strong> n’est pas encore confirmé par l’opérateur. Si vous avez validé sur votre téléphone, il sera pris en compte automatiquement ; la galerie vous contactera.</>;
      actions = <><button type="button" onClick={() => window.location.reload()} style={btn(C.brown, '#FDECD8')}>Vérifier à nouveau</button><a href={wa} target="_blank" rel="noopener" style={btn('#25D366', '#0B3D20')}>Contacter la galerie</a></>;
    }
  } else if (etat === 'payee') {
    icon = <div style={{ width: 88, height: 88, margin: '0 auto', borderRadius: '50%', background: C.green, color: '#fff', display: 'grid', placeItems: 'center' }}><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg></div>;
    titre = 'Merci' + (info.prenom ? ', ' + info.prenom : '') + ' !';
    texte = <>Votre paiement de <strong>{fmt(info.total || 0)}</strong> est confirmé. Votre commande <strong>{ref}</strong> est enregistrée : la galerie vous appelle très vite pour organiser la livraison ou le retrait.</>;
    actions = <><a href="/boutique" style={btn(C.brown, '#FDECD8')}>Continuer mes achats</a><a href={wa} target="_blank" rel="noopener" style={btn('#25D366', '#0B3D20')}>Écrire à la galerie</a></>;
  } else if (etat === 'echec') {
    icon = <div style={{ width: 88, height: 88, margin: '0 auto', borderRadius: '50%', background: '#9A2B12', color: '#fff', display: 'grid', placeItems: 'center', fontSize: 44, fontWeight: 800 }} aria-hidden="true">!</div>;
    titre = 'Le paiement n’a pas abouti';
    texte = <>Aucun montant n’a été débité pour la commande <strong>{ref}</strong>. Votre sélection est toujours dans votre panier : vous pouvez réessayer ou choisir de payer plus tard.</>;
    actions = <><a href="/panier" style={btn(C.rust, '#fff')}>Réessayer le paiement</a><a href={wa} target="_blank" rel="noopener" style={btn('#25D366', '#0B3D20')}>Contacter la galerie</a></>;
  } else {
    icon = <div style={{ width: 88, height: 88, margin: '0 auto', borderRadius: '50%', background: '#EAD9C8', color: C.brown, display: 'grid', placeItems: 'center', fontSize: 40, fontWeight: 800 }} aria-hidden="true">?</div>;
    titre = 'Commande introuvable';
    texte = <>Nous n’arrivons pas à vérifier ce paiement pour l’instant. Si vous avez payé, la galerie le verra de son côté ; contactez-la avec votre référence {ref ? <strong>{ref}</strong> : null}.</>;
    actions = <><a href="/panier" style={btn(C.brown, '#FDECD8')}>Retour au panier</a><a href={wa} target="_blank" rel="noopener" style={btn('#25D366', '#0B3D20')}>Contacter la galerie</a></>;
  }

  return (
    <div style={{ minHeight: '100vh', background: C.bg, color: C.ink, fontFamily: "'Manrope', system-ui, sans-serif" }}>
      <style>{'@keyframes og-spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion: reduce){[style*="og-spin"]{animation:none!important}}'}</style>
      <header style={{ padding: '20px 24px', borderBottom: '1px solid #F0E3D4' }}><div style={{ maxWidth: 1180, margin: '0 auto' }}><Logo /></div></header>
      <main style={{ maxWidth: 680, margin: '0 auto', padding: '72px 24px 110px', textAlign: 'center' }} aria-live="polite">
        {icon}
        <h1 style={{ margin: '28px 0 0', fontFamily: serif, fontWeight: 600, fontSize: 'clamp(38px, 6vw, 54px)', lineHeight: 1.05, color: C.brown }}>{titre}</h1>
        <p style={{ margin: '16px auto 0', maxWidth: 520, fontSize: 17, lineHeight: 1.6, color: C.soft }}>{texte}</p>
        {actions ? <div style={{ marginTop: 32, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>{actions}</div> : null}
      </main>
    </div>
  );
}
