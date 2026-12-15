const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const N = 300;
const temperature = (p) => 20 + 210 * Math.pow(p, 0.6);   // même formule que le rendu Blender
let lang = 'fr';

const T = {
  fr: { phases: [[0, 'Grain vert', 'Faites défiler, le tambour chauffe.'], [100, 'Séchage', "L'eau du grain s'évapore."],
      [150, 'Le grain jaunit', 'Les sucres commencent à caraméliser.'], [190, 'Premier crack', 'Le grain éclate. La vraie torréfaction commence.'],
      [204, 'Développement', 'Les arômes se construisent, seconde après seconde.'], [221, 'Second crack', 'Corps, amertume, huiles à la surface.']],
    mots: ['VERT', 'SÉCHAGE', 'BLOND', 'CRACK', 'MOYEN', 'FONCÉ'],
    notes: ['Herbacé · céréale crue', 'Pain grillé · foin', 'Agrumes · fleur blanche', 'Caramel · noisette · cacao', 'Chocolat noir · épices · bois'],
    ajouter: 'Ajouter au panier', moutures: ['En grains', 'Moulu filtre', 'Moulu espresso'],
    fiches: { vert: ['Grain vert', 'Pas encore torréfié, pour ceux qui le torréfient chez eux, à la poêle ou au four.'],
      eth: ['Éthiopie · blond', 'Sorti juste après le premier crack. Vif et floral, avec des notes d’agrumes et de thé.'],
      col: ['Colombie · moyen', 'Un café équilibré, caramel et noisette, avec une pointe de cacao. Parfait en filtre comme en espresso.'],
      bre: ['Brésil · foncé', 'Poussé jusqu’au second crack, pour un café corsé aux notes de chocolat noir et d’épices.'] } },
  en: { phases: [[0, 'Green bean', 'Scroll down and the drum heats up.'], [100, 'Drying', 'The water in the bean evaporates.'],
      [150, 'Yellowing', 'The sugars start to caramelise.'], [190, 'First crack', 'The bean cracks open. The real roast begins.'],
      [204, 'Development', 'Flavours build, second by second.'], [221, 'Second crack', 'Body, bitterness, oils on the surface.']],
    mots: ['GREEN', 'DRYING', 'LIGHT', 'CRACK', 'MEDIUM', 'DARK'],
    notes: ['Grassy · raw grain', 'Toast · hay', 'Citrus · white flowers', 'Caramel · hazelnut · cocoa', 'Dark chocolate · spices · wood'],
    ajouter: 'Add to bag', moutures: ['Whole beans', 'Filter grind', 'Espresso grind'],
    fiches: { vert: ['Green beans', 'Not roasted yet, for people who roast at home, in a pan or in the oven.'],
      eth: ['Ethiopia · light', 'Dropped right after first crack. Bright and floral, with notes of citrus and tea.'],
      col: ['Colombia · medium', 'A balanced coffee, caramel and hazelnut with a hint of cocoa. Great as filter or espresso.'],
      bre: ['Brazil · dark', 'Taken to second crack, for a full-bodied coffee with notes of dark chocolate and spices.'] } },
};
const CAFES = {
  eth: { fr: 'Éthiopie', en: 'Ethiopia', deg: { fr: 'Blond · 250 g', en: 'Light · 250 g' }, prix: 13.90, sac: 'media/sachets/eth.webp' },
  col: { fr: 'Colombie', en: 'Colombia', deg: { fr: 'Moyen · 250 g', en: 'Medium · 250 g' }, prix: 11.90, sac: 'media/sachets/col.webp' },
  bre: { fr: 'Brésil', en: 'Brazil', deg: { fr: 'Foncé · 250 g', en: 'Dark · 250 g' }, prix: 10.50, sac: 'media/sachets/bre.webp' },
  vert: { fr: 'Grain vert', en: 'Green beans', deg: { fr: 'À torréfier · 1 kg', en: 'To roast · 1 kg' }, prix: 14.00, sac: 'media/sachets/vert.webp' },
};
const eur = (n) => n.toLocaleString(lang === 'en' ? 'en-GB' : 'fr-FR', { style: 'currency', currency: 'EUR' });

