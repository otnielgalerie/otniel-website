'use client';
/* Fichier généré par scripts/convert.mjs à partir de design/Main.dc.html */
import React from 'react';
import DCLogic from '../../lib/dclogic';
import * as og from '../../lib/og';
import { adminDb, uploadPhoto } from '../../lib/admin';

const CSS = "\n.drawer{transform:translateX(105%);visibility:hidden;transition:transform 300ms cubic-bezier(.32,.72,0,1),visibility 0s linear 300ms}\n.drawer.dopen{transform:translateX(0);visibility:visible;transition:transform 520ms cubic-bezier(.32,.72,0,1)}\n.dbg{opacity:0;transition:opacity 260ms ease}.dbg.dopen{opacity:1;transition:opacity 400ms cubic-bezier(.23,1,.32,1)}\n@media (prefers-reduced-motion: reduce){.drawer,.drawer.dopen{transform:none;transition:opacity 150ms ease,visibility 0s linear 150ms;opacity:0}.drawer.dopen{opacity:1;transition:opacity 150ms ease}}\n\nbody{margin:0;background:#FBF5EE}\n*{box-sizing:border-box}\na{color:#6B3626;text-decoration:none}a:hover{color:#B8461A}\n:root{--ease-out:cubic-bezier(.23,1,.32,1);--ease-io:cubic-bezier(.77,0,.175,1);--ease-sheet:cubic-bezier(.32,.72,0,1)}\nbutton,a,input{font-family:inherit}\nbutton{cursor:pointer;transition:transform 160ms var(--ease-out),background-color 200ms ease,color 200ms ease}\nbutton:active,.btn:active{transform:scale(.97)}\nbutton:focus-visible,a:focus-visible{outline:2px solid #B8461A;outline-offset:3px}\n.btn{transition:transform 160ms var(--ease-out),background-color 200ms ease}\n.hring{stroke-dasharray:227;stroke-dashoffset:227}.hpupil{transform-box:fill-box;transform-origin:center;opacity:0;transform:scale(.4)}.hword{opacity:0}\n.hl-on .hpupil{animation:pop 450ms var(--ease-out) 1.1s forwards,glance 9s cubic-bezier(.65,0,.35,1) 2.6s infinite}.hl-on .hring{animation:draw 1.1s var(--ease-io) .15s forwards,breathe 9s ease-in-out 2.6s infinite}.hl-on .hword{animation:hup 700ms var(--ease-out) .55s forwards}\n@keyframes glance{0%,14%{transform:none}20%,34%{transform:translate(-21px,5px)}40%,52%{transform:translate(-6px,21px)}58%,70%{transform:translate(4px,8px)}76%,100%{transform:none}}\n@keyframes breathe{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}\n.hring{transform-box:fill-box;transform-origin:center}\n@keyframes hup{from{opacity:0;transform:translateX(-10px)}to{opacity:1;transform:none}}\n.splash{transition:opacity 650ms var(--ease-out)}.opening .splash{opacity:0}\n.door-ui{transition:opacity 300ms ease,transform 450ms var(--ease-out)}.opening .door-ui{opacity:0;transform:scale(.97)}\n.ring{stroke-dasharray:227;stroke-dashoffset:227;animation:draw 1.1s var(--ease-io) .2s forwards}\n.pupil{transform-box:fill-box;transform-origin:center;opacity:0;transform:scale(.4);animation:pop 450ms var(--ease-out) 1.15s forwards}\n.d-word{animation:up 700ms var(--ease-out) .8s both}.d-enter{animation:up 600ms var(--ease-out) 1.45s both}.d-sub{animation:fade 600ms ease 1.6s both}\n@keyframes draw{to{stroke-dashoffset:0}}@keyframes pop{to{opacity:1;transform:scale(1)}}\n@keyframes up{from{opacity:0;transform:translateY(12px)}}@keyframes fade{from{opacity:0}}\n.stage{touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none;outline:none}\n.stage:active{cursor:grabbing}.stage:focus-visible{box-shadow:inset 0 0 0 2px #B8461A}\n.arc,.slot{transform-style:preserve-3d}.slot{will-change:transform,opacity}\n.chip{transition:transform 160ms var(--ease-out),background-color 200ms ease,color 200ms ease,border-color 200ms ease}\n.nav{transition:transform 160ms var(--ease-out),background-color 200ms ease,opacity 200ms ease}\n@media (hover:hover) and (pointer:fine){.nav:hover{background:#FBF5EE}.chip:hover{border-color:#6B3626}}\n.swR0{animation:swRa 380ms var(--ease-out) both}.swR1{animation:swRb 380ms var(--ease-out) both}.swL0{animation:swLa 380ms var(--ease-out) both}.swL1{animation:swLb 380ms var(--ease-out) both}\n@keyframes swRa{from{opacity:0;transform:translateX(16px)}}@keyframes swRb{from{opacity:0;transform:translateX(16px)}}@keyframes swLa{from{opacity:0;transform:translateX(-16px)}}@keyframes swLb{from{opacity:0;transform:translateX(-16px)}}\n.lens{transition:opacity 150ms ease}\n.fback{opacity:0;transition:opacity 260ms ease}.f-open .fback{opacity:1;transition:opacity 450ms var(--ease-out)}\n.fclose{opacity:0;transition:opacity 200ms ease}.f-open .fclose{opacity:1;transition:opacity 400ms ease 300ms}\n.cartel>*{opacity:0;transform:translateY(14px);transition:opacity 150ms ease,transform 150ms ease}\n.f-open .cartel>*{opacity:1;transform:none;transition:opacity 500ms var(--ease-out),transform 600ms var(--ease-out)}\n.f-open .cartel>:nth-child(1){transition-delay:240ms}.f-open .cartel>:nth-child(2){transition-delay:290ms}.f-open .cartel>:nth-child(3){transition-delay:330ms}.f-open .cartel>:nth-child(4){transition-delay:365ms}.f-open .cartel>:nth-child(5){transition-delay:395ms}.f-open .cartel>:nth-child(6){transition-delay:420ms}\n@supports (animation-timeline: view()){.sr{animation:sr linear both;animation-timeline:view();animation-range:entry 0% entry 40%}}\n@keyframes sr{from{opacity:0;translate:0 32px}}\n.print{transition:transform 300ms var(--ease-out)}\n@media (hover:hover) and (pointer:fine){.print:hover{transform:rotate(0deg) translateY(-10px) scale(1.03)!important;z-index:5}.pcard:hover img{transform:scale(1.04)}}\n.pcard img{transition:transform 600ms var(--ease-out)}\n.toast{transition:opacity 400ms ease,transform 400ms ease}\n.bumpA{animation:bumpA 380ms var(--ease-out)}.bumpB{animation:bumpB 380ms var(--ease-out)}\n@keyframes bumpA{40%{transform:scale(1.3)}}@keyframes bumpB{40%{transform:scale(1.3)}}\n@media (prefers-reduced-motion: reduce){.opening .door-ui{transform:none}.hring{stroke-dashoffset:0}.hpupil,.hword{opacity:1;transform:none}.hl-on .hring,.hl-on .hpupil,.hl-on .hword{animation:none!important}.ring,.pupil,.d-word,.d-enter,.d-sub,.sr,.bumpA,.bumpB{animation:none!important}.ring{stroke-dashoffset:0}.pupil{opacity:1;transform:none}.cartel>*,.f-open .cartel>*{transform:none!important;transition:opacity 200ms ease!important}.print,.pcard img{transition:none}.swR0,.swR1,.swL0,.swL1{animation:fade 200ms ease both!important}}\n";

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { door: 'closed', focus: null, fOpen: false, cart: 0, filter: 'all', ci: 4, dir: 'R', sw: false };
    this.pos = 4; this.target = 4; this.v = 0; this.raf = 0; this.wr = [];
    this.reduce = typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.tick = this.tick.bind(this);
    this.onWheel = this.onWheel.bind(this);
    this.itemRefs = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (el) => { this.wr[i] = el; });
    this.setStage = (el) => { if (el && el !== this.stage) { this.stage = el; el.addEventListener('wheel', this.onWheel, { passive: false }); } };
    this.setArc = (el) => { if (el) this.arcEl = el; };
    this.setFimg = (el) => { this.fimg = el; };
    this.setLens = (el) => { this.lens = el; };
    this.setLensImg = (el) => { this.lensImg = el; };
    this.setCloseBtn = (el) => { this.closeBtn = el; };
    this.onDown = (e) => this.down(e);
    this.onMove = (e) => this.move(e);
    this.onUp = (e) => this.up(e);
    this.onKey = (e) => this.key(e);
    this.onLens = (e) => this.lensMove(e);
    this.onLensOff = () => this.lensHide();
    this.onLensUp = (e) => { if (e.pointerType !== 'mouse') this.lensHide(); };
    this.enter = () => this.openDoors();
    this.close = () => this.closeFocus();
    this.onDialogKey = (e) => { if (e.key === 'Escape') this.closeFocus(); };
    this.openDrawer = () => { this.setState({ drawer: true, items: og.getCart() }); setTimeout(() => { if (this.dClose) this.dClose.focus(); }, 60); };
    this.closeDrawer = () => this.setState({ drawer: false });
    this.onDrawerKey = (e) => { if (e.key === 'Escape') this.closeDrawer(); };
    this.setDClose = (el) => { if (el) this.dClose = el; };
    this.prev = () => this.step1(-1);
    this.next = () => this.step1(1);
    this.observe = () => this.openFocus(this.state.ci);
    this.pick = { all: () => this.setFilter('all'), pagne: () => this.setFilter('pagne'), sculpt: () => this.setFilter('sculpt') };
  }
  data() {
    if (this.home) return this.home;
    return this.base();
  }
  base() {
    const B = '/img/';
    const W = (pid, title, cat, img, pos, medium, dims, price, story) => ({ pid, title, cat, img: B + img, pos, tags: [], medium, dims, price, story, priceN: parseInt(String(price).replace(/[^0-9]/g, ''), 10) || null });
    return [
      W('s1', 'Porteuse bogolan', 'Statue-lampe', 'fe0e50488964181a366a3cf79304283a', 'center 20%', 'Pagne bogolan, corde, cauris, panier tressé', 'Hauteur 1,75 m', '180 000 FCFA', 'Taille cerclée de corde, collier de cauris, panier porté à l\u2019épaule : elle illumine la pièce comme elle porterait le marché.'),
      W('m3', 'Masque bleu fleuri', 'Masque mural', '7a499a64cb372919ac8d8506c1791736', 'center 30%', 'Relief sculpté, peint à la main', '55 × 120 cm', '110 000 FCFA', 'Un visage serein aux yeux clos, d\u2019où éclosent feuilles et fleurs : la nature qui pousse dans le rêve.'),
      W('s3', 'Porteuse kente au panier', 'Statue-lampe', '643c5df7f5ccc637eea75c225cab07fa', 'center 15%', 'Pagne kente, corde, panier tressé', 'Dimensions sur demande', '', 'Le kente aux couleurs vives drape une silhouette élancée ; le panier devient source de lumière.'),
      W('f1', 'Trio des porteuses', 'Figurines murales', '8cbdfd22f4d7b98b4fa57cc1e5b08afe', 'center 50%', 'Bois découpé et peint à la main', 'Longueur 1,03 m', '120 000 FCFA le trio', 'Trois femmes, trois couleurs, une même marche. Un hommage aux porteuses qui font vivre les marchés.'),
      W('m4', 'Visage tricolore', 'Relief mural', '3bc0cc2f45f1c4c322d913975a6fbb06', 'center 55%', 'Relief en aplats de couleurs', 'Dimensions sur demande', '', 'Le masque réinventé en aplats de couleurs franches : la tradition passée au filtre du design contemporain.'),
      W('m1', 'Grand masque rouge', 'Masque mural', 'b4e51087f319d666d425d7f71d062409', 'center 40%', 'Relief sculpté et peint, cils en fibre naturelle', 'Dimensions sur demande', '', 'Un visage monumental aux yeux clos, souligné d\u2019un seul cil de fibre.'),
      W('d1', 'Lampadaire Silhouette', 'Lampadaire', '9f8321c42d618a7218c9f6fcdf106014', 'center 30%', 'Silhouette drapée de suédine, abat-jour cage', 'Dimensions sur demande', '', 'Une femme drapée de suédine porte la lumière comme une couronne.'),
      W('s2', 'Porteuse aux deux paniers', 'Statue-lampe', 'e8ec621901da3f91cb28b83298dcf270', 'center top', 'Pagne tie-dye, corde, cauris, paniers tressés', 'Dimensions sur demande', '', 'Deux paniers déployés comme des ailes : la plus aérienne des porteuses.'),
      W('m2', 'Masque aux signes blancs', 'Masque mural', 'd6810a9a1b3f7f08830bb7e76edccc3e', 'center 30%', 'Relief sculpté, tracés blancs', '50 × 120 cm', '110 000 FCFA', 'Des signes blancs tracés d\u2019un seul geste : un visage qui se lit comme une écriture.'),
      W('l3', 'Lampe Hibiscus', 'Lampe de table', '64a72f7d65d7c528965f7f10c0d143a4', 'center 45%', 'Abat-jour en wax, pied pyramidal', 'Dimensions sur demande', '', 'De grandes fleurs rouges et or qui s\u2019embrasent à l\u2019allumage.')
    ];
  }
  vis(f) { f = f || this.state.filter; return this.data().filter((d) => f === 'all' || d.tags.indexOf(f) >= 0); }
  componentDidMount() {
    this.renderArc();
    this.setState({ cart: og.getCart().length, items: og.getCart() });
    this.unCart = og.onCart((items) => this.setState({ cart: items.length, items }));
    og.loadActualites(3).then((news) => { if (!this.dead && news.length) this.setState({ news }); });
    og.loadOeuvres().then((rows) => {
      if (!rows || this.dead) return;
      const base = {};
      this.base().forEach((d) => { base[d.pid] = d; });
      const list = rows.filter((r) => r.accueil).slice(0, 10).map((r) => {
        const b = base[r.id] || { pid: r.id, title: r.nom, cat: r.categorie_label || '', pos: 'center', tags: [], medium: '', story: '' };
        const own = r.image_url && r.image_url.indexOf('/img/') !== 0;
        return Object.assign({}, b, {
          title: base[r.id] ? b.title : r.nom, img: own ? r.image_url : (b.img || r.image_url), priceN: r.prix || null,
          price: r.prix ? og.fmt(r.prix) + (r.id === 'f1' ? ' le trio' : '') : '', old: r.prix_avant ? og.fmt(r.prix_avant) : '', dims: r.dimensions || b.dims || 'Dimensions sur demande',
          story: r.description || b.story
        });
      });
      if (list.length >= 5) { this.home = list; this.forceUpdate(() => this.renderArc()); }
    });
    this.autoDoor = setTimeout(() => this.openDoors(), this.reduce ? 600 : 1900);
    if (window.ResizeObserver && this.stage) { this.ro = new ResizeObserver(() => this.renderArc()); this.ro.observe(this.stage); }
  }
  componentWillUnmount() {
    this.dead = true; if (this.unCart) this.unCart();
    cancelAnimationFrame(this.raf); [this.autoDoor, this.dt, this.ct, this.tt, this.wt, this.ft].forEach(clearTimeout);
    if (this.ro) this.ro.disconnect();
    if (this.stage) this.stage.removeEventListener('wheel', this.onWheel);
  }
  componentDidUpdate(pp, ps) {
    if (this.state.focus !== null && ps.focus !== this.state.focus) this.flipIn();
    if (ps.filter !== this.state.filter) { this.renderArc(); this.enterArc(0); }
    if (ps.door === 'closed' && this.state.door === 'opening') { this.renderArc(); this.enterArc(220); }
  }
  openDoors() {
    if (this.state.door !== 'closed') return;
    clearTimeout(this.autoDoor);
    this.setState({ door: 'opening' });
    this.dt = setTimeout(() => this.setState({ door: 'open' }), this.reduce ? 350 : 700);
  }
  /* ---- Rotonde : géométrie (transform + opacity uniquement) ---- */
  geom() {
    const w = this.stage ? this.stage.clientWidth : 1280, th = 26 * Math.PI / 180, R = 1000;
    const k = Math.max(0.5, Math.min(1, w / 1150));
    return { th, R, k, ppi: R * Math.sin(th) * k };
  }
  renderArc() {
    const n = this.vis().length, g = this.geom();
    if (this.arcEl) this.arcEl.style.transform = 'scale(' + g.k + ')';
    for (let i = 0; i < n; i++) {
      const el = this.wr[i];
      if (!el) continue;
      const d = this.wrap(i - this.pos, n), ad = Math.abs(d), a = d * g.th;
      const x = g.R * Math.sin(a), z = -g.R * (1 - Math.cos(a)), rot = -d * 13;
      const sc = 1 + 0.08 * Math.max(0, 1 - ad), op = ad > 3.4 ? 0 : 1 - Math.min(ad, 3) * 0.22;
      el.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,' + z.toFixed(2) + 'px) rotateY(' + rot.toFixed(3) + 'deg) scale(' + sc.toFixed(4) + ')';
      el.style.opacity = op.toFixed(3);
      el.style.pointerEvents = op < 0.05 ? 'none' : 'auto';
      const sh = el.querySelector('.cshadow');
      if (sh) sh.style.opacity = Math.max(0, 1 - ad).toFixed(3);
    }
    const rr = Math.round(this.pos), ci = ((rr % n) + n) % n;
    if (ci !== this.state.ci) { const dir = this.lastR === undefined || rr >= this.lastR ? 'R' : 'L'; this.lastR = rr; this.setState({ ci, dir, sw: !this.state.sw }); }
  }
  enterArc(base) {
    const n = this.vis().length, steps = [0, 70, 120, 150], c0 = Math.round(this.pos);
    for (let i = 0; i < n; i++) {
      const el = this.wr[i], c = el && el.firstElementChild;
      if (!c || !c.animate) continue;
      c.getAnimations().forEach((an) => an.cancel());
      if (this.reduce) { c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220, fill: 'backwards' }); continue; }
      const ad = Math.min(3, Math.round(Math.abs(this.wrap(i - c0, n)))), dist = ad === 0 ? 40 : 24;
      c.animate([
        { opacity: 0, transform: 'translate(-50%,-50%) translateY(' + dist + 'px) scale(.94)' },
        { opacity: 1, transform: 'translate(-50%,-50%)' }
      ], { duration: ad === 0 ? 700 : 560, delay: base + steps[ad], easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards' });
    }
  }
  setFilter(f) {
    if (f === this.state.filter || this.state.focus !== null) return;
    clearTimeout(this.ft);
    cancelAnimationFrame(this.raf); this.raf = 0;
    if (!this.reduce) this.wr.forEach((el) => {
      const c = el && el.firstElementChild;
      if (c && c.animate) c.animate([{ opacity: 1, transform: 'translate(-50%,-50%)' }, { opacity: 0, transform: 'translate(-50%,-50%) scale(.96)' }], { duration: 170, easing: 'ease', fill: 'forwards' });
    });
    this.ft = setTimeout(() => {
      const mid = Math.floor((this.vis(f).length - 1) / 2);
      this.pos = mid; this.target = mid; this.v = 0;
      this.setState({ filter: f, ci: mid, dir: 'R', sw: !this.state.sw });
    }, this.reduce ? 0 : 170);
  }
  /* ---- Ressort : l'œuvre la plus proche se cale au centre ---- */
  kick() { if (!this.raf) { this.last = performance.now(); this.raf = requestAnimationFrame(this.tick); } }
  tick(now) {
    this.raf = 0;
    const dt = Math.min(0.05, Math.max(0, (now - this.last) / 1000));
    this.last = now;
    if (this.dragging) return;
    if (this.reduce) { this.pos = this.target; this.v = 0; }
    else {
      const h = dt / 4;
      for (let s = 0; s < 4; s++) { const f = -170 * (this.pos - this.target) - 22 * this.v; this.v += f * h; this.pos += this.v * h; }
      if (Math.abs(this.pos - this.target) < 0.0008 && Math.abs(this.v) < 0.003) { this.pos = this.target; this.v = 0; }
    }
    this.renderArc();
    if (this.pos !== this.target) this.raf = requestAnimationFrame(this.tick);
  }
  step1(k) { this.target = Math.round(this.target) + k; this.kick(); }
  wrap(x, n) { const m = ((x % n) + n) % n; return m > n / 2 ? m - n : m; }
  go(i) {
    const n = this.vis().length;
    this.target = Math.round(this.target) + this.wrap(i - Math.round(this.target), n);
    this.kick();
  }
  rubber(v, lo, hi) { if (v < lo) return lo - (lo - v) * 0.3; if (v > hi) return hi + (v - hi) * 0.3; return v; }
  /* ---- Gestes : glisser (1:1), lâcher (vitesse + ressort) ---- */
  down(e) {
    if (this.state.focus !== null || this.dragging) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    this.dragging = true; this.pid = e.pointerId;
    try { this.stage.setPointerCapture(e.pointerId); } catch (err) {}
    const w = e.target && e.target.closest ? e.target.closest('[data-idx]') : null;
    this.downIdx = w ? Number(w.getAttribute('data-idx')) : null;
    this.x0 = e.clientX; this.p0 = this.pos; this.moved = 0; this.v = 0;
    this.samples = [{ t: performance.now(), x: e.clientX }];
    cancelAnimationFrame(this.raf); this.raf = 0; clearTimeout(this.wt);
  }
  move(e) {
    if (!this.dragging || e.pointerId !== this.pid) return;
    const dx = e.clientX - this.x0, g = this.geom(), n = this.vis().length;
    this.moved = Math.max(this.moved, Math.abs(dx));
    this.pos = this.p0 - dx / g.ppi;
    const now = performance.now();
    this.samples.push({ t: now, x: e.clientX });
    while (this.samples.length > 2 && now - this.samples[0].t > 100) this.samples.shift();
    this.renderArc();
  }
  up(e) {
    if (!this.dragging || e.pointerId !== this.pid) return;
    this.dragging = false;
    const g = this.geom(), n = this.vis().length, s = this.samples, a = s[0], b = s[s.length - 1], now = performance.now();
    const span = (b.t - a.t) / 1000, vx = span > 0 && now - b.t < 80 ? (b.x - a.x) / span : 0;
    const vp = this.reduce ? 0 : -vx / g.ppi;
    if (e.type === 'pointerup' && this.moved < 6 && this.downIdx !== null) { this.v = 0; this.clickItem(this.downIdx); return; }
    this.target = Math.round(this.pos + vp * 0.22);
    this.v = Math.max(-12, Math.min(12, vp));
    this.kick();
  }
  clickItem(i) {
    const n = this.vis().length;
    if (Math.abs(this.wrap(this.pos - i, n)) < 0.5) { this.go(i); this.openFocus(i); }
    else this.go(i);
  }
  onWheel(e) {
    if (!this.stage || this.state.focus !== null) return;
    const unit = e.deltaMode === 1 ? 16 : 1;
    let d = 0;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) d = e.deltaX * unit; else if (e.shiftKey) d = e.deltaY * unit; else return;
    e.preventDefault();
    const g = this.geom(), n = this.vis().length;
    cancelAnimationFrame(this.raf); this.raf = 0; this.v = 0;
    this.pos = this.pos + d / g.ppi;
    this.target = this.pos;
    this.renderArc();
    clearTimeout(this.wt);
    this.wt = setTimeout(() => { this.target = Math.round(this.pos); this.kick(); }, 120);
  }
  key(e) {
    if (e.target !== this.stage && !(e.target.closest && e.target.closest('.slot'))) return;
    const n = this.vis().length;
    if (e.key === 'ArrowRight') { e.preventDefault(); this.step1(1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); this.step1(-1); }
    else if (e.key === 'Home') { e.preventDefault(); this.go(0); }
    else if (e.key === 'End') { e.preventDefault(); this.go(n - 1); }
  }
  /* ---- Mode focus : FLIP + cartel en cascade + loupe ---- */
  srcEl(i) { const el = this.wr[i]; return el ? el.querySelector('.art') : null; }
  flipStyle(a, b) { return 'translate(' + (a.left - b.left) + 'px,' + (a.top - b.top) + 'px) scale(' + (a.width / b.width) + ',' + (a.height / b.height) + ')'; }
  openFocus(i) {
    clearTimeout(this.ct);
    if (this.state.focus !== null) return;
    this.setState({ focus: i, fOpen: false });
  }
  flipIn() {
    const el = this.fimg, src = this.srcEl(this.state.focus);
    const done = () => { this.setState({ fOpen: true }); if (this.closeBtn) this.closeBtn.focus({ preventScroll: true }); };
    const run = () => {
      if (!el) { done(); return; }
      if (this.reduce || !src) { el.style.transition = 'opacity 250ms ease'; el.style.opacity = '1'; done(); return; }
      const a = src.getBoundingClientRect(), b = el.getBoundingClientRect();
      if (b.width < 2) { el.style.opacity = '1'; done(); return; }
      el.style.transition = 'none';
      el.style.transform = this.flipStyle(a, b);
      el.style.opacity = '1';
      el.getBoundingClientRect();
      requestAnimationFrame(() => { el.style.transition = 'transform 580ms cubic-bezier(.32,.72,0,1)'; el.style.transform = 'none'; done(); });
    };
    if (el && el.decode) el.decode().then(run, run); else run();
  }
  closeFocus() {
    if (this.state.focus === null || this.closing) return;
    this.closing = true; this.lensHide();
    const el = this.fimg, src = this.srcEl(this.state.focus);
    this.setState({ fOpen: false });
    if (el && src && !this.reduce) {
      el.style.transition = 'none'; el.style.transform = 'none';
      const b = el.getBoundingClientRect(), a = src.getBoundingClientRect();
      el.getBoundingClientRect();
      el.style.transition = 'transform 420ms cubic-bezier(.32,.72,0,1)';
      el.style.transform = this.flipStyle(a, b);
    } else if (el) { el.style.transition = 'opacity 200ms ease'; el.style.opacity = '0'; }
    clearTimeout(this.ct);
    this.ct = setTimeout(() => { this.closing = false; this.setState({ focus: null }); if (this.stage) this.stage.focus({ preventScroll: true }); }, this.reduce ? 220 : 430);
  }
  lensMove(e) {
    const img = this.fimg, lens = this.lens, li = this.lensImg;
    if (!img || !lens || !li || !this.state.fOpen || this.closing) return;
    if (e.pointerType !== 'mouse' && e.type === 'pointermove' && !e.buttons && e.pressure === 0) return;
    const r = img.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
    if (px < 0 || py < 0 || px > r.width || py > r.height) { this.lensHide(); return; }
    const Z = 2.6, L = 110;
    if (li.style.width !== r.width + 'px') li.style.width = r.width + 'px';
    lens.style.transform = 'translate3d(' + (px - L) + 'px,' + (py - L) + 'px,0)';
    li.style.transform = 'translate3d(' + (L - px * Z) + 'px,' + (L - py * Z) + 'px,0) scale(' + Z + ')';
    if (!this.lensShown) { this.lensShown = true; lens.style.opacity = '1'; }
  }
  lensHide() { if (this.lens) this.lens.style.opacity = '0'; this.lensShown = false; }
  /* ---- Panier ---- */
  toast(name, img, d) {
    clearTimeout(this.tt);
    const items = og.addToCart({ id: d && d.pid, name, detail: (d && d.cat) || '', img, priceN: (d && d.priceN) || null, suffix: d && d.pid === 'f1' ? ' le trio' : '' });
    this.setState({ tName: name, tImg: img, tOn: true, bump: !this.state.bump, cart: items.length });
    this.tt = setTimeout(() => this.setState({ tOn: false }), 2800);
  }
  renderVals() {
    const all = this.data(), vis = this.vis(), n = vis.length, fi = this.state.focus;
    const ci = Math.max(0, Math.min(n - 1, this.state.ci));
    const pad = (x) => (x < 10 ? '0' : '') + x;
    const arc = vis.map((d, i) => ({
      i, ref: this.itemRefs[i], ow: d.w + 48, img: d.img, pos: d.pos, title: d.title,
      label: (i === ci ? 'Observer ' : 'Afficher ') + d.title, artO: fi === i ? 0 : 1,
      kb: (e) => { if (e && e.detail === 0) this.clickItem(i); }
    }));
    const cd = vis[ci] || all[0];
    const c = { title: cd.title, shop: '/boutique#oeuvre-' + cd.pid };
    const fd = vis[fi === null ? ci : fi] || cd;
    const f = Object.assign({}, fd, { num: pad((fi === null ? ci : fi) + 1) + ' / ' + pad(n), year: '[Année]', price: fd.price || 'Prix sur demande', hasOld: !!fd.old, old: fd.old || '', shop: '/boutique#oeuvre-' + fd.pid, add: () => this.toast(fd.title, fd.img, fd) });
    const chips = [['all', 'Toutes les pièces'], ['pagne', 'Pagne & Tissage'], ['sculpt', 'Sculptures & Bois']].map(([id, label]) => {
      const on = this.state.filter === id;
      return { label, pressed: on ? 'true' : 'false', bg: on ? '#6B3626' : 'transparent', fg: on ? '#FBF5EE' : '#6B3626', border: on ? '#6B3626' : '#CDB59C', pick: this.pick[id] };
    });
    const featured = [0, 3, 1, 4].filter((i) => all[i]).map((i) => { const d = all[i]; return { title: d.title, cat: d.cat, img: d.img, shop: '/boutique#oeuvre-' + d.pid, price: d.price || 'Prix sur demande', hasOld: !!d.old, old: d.old || '', bg: 'transparent', fg: '#6B3626', add: () => this.toast(d.title, d.img, d) }; });
    const news = (this.state.news || []).map((a) => ({ titre: a.titre, texte: a.texte, img: a.image_url || '', hasImg: !!a.image_url, date: a.date_evenement ? new Date(a.date_evenement + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : '' }));
    const on = !!this.state.tOn, door = this.state.door;
    return {
      showDoors: door !== 'open', doorCls: door === 'opening' ? 'opening' : '', doorEvents: door === 'closed' ? 'auto' : 'none',
      setStage: this.setStage, setArc: this.setArc, setFimg: this.setFimg, setLens: this.setLens, setLensImg: this.setLensImg, setCloseBtn: this.setCloseBtn,
      onDown: this.onDown, onMove: this.onMove, onUp: this.onUp, onKey: this.onKey, onDialogKey: this.onDialogKey,
      onLens: this.onLens, onLensOff: this.onLensOff, onLensUp: this.onLensUp,
      enter: this.enter, close: this.close, prev: this.prev, next: this.next, observe: this.observe,
      arcO: door === 'closed' ? 0 : 1, heroLogoCls: door === 'closed' ? '' : 'hl-on', arc, chips, c,
      cartelCls: 'sw' + this.state.dir + (this.state.sw ? 1 : 0),
      prevO: 1, nextO: 1,
      f, hasFocus: fi !== null, fCls: this.state.fOpen ? 'f-open' : '',
      featured, cartCount: this.state.cart,
      ...(() => { const it = this.state.items || [], dOpen = !!this.state.drawer; const known = it.reduce((a, x) => a + (x.priceN || 0), 0), devis = it.filter((x) => !x.priceN).length;
        return { sel: it.map((row) => ({ name: row.name, detail: row.detail || '', img: row.img, price: row.priceN ? og.fmt(row.priceN) + (row.suffix || '') : 'Prix sur demande', remove: () => og.setCart(it.filter((x) => x.k !== row.k)) })),
          selEmpty: it.length === 0, selHas: it.length > 0, selTotal: known ? og.fmt(known) : '—', selDevis: devis > 0, selDevisNote: '+ ' + devis + ' œuvre(s) au prix sur demande',
          dCls: dOpen ? 'dopen' : '', dPE: dOpen ? 'auto' : 'none', dHidden: dOpen ? 'false' : 'true',
          openDrawer: this.openDrawer, closeDrawer: this.closeDrawer, onDrawerKey: this.onDrawerKey, setDClose: this.setDClose }; })(), news, hasNews: news.length > 0, noNews: news.length === 0,
      toastO: on ? 1 : 0, toastY: on ? '0px' : 'calc(100% + 40px)', toastPE: on ? 'auto' : 'none',
      toastName: this.state.tName || '', toastImg: this.state.tImg || all[0].img,
      bumpClass: this.state.bump === undefined ? '' : (this.state.bump ? 'bumpA' : 'bumpB')
    };
  }
}