// --------------------------------------------------------------- couleur de la page = couleur des grains (vives)
const STOPS = [[20, [47,191,90]], [110, [150,214,40]], [155, [255,170,30]], [188, [255,112,26]], [204, [242,54,28]], [216, [160,30,14]], [230, [40,12,6]]];
function couleur(t) {
  for (let i = 1; i < STOPS.length; i++) if (t <= STOPS[i][0]) {
    const [t0, a] = STOPS[i - 1], [t1, b] = STOPS[i], k = (t - t0) / (t1 - t0);
    return a.map((v, j) => Math.round(v + (b[j] - v) * k));
  }
  return STOPS[STOPS.length - 1][1];
}

// --------------------------------------------------------------- film du tambour (Blender)
const cv = $('#tambour'), cx = cv.getContext('2d');
const images = [];
let actuelle = -1;
for (let i = 1; i <= N; i++) { const im = new Image(); im.decoding = 'async';
  im.onload = () => { if (i - 1 === actuelle || !(images[actuelle] && images[actuelle].naturalWidth)) dessine(Math.max(0, actuelle)); };
  images.push(im); }
const charge = (k) => { const im = images[k]; if (im && !im.getAttribute('src')) im.src = `film/${String(k + 1).padStart(4, '0')}.webp`; };
function autour(k) { for (let j = Math.max(0, k - 6); j <= Math.min(N - 1, k + 36); j++) charge(j); }
autour(0); for (let k = 0; k < N; k += 15) charge(k); charge(N - 1);
function dessine(k) {
  let im = images[k];
  if (!im || !im.complete || !im.naturalWidth) im = images.slice(0, k + 1).reverse().find((x) => x.complete && x.naturalWidth);
  if (!im) return;
  cx.clearRect(0, 0, cv.width, cv.height); cx.drawImage(im, 0, 0, cv.width, cv.height);
}

const cafeDe = (t) => (t < 185 ? 'vert' : t < 206 ? 'eth' : t < 218 ? 'col' : 'bre');
let tempAff = 20, crackVu = false, cafeAff = '';
function maj() {
  const sec = $('.torrefaction'), r = sec.getBoundingClientRect();
  const s = Math.min(1, Math.max(0, -r.top / (sec.offsetHeight - innerHeight)));
  document.body.classList.toggle('apres', r.bottom <= $('header.haut').offsetHeight);
  const k = Math.round(s * (N - 1));
  if (k !== actuelle) { actuelle = k; autour(k); dessine(k); }
  const t = temperature(k / (N - 1)); tempAff = t;
  $('#temp').firstChild.nodeValue = Math.round(t);
  const c = couleur(t);
  document.documentElement.style.setProperty('--fond', `rgb(${c})`);
  const clair = t < 150;
  document.body.classList.toggle('sombre', !clair);
  document.documentElement.style.setProperty('--texte', clair ? '#0C1A0A' : '#FFFFFF');
  const ph = T[lang].phases.filter((x) => t >= x[0]).pop();
  if ($('#phase').textContent !== ph[1]) { $('#phase').textContent = ph[1]; $('#phaseSous').textContent = ph[2]; }
  const i = T[lang].phases.indexOf(ph);
  $('#motFond').textContent = T[lang].mots[i];
  const n = t < 150 ? 0 : t < 190 ? 1 : t < 204 ? 2 : t < 218 ? 3 : 4;
  $('#notes').textContent = T[lang].notes[n];
  const cafe = cafeDe(t), cc = CAFES[cafe];
  if (cafe !== cafeAff) {
    cafeAff = cafe; const im = $('#sacMini'); im.src = cc.sac;
    im.classList.remove('saute'); void im.offsetWidth; im.classList.add('saute'); setTimeout(() => im.classList.remove('saute'), 420);
  }
  $('#prodNom').textContent = `${cc[lang]} · ${cc.deg[lang].split(' · ')[1]} · ${eur(cc.prix)}`;
  const ech = $('.echelle'), h = ech.offsetHeight - 68, frac = (t - 20) / 210;
  $('#curseur').style.top = `${34 + h * (1 - frac)}px`;
  $('#rempli').style.height = `${h * frac}px`;
  $$('.cran').forEach((c2) => { const tc = +c2.dataset.t; c2.style.top = `${34 + h * (1 - (tc - 20) / 210)}px`; c2.classList.toggle('on', Math.abs(t - tc) < 7 || (tc === 25 && t < 60)); });
  if (t >= 196 && !crackVu) { crackVu = true; const m = $('#mesure'); m.classList.remove('crack'); void m.offsetWidth; m.classList.add('crack'); craque(); }
  if (t < 190) crackVu = false;
}
addEventListener('scroll', maj, { passive: true });
addEventListener('resize', maj);

// --------------------------------------------------------------- fiche du café, avec le choix de la mouture
let ficheCafe = null, ficheMouture = 0;
function moutures() {
  $('#ficheMoutures').innerHTML = ficheCafe === 'vert' ? '' : T[lang].moutures.map((m, k) => `<button data-m="${k}" class="${k === ficheMouture ? 'on' : ''}">${m}</button>`).join('');
}
function ouvrirFiche() {
  ficheCafe = cafeDe(tempAff);
  const [nom, texte] = T[lang].fiches[ficheCafe], c = CAFES[ficheCafe];
  const roti = { eth: 199, col: 211, bre: 224 }[ficheCafe];          // la température imprimée sur le sachet
  $('#ficheDeg').textContent = roti
    ? (lang === 'en' ? `Roasted at ${roti} °C · ${c.deg[lang]}` : `Torréfié à ${roti} °C · ${c.deg[lang]}`)
    : (lang === 'en' ? `Unroasted · ${c.deg[lang]}` : `Non torréfié · ${c.deg[lang]}`);
  $('#ficheNom').textContent = nom; $('#ficheTexte').textContent = texte; $('#fichePrix').textContent = eur(c.prix);
  $('#ficheSac').src = c.sac; $('#ajouter').textContent = T[lang].ajouter; moutures();
  $('#fiche').classList.add('ouverte');
}
$('#sortir').addEventListener('click', ouvrirFiche);
$('#fermer').addEventListener('click', () => $('#fiche').classList.remove('ouverte'));
$('#ficheMoutures').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; ficheMouture = +b.dataset.m; moutures(); });

// --------------------------------------------------------------- panier
const SEUIL = 35, PORT = 4.90;
let panier = [];
// le panier gardé dans le navigateur peut avoir été modifié : on ne garde que des cafés connus, des quantités entières de 1 à 49
try {
  const lu = JSON.parse(localStorage.getItem('braise-panier') || '[]');
  panier = (Array.isArray(lu) ? lu : []).filter((l) => l && typeof l === 'object' && Object.hasOwn(CAFES, l.c)
    && Number.isInteger(l.q) && l.q > 0 && l.q < 50 && [0, 1, 2].includes(l.m)).slice(0, 12)
    .map((l) => ({ c: l.c, q: l.q, m: l.c === 'vert' ? 0 : l.m }));
} catch (e) { panier = []; }
function sauver() { try { localStorage.setItem('braise-panier', JSON.stringify(panier)); } catch (e) {} }
function peindrePanier() {
  const n = panier.reduce((a, l) => a + l.q, 0);
  $('#nb').textContent = n;
  const st = panier.reduce((a, l) => a + l.q * CAFES[l.c].prix, 0);
  const port = st === 0 || st >= SEUIL ? 0 : PORT;
  $('#sousTotal').textContent = eur(st);
  $('#port').textContent = st === 0 ? '—' : port === 0 ? (lang === 'en' ? 'Free' : 'Offerte') : eur(port);
  $('#total').textContent = eur(st + port);
  const reste = SEUIL - st;
  $('#livraison').innerHTML = (reste > 0
    ? (lang === 'en' ? `Only <b>${eur(reste)}</b> to go for free shipping` : `Plus que <b>${eur(reste)}</b> pour la livraison offerte`)
    : (lang === 'en' ? '<b>Free shipping</b> unlocked ✓' : '<b>Livraison offerte</b> ✓'))
    + '<div class="barre"><i></i></div>';
  $('#livraison .barre i').style.width = `${Math.min(100, st / SEUIL * 100)}%`;
  $('#lignes').innerHTML = panier.length ? panier.map((l, i) => {
    const c = CAFES[l.c];
    const mm = l.c === 'vert' ? '' : `<div class="mini-moutures">${T[lang].moutures.map((m, k) => `<button data-i="${i}" data-m="${k}" class="${k === l.m ? 'on' : ''}">${m}</button>`).join('')}</div>`;
    return `<div class="ligne-p"><img src="${c.sac}" alt=""><div><div class="nom">${c[lang]}</div><div class="det">${c.deg[lang]}</div>${mm}</div>
      <div class="qte"><div class="pas"><button data-i="${i}" data-d="-1" aria-label="−">−</button><span>${l.q}</span><button data-i="${i}" data-d="1" aria-label="+">+</button></div><div class="prix-l">${eur(l.q * c.prix)}</div></div></div>`;
  }).join('') : `<div class="vide">${lang === 'en' ? 'Your bag is empty. Scroll up and roast a coffee.' : 'Votre panier est vide. Remontez et torréfiez un café.'}</div>`;
}
function ouvrirPanier() { $('#merci').classList.remove('on'); $('#tiroir').classList.add('on'); $('#voilePanier').classList.add('on'); $('#tiroir').setAttribute('aria-hidden', 'false'); }
function fermerPanier() { $('#tiroir').classList.remove('on'); $('#voilePanier').classList.remove('on'); $('#tiroir').setAttribute('aria-hidden', 'true'); }
function ajouterCafe(c, m) {
  const l = panier.find((x) => x.c === c && x.m === m);
  if (l) l.q = Math.min(49, l.q + 1); else panier.push({ c, q: 1, m });
  sauver(); peindrePanier();
  $('#nb').animate([{ transform: 'scale(1.7)' }, { transform: 'scale(1)' }], { duration: 340 });
  setTimeout(ouvrirPanier, 300);
}
$('#ajouter').addEventListener('click', () => { ajouterCafe(ficheCafe, ficheCafe === 'vert' ? 0 : ficheMouture); $('#fiche').classList.remove('ouverte'); });
$$('.ajout').forEach((b) => b.addEventListener('click', () => ajouterCafe(b.dataset.cafe, 0)));
$('#ouvrirPanier').addEventListener('click', ouvrirPanier);
$('#fermerPanier').addEventListener('click', fermerPanier);
$('#voilePanier').addEventListener('click', fermerPanier);
addEventListener('keydown', (e) => { if (e.key === 'Escape') fermerPanier(); });
$('#lignes').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  const i = +b.dataset.i;
  if (b.dataset.d) { panier[i].q = Math.min(49, Math.max(0, panier[i].q + +b.dataset.d)); if (!panier[i].q) panier.splice(i, 1); }
  else if (b.dataset.m) panier[i].m = +b.dataset.m;
  sauver(); peindrePanier();
});
$$('.payer').forEach((b) => b.addEventListener('click', () => { if (!panier.length) return; $('#merci').classList.add('on'); $('#tiroir').scrollTop = 0; panier = []; sauver(); peindrePanier(); }));