Component.prototype.template = function (V) {
  return (<React.Fragment><style dangerouslySetInnerHTML={{ __html: CSS }} /><div style={{background: "#FBF5EE", color: "#6B3626", fontFamily: "'Manrope', system-ui, sans-serif", fontSize: "16px", lineHeight: "1.6"}}>{" "}{" "}{V.showDoors ? (<React.Fragment>{" "}<div className={V.doorCls} style={{position: "fixed", inset: "0", zIndex: "100", pointerEvents: V.doorEvents}}>{" "}<div className="splash" style={{position: "absolute", inset: "0", background: "#F1E5D8"}}></div>{" "}<div className="door-ui" style={{position: "absolute", inset: "0", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "30px", textAlign: "center", padding: "24px"}}>{" "}<svg width="112" height="112" viewBox="0 0 100 100" aria-hidden="true"><circle className="ring" cx="50" cy="50" r="36" fill="none" stroke="#6B3626" strokeWidth="14" transform="rotate(-90 50 50)"></circle><circle className="pupil" cx="61" cy="39" r="8" fill="#B8461A"></circle></svg>{" "}<div className="d-word" style={{lineHeight: "1"}}><div style={{fontFamily: "'Cormorant Garamond', serif", fontWeight: "500", fontSize: "60px"}}>{"Otniel"}</div><div style={{marginTop: "10px", marginRight: "-.6em", fontWeight: "700", fontSize: "12px", letterSpacing: ".6em"}}>{"GALERIE"}</div></div>{" "}</div>{" "}</div>{" "}</React.Fragment>) : null}{" "}{" "}<section id="galerie" className="m-hero" style={{position: "relative", height: "min(100vh, 960px)", minHeight: "760px", overflow: "hidden", background: "radial-gradient(120% 80% at 50% 40%, #F6EDE2 0%, #EFE3D6 55%, #E6D5C3 100%)", display: "flex", flexDirection: "column"}}>{" "}<header style={{position: "absolute", top: "0", left: "0", right: "0", zIndex: "10", pointerEvents: "none"}}>{" "}<div style={{maxWidth: "1440px", margin: "0 auto", padding: "22px 32px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "16px"}} className="m-px">{" "}<a href="/" aria-label="Otniel Galerie — accueil" style={{pointerEvents: "auto", display: "flex", alignItems: "center", gap: "12px", color: "#6B3626"}}><svg width="38" height="38" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="36" fill="none" stroke="currentColor" strokeWidth="14"></circle><circle cx="61" cy="39" r="8" fill="#B8461A"></circle></svg><span style={{display: "flex", flexDirection: "column", lineHeight: "1"}}><span style={{fontFamily: "'Cormorant Garamond', serif", fontWeight: "500", fontSize: "28px"}}>{"Otniel"}</span><span style={{marginTop: "4px", fontWeight: "700", fontSize: "8px", letterSpacing: ".5em"}}>{"GALERIE"}</span></span></a>{" "}<nav aria-label="Navigation principale" style={{pointerEvents: "auto", display: "flex", flexWrap: "wrap", gap: "6px 30px", fontSize: "12px", fontWeight: "700", letterSpacing: ".18em", textTransform: "uppercase"}}>{" "}<a href="#galerie" style={{color: "#B8461A"}}>{"Accueil"}</a><a href="/boutique">{"Boutique"}</a><a href="/photographie">{"Photographie"}</a><a href="/artiste">{"L'artiste"}</a><a href="/actualites">{"Actualités"}</a><a href="/contact">{"Contact"}</a>{" "}</nav>{" "}<button type="button" onClick={V.openDrawer} aria-label={`Voir ma sélection (${V.cartCount ?? ""})`} style={{pointerEvents: "auto", border: "0", cursor: "pointer", position: "relative", width: "44px", height: "44px", borderRadius: "50%", display: "grid", placeItems: "center", background: "#6B3626", color: "#FBF5EE"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg><span className={V.bumpClass} style={{position: "absolute", top: "-4px", right: "-4px", minWidth: "20px", height: "20px", padding: "0 5px", borderRadius: "10px", background: "#B8461A", color: "#fff", fontSize: "11px", fontWeight: "800", display: "grid", placeItems: "center", lineHeight: "1"}}>{V.cartCount}</span></button>{" "}</div>{" "}</header>{" "}<div className="m-herologo m-py" style={{padding: "100px 24px 0", textAlign: "center"}}>{" "}<h1 className={V.heroLogoCls} style={{margin: "0", display: "inline-flex", alignItems: "center", gap: "18px", color: "#6B3626"}}>{" "}<svg width="64" height="64" viewBox="0 0 100 100" aria-hidden="true"><circle className="hring" cx="50" cy="50" r="36" fill="none" stroke="currentColor" strokeWidth="14" transform="rotate(-90 50 50)"></circle><circle className="hpupil" cx="61" cy="39" r="8" fill="#B8461A"></circle></svg>{" "}<span className="hword" aria-hidden="true" style={{display: "flex", flexDirection: "column", alignItems: "flex-start", lineHeight: "1"}}><span style={{fontFamily: "'Cormorant Garamond', serif", fontWeight: "500", fontSize: "clamp(40px, 4vw, 56px)"}} className="m-h2">{"Otniel"}</span><span style={{marginTop: "6px", fontWeight: "700", fontSize: "11px", letterSpacing: ".6em"}}>{"GALERIE"}</span></span>{" "}<span style={{position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap"}}>{"Otniel Galerie — galerie d’art africain contemporain à Abidjan"}</span></h1>{" "}</div>{" "}<div className="stage" ref={V.setStage} tabIndex="0" role="region" aria-roledescription="carrousel" aria-label="Collection : glissez ou utilisez les flèches gauche et droite pour tourner, touchez l'œuvre centrale pour l'observer" onPointerDown={V.onDown} onPointerMove={V.onMove} onPointerUp={V.onUp} onPointerCancel={V.onUp} onKeyDown={V.onKey} style={{position: "relative", flex: "1 1 auto", minHeight: "420px", perspective: "1400px", perspectiveOrigin: "50% 42%"}}>{" "}<div aria-hidden="true" style={{position: "absolute", left: "12%", right: "12%", bottom: "4%", height: "90px", background: "radial-gradient(closest-side, rgba(62,29,19,.10), rgba(62,29,19,0))", pointerEvents: "none"}}></div>{" "}<div className="arc" ref={V.setArc} style={{position: "absolute", left: "50%", top: "50%", width: "0", height: "0", opacity: V.arcO}}>{" "}{(V.arc || []).map((it, $index) => (<React.Fragment key={$index}>{" "}<div className="slot" ref={it?.ref} data-idx={it?.i} style={{position: "absolute", left: "0", top: "0"}}>{" "}<div style={{position: "absolute", left: "0", top: "0", width: "calc(min(470px, 52vh) * 0.75 + 48px)", transform: "translate(-50%,-50%)"}}>{" "}<div className="cshadow" aria-hidden="true" style={{position: "absolute", left: "6%", right: "6%", bottom: "-38px", height: "44px", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(62,29,19,.34), rgba(62,29,19,0))", opacity: "0"}}></div>{" "}<button onClick={it?.kb} aria-label={it?.label} style={{position: "relative", display: "block", width: "100%", padding: "16px", border: "8px solid #3E1D13", background: "#FBF5EE", boxShadow: "0 30px 50px -28px rgba(62,29,19,.5), 0 3px 8px rgba(62,29,19,.1)"}}>{" "}<img className="art" src={it?.img} alt={it?.title} draggable="false" style={{display: "block", width: "100%", height: "min(470px, 52vh)", objectFit: "cover", objectPosition: it?.pos, opacity: it?.artO}} />{" "}</button>{" "}</div>{" "}</div>{" "}</React.Fragment>))}{" "}</div>{" "}</div>{" "}<div style={{padding: "4px 24px 28px", display: "flex", alignItems: "center", justifyContent: "center", gap: "28px"}}>{" "}<button className="nav" onClick={V.prev} aria-label="Œuvre précédente" style={{flex: "none", width: "48px", height: "48px", borderRadius: "50%", border: "1px solid #CDB59C", background: "transparent", color: "#6B3626", display: "grid", placeItems: "center", opacity: V.prevO}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg></button>{" "}<div className={`${V.cartelCls ?? ""} m-cartel`} aria-live="polite" style={{width: "min(520px, 62vw)", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", textAlign: "center"}}>{" "}<a href={V.c?.shop} aria-label={`Découvrir ${V.c?.title ?? ""} dans la boutique`} style={{minHeight: "44px", display: "inline-flex", alignItems: "center", gap: "10px", fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(24px, 2.2vw, 30px)", fontStyle: "italic", color: "#6B3626"}}>{"Découvrez-le dans la boutique "}<span aria-hidden="true" style={{fontStyle: "normal", fontSize: "20px"}}>{"→"}</span></a>{" "}</div>{" "}<button className="nav" onClick={V.next} aria-label="Œuvre suivante" style={{flex: "none", width: "48px", height: "48px", borderRadius: "50%", border: "1px solid #CDB59C", background: "transparent", color: "#6B3626", display: "grid", placeItems: "center", opacity: V.nextO}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg></button>{" "}</div>{" "}</section>{" "}{" "}{V.hasFocus ? (<React.Fragment>{" "}<div className={V.fCls} role="dialog" aria-modal="true" aria-label={V.f?.title} onKeyDown={V.onDialogKey} style={{position: "fixed", inset: "0", zIndex: "80"}}>{" "}<div className="fback" onClick={V.close} style={{position: "absolute", inset: "0", background: "rgba(251,245,238,.97)"}}></div>{" "}<div style={{position: "relative", height: "100%", maxWidth: "1280px", margin: "0 auto", padding: "88px 40px 40px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "56px", overflow: "auto", pointerEvents: "none"}} className="m-px m-py m-gap">{" "}<div style={{flex: "1 1 460px", minWidth: "0", display: "flex", flexDirection: "column", alignItems: "center", gap: "14px"}}>{" "}<div onPointerMove={V.onLens} onPointerDown={V.onLens} onPointerLeave={V.onLensOff} onPointerUp={V.onLensUp} style={{position: "relative", display: "inline-block", lineHeight: "0", pointerEvents: "auto", touchAction: "none", cursor: "zoom-in"}}>{" "}<img ref={V.setFimg} src={V.f?.img} alt={V.f?.title} style={{display: "block", maxWidth: "100%", maxHeight: "70vh", width: "auto", height: "auto", opacity: "0", transformOrigin: "0 0", boxShadow: "0 50px 90px -40px rgba(62,29,19,.6)"}} />{" "}<div className="lens" ref={V.setLens} aria-hidden="true" style={{position: "absolute", left: "0", top: "0", width: "220px", height: "220px", borderRadius: "50%", overflow: "hidden", pointerEvents: "none", opacity: "0", background: "#EADCCC", boxShadow: "0 0 0 3px #FBF5EE, 0 22px 44px -12px rgba(62,29,19,.55)"}}><img ref={V.setLensImg} src={V.f?.img} alt="" style={{position: "absolute", left: "0", top: "0", maxWidth: "none", height: "auto", transformOrigin: "0 0"}} /></div>{" "}</div>{" "}<div style={{fontSize: "12px", letterSpacing: ".14em", textTransform: "uppercase", color: "#8A5A44"}}>{"Survolez l'œuvre (ou maintenez le doigt) pour l'observer à la loupe"}</div>{" "}</div>{" "}<div className="cartel" style={{flex: "1 1 320px", maxWidth: "420px", pointerEvents: "auto"}}>{" "}<div style={{fontSize: "12px", fontWeight: "800", letterSpacing: ".24em", textTransform: "uppercase", color: "#B8461A"}}>{V.f?.num}{" · "}{V.f?.cat}</div>{" "}<h2 style={{margin: "14px 0 0", fontFamily: "'Cormorant Garamond', serif", fontWeight: "500", fontSize: "clamp(40px, 4vw, 58px)", lineHeight: "1"}} className="m-h2">{V.f?.title}</h2>{" "}<div style={{marginTop: "14px", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "22px"}}>{"Otniel, "}{V.f?.year}</div>{" "}<div style={{marginTop: "22px", padding: "16px 0", borderTop: "1px solid #E2D0BE", borderBottom: "1px solid #E2D0BE", fontSize: "14px", lineHeight: "1.7", color: "#7A4A38"}}>{V.f?.medium}<br />{V.f?.dims}</div>{" "}<p style={{margin: "20px 0 0", fontSize: "16px", lineHeight: "1.8", color: "#5A3A30"}}>{V.f?.story}</p>{" "}<div style={{marginTop: "28px", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px"}}>{" "}<span style={{fontWeight: "800", fontSize: "18px", marginRight: "8px"}}>{V.f?.price}{V.f?.hasOld ? (<React.Fragment>{" "}<span style={{fontSize: "14px", fontWeight: "500", color: "#8A5A44", textDecoration: "line-through"}}>{V.f?.old}</span></React.Fragment>) : null}</span>{" "}<button onClick={V.f?.add} style={{minHeight: "48px", padding: "0 22px", border: "0", borderRadius: "999px", background: "#6B3626", color: "#FBF5EE", fontWeight: "700", fontSize: "14px"}}>{"Ajouter au panier"}</button>{" "}<a href={V.f?.shop} style={{minHeight: "48px", display: "inline-flex", alignItems: "center", padding: "0 6px", fontWeight: "700", fontSize: "14px", borderBottom: "1.5px solid currentColor"}}>{"Voir la fiche"}</a>{" "}</div>{" "}</div>{" "}</div>{" "}<button className="fclose" ref={V.setCloseBtn} onClick={V.close} aria-label="Fermer et revenir à la rotonde" style={{position: "absolute", top: "24px", right: "24px", width: "52px", height: "52px", border: "1.5px solid #6B3626", borderRadius: "50%", background: "#FBF5EE", color: "#6B3626", display: "grid", placeItems: "center"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>{" "}</div>{" "}</React.Fragment>) : null}{" "}{" "}<section id="artiste" style={{maxWidth: "1280px", margin: "0 auto", padding: "100px 32px 80px"}} className="m-px m-py">{" "}<div className="sr m-gap" style={{display: "flex", flexWrap: "wrap", gap: "48px 80px", alignItems: "flex-end"}}>{" "}<div style={{flex: "1 1 560px", minWidth: "0"}}>{" "}<div style={{fontSize: "12px", fontWeight: "800", letterSpacing: ".28em", textTransform: "uppercase", color: "#B8461A"}}>{"Authenticité"}</div>{" "}<p style={{margin: "22px 0 0", fontFamily: "'Cormorant Garamond', serif", fontWeight: "400", fontSize: "clamp(38px, 4.6vw, 66px)", lineHeight: "1.08"}} className="m-h2">{"Chaque pièce commence par une matière d'ici : "}<em style={{color: "#B8461A"}}>{"un pagne, une fibre, un regard."}</em></p>{" "}</div>{" "}<div style={{flex: "1 1 340px", minWidth: "0"}}>{" "}<p style={{margin: "0", fontSize: "17px", lineHeight: "1.85", color: "#5A3A30"}}>{"Otniel Galerie transforme le kente, le wax et les fibres naturelles en sculptures, tableaux, lampes et mobilier d'art. La galerie s'ouvre aujourd'hui à la photographie."}</p>{" "}<div style={{marginTop: "28px", display: "flex", flexWrap: "wrap", gap: "24px 40px"}}><div><div style={{fontFamily: "'Cormorant Garamond', serif", fontSize: "44px", lineHeight: "1"}}>{"700 K+"}</div><div style={{marginTop: "6px", fontSize: "13px", color: "#8A5A44"}}>{"abonnés sur TikTok"}</div></div><div><div style={{fontFamily: "'Cormorant Garamond', serif", fontSize: "44px", lineHeight: "1"}}>{"120 K+"}</div><div style={{marginTop: "6px", fontSize: "13px", color: "#8A5A44"}}>{"abonnés sur Facebook"}</div></div><div><div style={{fontFamily: "'Cormorant Garamond', serif", fontSize: "44px", lineHeight: "1"}}>{"100 %"}</div><div style={{marginTop: "6px", fontSize: "13px", color: "#8A5A44"}}>{"pièces faites main"}</div></div></div>{" "}</div>{" "}</div>{" "}<div className="sr" style={{marginTop: "56px", height: "320px", overflow: "hidden", background: "#E6D6C4"}}><img src="/img/778bdeb45eeb80e7ab2a418fc1cb53ef" alt="Flacons de peinture acrylique et pinceaux de l'atelier" loading="lazy" style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 82%", display: "block"}} /></div>{" "}</section>{" "}{" "}<section id="photo" style={{background: "#F3E7DA", overflow: "hidden"}}>{" "}<div style={{maxWidth: "1280px", margin: "0 auto", padding: "120px 32px", display: "flex", flexWrap: "wrap", gap: "64px", alignItems: "center"}} className="m-px m-py m-gap">{" "}<div className="sr" style={{flex: "1 1 360px", minWidth: "0"}}>{" "}<div style={{fontSize: "12px", fontWeight: "800", letterSpacing: ".28em", textTransform: "uppercase", color: "#B8461A"}}>{"Nouveau · Photographie"}</div>{" "}<h2 style={{margin: "16px 0 0", fontFamily: "'Cormorant Garamond', serif", fontWeight: "400", fontSize: "clamp(40px, 4.4vw, 62px)", lineHeight: "1.02"}} className="m-h2">{"Le regard derrière "}<em style={{color: "#B8461A"}}>{"l'objectif"}</em></h2>{" "}<p style={{margin: "22px 0 0", maxWidth: "460px", fontSize: "17px", lineHeight: "1.8", color: "#5A3A30"}}>{"Portraits, scènes de vie et lumières d'Abidjan, en tirages d'art à commander en ligne et à accrocher chez vous."}</p>{" "}<a className="btn" href="/boutique" style={{marginTop: "32px", display: "inline-flex", alignItems: "center", gap: "10px", minHeight: "52px", padding: "0 26px", borderRadius: "999px", background: "#6B3626", color: "#FBF5EE", fontWeight: "700"}}>{"Voir les tirages"}</a>{" "}</div>{" "}<div style={{flex: "1 1 540px", minWidth: "0", position: "relative", height: "520px"}}>{" "}<div className="print" style={{position: "absolute", left: "0", top: "70px", width: "46%", padding: "14px 14px 52px", background: "#fff", boxShadow: "0 30px 60px -30px rgba(62,29,19,.5)", transform: "rotate(-6deg)"}}><div style={{aspectRatio: "4 / 5", background: "#EADCCC", overflow: "hidden"}}><img src="/img/b3c2721ad13c370013dfc1187d26964b" alt="Portrait de femme en robe jaune et collier de cauris" loading="lazy" style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%", display: "block"}} /></div><div style={{position: "absolute", left: "16px", bottom: "14px", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "19px"}}>{"Portrait"}</div></div>{" "}<div className="print" style={{position: "absolute", left: "30%", top: "0", width: "44%", padding: "14px 14px 52px", background: "#fff", boxShadow: "0 30px 60px -30px rgba(62,29,19,.5)", transform: "rotate(3deg)", zIndex: "2"}}><div style={{aspectRatio: "4 / 5", background: "#EADCCC", overflow: "hidden"}}><img src="/img/33b555ab12f069a5381cf4b7f2ea9a67" alt="Vendeuse de pagnes teints au marché" loading="lazy" style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 35%", display: "block"}} /></div><div style={{position: "absolute", left: "16px", bottom: "14px", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "19px"}}>{"Scène de vie"}</div></div>{" "}<div className="print" style={{position: "absolute", right: "0", top: "130px", width: "42%", padding: "14px 14px 52px", background: "#fff", boxShadow: "0 30px 60px -30px rgba(62,29,19,.5)", transform: "rotate(-2deg)", zIndex: "3"}}><div style={{aspectRatio: "4 / 5", background: "#EADCCC", overflow: "hidden"}}><img src="/img/692aba8e80b670f164eadc70a353d2ce" alt="Vue aérienne d’Abidjan et de ses échangeurs" loading="lazy" style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block"}} /></div><div style={{position: "absolute", left: "16px", bottom: "14px", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "19px"}}>{"Abidjan vue du ciel"}</div></div>{" "}</div>{" "}</div>{" "}</section>{" "}{" "}<section style={{maxWidth: "1280px", margin: "0 auto", padding: "120px 32px"}} className="m-px m-py">{" "}<div className="sr" style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", marginBottom: "48px"}}>{" "}<div><div style={{fontSize: "12px", fontWeight: "800", letterSpacing: ".28em", textTransform: "uppercase", color: "#B8461A"}}>{"La boutique"}</div><h2 style={{margin: "14px 0 0", fontFamily: "'Cormorant Garamond', serif", fontWeight: "400", fontSize: "clamp(40px, 4.4vw, 62px)", lineHeight: "1.02"}} className="m-h2">{"Emporter une œuvre"}</h2></div>{" "}<a href="/boutique" style={{fontWeight: "700", borderBottom: "1.5px solid currentColor", paddingBottom: "4px"}}>{"Toute la boutique"}</a>{" "}</div>{" "}<div className="m-cards" style={{display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(250px, 100%), 1fr))", gap: "32px 24px"}}>{" "}{(V.featured || []).map((p, $index) => (<React.Fragment key={$index}>{" "}<article className="pcard sr" style={{display: "flex", flexDirection: "column"}}>{" "}<a href={p?.shop} style={{display: "block", aspectRatio: "4 / 5", overflow: "hidden", background: "#EADCCC"}}><img src={p?.img} alt={p?.title} style={{width: "100%", height: "100%", objectFit: "cover", display: "block"}} /></a>{" "}<div style={{paddingTop: "16px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px"}}>{" "}<div><div style={{fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", fontWeight: "500", lineHeight: "1.1"}}>{p?.title}</div><div style={{marginTop: "4px", fontSize: "13px", color: "#8A5A44"}}>{p?.cat}{" · "}{p?.price}{p?.hasOld ? (<React.Fragment>{" "}<span style={{textDecoration: "line-through"}}>{p?.old}</span></React.Fragment>) : null}</div></div>{" "}<button onClick={p?.add} aria-label={`Ajouter ${p?.title ?? ""} au panier`} style={{flex: "none", width: "44px", height: "44px", border: "1.5px solid #6B3626", borderRadius: "50%", background: p?.bg, color: p?.fg, display: "grid", placeItems: "center"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg></button>{" "}</div>{" "}</article>{" "}</React.Fragment>))}{" "}</div>{" "}</section>{" "}{" "}<section id="actualites" style={{maxWidth: "1280px", margin: "0 auto", padding: "40px 32px 120px"}} className="m-px">{" "}<div className="sr" style={{display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", marginBottom: "40px"}}>{" "}<div><div style={{fontSize: "12px", fontWeight: "800", letterSpacing: ".28em", textTransform: "uppercase", color: "#B8461A"}}>{"Le journal de la galerie"}</div><h2 style={{margin: "14px 0 0", fontFamily: "'Cormorant Garamond', serif", fontWeight: "400", fontSize: "clamp(40px, 4.4vw, 62px)", lineHeight: "1.02"}} className="m-h2">{"Actualités"}</h2></div>{" "}<a href="/actualites" style={{fontWeight: "700", borderBottom: "1.5px solid currentColor", paddingBottom: "4px"}}>{"Toutes les actualités"}</a>{" "}</div>{" "}{V.noNews ? (<React.Fragment>{" "}<div className="sr m-px m-py" style={{padding: "72px 32px", borderTop: "1px solid #E2D0BE", borderBottom: "1px solid #E2D0BE", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center"}}>{" "}<svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#B8461A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M16 2v4"></path><path d="M8 2v4"></path><path d="M3 10h18"></path></svg>{" "}<p style={{margin: "20px 0 0", fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(28px, 2.6vw, 38px)", lineHeight: "1.15"}} className="m-h3">{"Aucune actualité pour le moment."}</p>{" "}<p style={{margin: "12px 0 0", maxWidth: "520px", fontSize: "15px", lineHeight: "1.8", color: "#7A4A38"}}>{"Expositions, nouvelles collections et coulisses de l'atelier seront annoncées ici. En attendant, suivez la galerie sur TikTok et Facebook."}</p>{" "}</div>{" "}</React.Fragment>) : null}{" "}{V.hasNews ? (<React.Fragment>{" "}<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(300px, 100%), 1fr))", gap: "24px"}}>{" "}{(V.news || []).map((a, $index) => (<React.Fragment key={$index}>{" "}<article className="sr" style={{display: "flex", flexDirection: "column", background: "#fff", border: "1px solid #EADBC8", borderRadius: "20px", overflow: "hidden"}}>{a?.hasImg ? (<React.Fragment><img src={a?.img} alt="" loading="lazy" style={{display: "block", width: "100%", aspectRatio: "16 / 10", objectFit: "cover"}} /></React.Fragment>) : null}<div style={{padding: "24px"}}><div style={{fontSize: "12px", fontWeight: "800", letterSpacing: ".16em", textTransform: "uppercase", color: "#B8461A"}}>{a?.date}</div><h3 style={{margin: "10px 0 0", fontFamily: "'Cormorant Garamond', serif", fontWeight: "500", fontSize: "28px", lineHeight: "1.1"}}>{a?.titre}</h3><p style={{margin: "10px 0 0", fontSize: "15px", lineHeight: "1.75", color: "#7A4A38", whiteSpace: "pre-line", display: "-webkit-box", WebkitLineClamp: "4", WebkitBoxOrient: "vertical", overflow: "hidden"}}>{a?.texte}</p></div></article>{" "}</React.Fragment>))}{" "}</div>{" "}</React.Fragment>) : null}{" "}</section>{" "}<footer id="contact" style={{background: "#3E1D13", color: "#FBF5EE"}}>{" "}<div style={{maxWidth: "1280px", margin: "0 auto", padding: "96px 32px 40px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "48px"}} className="m-px m-py m-gap">{" "}<div style={{flex: "1 1 420px"}}>{" "}<p style={{margin: "0", fontFamily: "'Cormorant Garamond', serif", fontWeight: "400", fontSize: "clamp(36px, 4vw, 56px)", lineHeight: "1.05"}} className="m-h2">{"Venez voir les œuvres "}<em style={{color: "#E8955F"}}>{"en vrai."}</em></p>{" "}<p style={{margin: "16px 0 0", fontSize: "15px", color: "rgba(251,245,238,.72)"}}>{"Prenez rendez-vous sur "}<a href="https://wa.me/2250584863213?text=Bonjour%20OTNIEL%20GALERIE%2C%20je%20veux%20prendre%20rendez-vous" target="_blank" rel="noopener" style={{color: "#E8955F", fontWeight: "700", textDecoration: "underline", textUnderlineOffset: "3px"}}>{"WhatsApp"}</a>{"."}</p>{" "}</div>{" "}<div style={{flex: "0 1 320px", display: "flex", flexDirection: "column", gap: "12px", fontSize: "15px"}}>{" "}<a href="tel:+2250584863213" style={{display: "inline-flex", alignItems: "center", gap: "8px", color: "#FBF5EE"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="#E8955F" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"></path></svg>{"Téléphone : +225 0584863213"}</a>{" "}<a href="https://wa.me/2250584863213" target="_blank" rel="noopener" style={{display: "inline-flex", alignItems: "center", gap: "8px", color: "#FBF5EE"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.3.3c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3z"></path></svg>{"WhatsApp : +225 0584863213"}</a>{" "}<span style={{color: "rgba(251,245,238,.6)", fontSize: "13px"}}>{"Paiement : Orange Money, MTN MoMo, Moov, Wave, carte bancaire"}</span>{" "}<span style={{display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px", marginTop: "2px"}}><strong style={{color: "rgba(251,245,238,.6)", fontSize: "13px", fontWeight: "700"}}>{"Suivez-nous sur nos réseaux sociaux :"}</strong><a href="https://web.facebook.com/otnieldesigner01" target="_blank" rel="noopener" aria-label="Facebook Otniel Galerie" style={{display: "block", lineHeight: "0"}}><img src="/img/79385cc195dfcbbf4cde3e72aa9e1112" alt="Facebook" width="30" height="30" style={{borderRadius: "7px", display: "block"}} /></a><a href="https://www.tiktok.com/@otnielgalerie.03" target="_blank" rel="noopener" aria-label="TikTok Otniel Galerie" style={{display: "block", lineHeight: "0"}}><svg width="30" height="30" viewBox="0 0 30 30" role="img" aria-label="TikTok" style={{display: "block", width: "30px", height: "30px", flexShrink: "0"}}><defs><path id="tkn" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.790v4.03c-1.44-.05-2.890-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.070-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"></path></defs><rect width="30" height="30" rx="7" fill="#161321"></rect><g transform="translate(4.4 3.6) scale(.95)"><use href="#tkn" fill="#25F4EE" transform="translate(-.9 -.9)"></use><use href="#tkn" fill="#FE2C55" transform="translate(.9 .9)"></use><use href="#tkn" fill="#FFFFFF"></use></g></svg></a></span>{" "}</div>{" "}</div>{" "}<div style={{maxWidth: "1280px", margin: "0 auto", padding: "24px 32px 36px", borderTop: "1px solid rgba(251,245,238,.14)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "12px", fontSize: "13px", color: "rgba(251,245,238,.6)"}} className="m-px">{" "}<span style={{display: "flex", alignItems: "center", gap: "10px"}}><svg width="22" height="22" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="36" fill="none" stroke="#FBF5EE" strokeWidth="14"></circle><circle cx="61" cy="39" r="8" fill="#E8955F"></circle></svg>{"© 2026 Otniel Galerie. Tous droits réservés."}</span>{" "}<span>{"Site créé par "}<a href="https://www.zematechnologies.com" target="_blank" rel="noopener" style={{color: "#E8955F", fontWeight: "700", textDecoration: "underline", textUnderlineOffset: "3px"}}>{"ZEMA TECHNOLOGIES"}</a></span>{" "}<span>{"Abidjan · Côte d'Ivoire"}</span>{" "}</div>{" "}</footer>{" "}<div role="status" aria-live="polite" className="toast" style={{position: "fixed", right: "24px", bottom: "24px", zIndex: "90", display: "flex", alignItems: "center", gap: "14px", padding: "12px 12px 12px 14px", borderRadius: "18px", background: "#3E1D13", color: "#FBF5EE", boxShadow: "0 24px 48px -16px rgba(62,29,19,.55)", opacity: V.toastO, transform: `translateY(${V.toastY ?? ""})`, pointerEvents: V.toastPE}}>{" "}<img src={V.toastImg} alt="" style={{width: "48px", height: "48px", borderRadius: "10px", objectFit: "cover"}} />{" "}<div style={{minWidth: "0"}}><div style={{fontSize: "11px", fontWeight: "800", letterSpacing: ".14em", textTransform: "uppercase", color: "#E2A93B"}}>{"Ajouté au panier"}</div><div style={{fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", fontWeight: "600", lineHeight: "1.15"}}>{V.toastName}</div></div>{" "}<button type="button" onClick={V.openDrawer} style={{border: "0", cursor: "pointer", marginLeft: "8px", display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 16px", borderRadius: "999px", background: "#B8461A", color: "#fff", fontWeight: "700", fontSize: "14px"}}>{"Voir le panier"}</button>{" "}</div>{" "}{" "}<div className={`dbg ${V.dCls ?? ""}`} onClick={V.closeDrawer} style={{position: "fixed", inset: "0", zIndex: "94", background: "rgba(62,29,19,.3)", pointerEvents: V.dPE}}></div>{" "}<aside className={`drawer ${V.dCls ?? ""}`} role="dialog" aria-modal="true" aria-label="Ma sélection" aria-hidden={V.dHidden} onKeyDown={V.onDrawerKey} style={{position: "fixed", top: "0", bottom: "0", right: "0", zIndex: "95", width: "min(440px, 100vw)", background: "#FBF5EE", color: "#6B3626", boxShadow: "-30px 0 60px -30px rgba(62,29,19,.45)", display: "flex", flexDirection: "column"}}>{" "}<div style={{padding: "28px 28px 20px", borderBottom: "1px solid #E2D0BE", display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px"}} className="m-px">{" "}<div><div style={{fontSize: "11px", fontWeight: "800", letterSpacing: ".24em", textTransform: "uppercase", color: "#B8461A"}}>{V.cartCount}{" œuvre(s)"}</div><div style={{marginTop: "6px", fontFamily: "'Cormorant Garamond', serif", fontSize: "32px", lineHeight: "1"}}>{"Ma sélection"}</div></div>{" "}<button type="button" ref={V.setDClose} onClick={V.closeDrawer} aria-label="Fermer la sélection" style={{flex: "none", width: "44px", height: "44px", border: "1px solid #DCC7B2", borderRadius: "50%", background: "transparent", color: "#6B3626", display: "grid", placeItems: "center", cursor: "pointer"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>{" "}</div>{" "}<div style={{flex: "1", overflow: "auto", padding: "8px 28px"}} className="m-px">{" "}{V.selEmpty ? (<React.Fragment><p style={{margin: "40px 0", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic", fontSize: "22px", color: "#8A5A44"}}>{"Votre sélection est encore vide. Ajoutez une œuvre depuis la galerie ou la boutique."}</p></React.Fragment>) : null}{" "}{(V.sel || []).map((r, $index) => (<React.Fragment key={$index}>{" "}<div style={{display: "flex", gap: "16px", alignItems: "center", padding: "18px 0", borderBottom: "1px solid #EADBC8"}}>{" "}<img src={r?.img} alt="" style={{flex: "none", width: "72px", height: "90px", objectFit: "cover", background: "#EADCCC"}} />{" "}<div style={{flex: "1", minWidth: "0"}}><div style={{fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", lineHeight: "1.1"}}>{r?.name}</div><div style={{marginTop: "4px", fontSize: "12px", color: "#8A5A44"}}>{r?.detail}</div><div style={{marginTop: "6px", fontSize: "14px", fontWeight: "700"}}>{r?.price}</div></div>{" "}<button type="button" onClick={r?.remove} aria-label={`Retirer ${r?.name ?? ""}`} style={{flex: "none", width: "44px", height: "44px", border: "0", background: "transparent", color: "#8A5A44", display: "grid", placeItems: "center", cursor: "pointer"}}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M3 6h18"></path><path d="M8 6V4h8v2"></path><path d="M6 6l1 14h10l1-14"></path></svg></button>{" "}</div>{" "}</React.Fragment>))}{" "}</div>{" "}<div style={{padding: "22px 28px 28px", borderTop: "1px solid #E2D0BE"}} className="m-px">{" "}<div style={{display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px"}}><span style={{fontSize: "13px", color: "#8A5A44"}}>{"Total"}</span><span style={{fontFamily: "'Cormorant Garamond', serif", fontSize: "34px"}}>{V.selTotal}</span></div>{" "}{V.selDevis ? (<React.Fragment><div style={{marginTop: "4px", textAlign: "right", fontSize: "12px", color: "#B8461A"}}>{V.selDevisNote}</div></React.Fragment>) : null}{" "}{V.selHas ? (<React.Fragment><a href="/panier" style={{marginTop: "18px", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "56px", borderRadius: "999px", background: "#6B3626", color: "#FBF5EE", fontSize: "12px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase"}}>{"Finaliser l'acquisition"}</a></React.Fragment>) : null}{" "}<button type="button" onClick={V.closeDrawer} style={{marginTop: "8px", width: "100%", minHeight: "48px", border: "0", background: "transparent", color: "#6B3626", fontSize: "12px", fontWeight: "700", letterSpacing: ".14em", textTransform: "uppercase", cursor: "pointer"}}>{"Poursuivre la visite"}</button>{" "}</div>{" "}</aside>{" "}</div></React.Fragment>);
};

export default Component;