// --------------------------------------------------------------- petit crépitement au premier crack (si le visiteur a cliqué)
let audio = null;
addEventListener('pointerdown', () => { if (!audio) { try { audio = new AudioContext(); } catch (e) {} } }, { once: true });
function craque() {
  if (!audio || audio.state !== 'running') return;
  for (let i = 0; i < 9; i++) {
    const t0 = audio.currentTime + Math.random() * 0.9, d = 0.018 + Math.random() * 0.02;
    const buf = audio.createBuffer(1, Math.ceil(audio.sampleRate * d), audio.sampleRate), ch = buf.getChannelData(0);
    for (let j = 0; j < ch.length; j++) ch[j] = (Math.random() * 2 - 1) * Math.pow(1 - j / ch.length, 3);
    const src = audio.createBufferSource(); src.buffer = buf;
    const f = audio.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800 + Math.random() * 2500; f.Q.value = 0.9;
    const g = audio.createGain(); g.gain.value = 0.25 + Math.random() * 0.3;
    src.connect(f).connect(g).connect(audio.destination); src.start(t0);
  }
}

// --------------------------------------------------------------- langue
function traduire() {
  $$('[data-en]').forEach((el) => { if (!el.dataset.fr) el.dataset.fr = el.innerHTML; el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.fr; });
  $$('.langues button').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
  document.documentElement.lang = lang;
  document.title = lang === 'en' ? 'BRAISE · Roast as you scroll' : 'BRAISE · Torréfiez en défilant';
  $$('[data-en-aria]').forEach((el) => { if (!el.dataset.frAria) el.dataset.frAria = el.getAttribute('aria-label'); el.setAttribute('aria-label', lang === 'en' ? el.dataset.enAria : el.dataset.frAria); });
  $('#phase').textContent = ''; cafeAff = ''; maj(); peindrePanier();
  if ($('#fiche').classList.contains('ouverte')) ouvrirFiche();
}
$$('.langues button').forEach((b) => b.addEventListener('click', () => { lang = b.dataset.lang; try { localStorage.setItem('braise-lang', lang); } catch (e) {} traduire(); }));
const q = new URLSearchParams(location.search).get('lang');
try { lang = q || localStorage.getItem('braise-lang') || (navigator.language || 'fr').slice(0, 2); } catch (e) { lang = q || 'fr'; }
if (lang !== 'en') lang = 'fr';
traduire();

maj();
