/* =====================================================================================================
   Masquo, noir et vert lime : langues FR | EN, entrée du haut de page (la machine), apparitions au défilement,
   visionneuse (images en grand, vidéos FR / EN), formulaire « Parlons de votre projet ». Aucune librairie.
   Les textes anglais sont dans le HTML, les textes français ici (dictionnaire FR).
   Tout ce que tape un visiteur est écrit avec textContent, jamais avec innerHTML.
   ===================================================================================================== */
(() => {
  'use strict';

  const root = document.documentElement;
  root.classList.add('js');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nb = ' ';      // espace insécable (typographie française)

  /* ------------------------------------------------------------------ textes français */
  const FR = {
    'skip': 'Aller au contenu',
    'nav.work': 'Réalisations',
    'nav.services': 'Services',
    'nav.support': 'Accompagnement',
    'nav.faq': 'Questions',
    'cta.talk': 'Parlons de votre projet',
    'h.title': '<span>Votre commerce</span><span>en ligne, créé</span><span>et <em>automatisé.</em></span>',
    'h.lead': 'Sites et boutiques en ligne, automatisations, tableaux de bord Excel et applis Android. Je les construis et je vous accompagne sur tout le projet, du premier échange jusqu’après la mise en ligne.',
    'h.b2': 'Voir les réalisations',
    'h.f1': `<b>24${nb}h</b> pour vous répondre`,
    'h.f2': '<b>Prix fixe</b> avant de commencer',
    'h.f3': '<b>Accompagnement</b> de A à Z',
    'a.machine': 'Mes réalisations',
    'tools': 'Les outils que j’utilise',
    'w.title': 'Réalisations',
    'w.lead': 'Des projets qui marchent, à ouvrir et à essayer. Les codes A1, A2, A3… sont ceux des cases de la machine, en haut de la page.',
    'a1.t': 'LAGOA, une boutique de lunettes de soleil',
    'a1.p': 'Un thème Shopify. On touche une couleur, la paire change sur le lagon. La deuxième paire est offerte, et c’est le client qui la choisit.',
    'a1.g': 'Au téléphone, on touche PALAWAN et la paire change avec ses verres.',
    'a2.t': 'BRUME, un parfum gravé au prénom',
    'a2.p': 'Le prénom apparaît sur le flacon pendant qu’on l’écrit. Le panier s’ouvre sur le côté, et on paie en un geste.',
    'a2.s1': '<b>1</b> On tape «' + nb + 'Emma' + nb + '», il se grave en direct',
    'a2.s2': '<b>2</b> Le flacon gravé arrive dans le panier',
    'a2.s3': `<b>3</b> Payé en un geste, flacon n°${nb}0348`,
    'a3.t': 'Solaria, douze villas face au coucher du soleil',
    'a3.p': 'Un site de promoteur avec de vraies vidéos, la carte des villas libres et le plan de chaque villa, surfaces calculées.',
    'a3.g1': 'Sur la carte, une couleur dit si la villa est libre, réservée ou vendue.',
    'a3.g2': `La villa 03${nb}: son plan, ses surfaces et son prix.`,
    'b1.t': 'Order Autopilot, la boutique qui tourne la nuit',
    'b1.p': `Chaque commande est traitée sans personne${nb}: paiement, contrôle anti-fraude, stock, facture, étiquette et emails. En test, il faut environ 2${nb}secondes de la commande à l’étiquette.`,
    'b1.v': `Voir la vidéo · 33${nb}s`,
    'b1.n1': 'Une commande arrive. Payée, facturée, étiquette et email en deux secondes.',
    'b1.n2': 'Le transporteur ne répond plus. Le colis part avec le second, tout seul.',
    'b1.n3': 'Une commande louche. Elle est mise de côté, rien n’est prélevé.',
    'b1.n4': 'Une seule commande vous attend. Vous dites oui, ou non.',
    'b2.t': 'MesGigas et Bolide, deux applis Android',
    'b2.p': 'Un suivi des données mobiles avec alertes, et des cartes de révision avec statistiques. Utilisées tous les jours.',
    'b2.v': 'Voir les applis en vidéo',
    'b3.t': 'BRAISE, un torréfacteur de café',
    'b3.p': 'On fait défiler la page et le tambour chauffe, de 20 à 230 °C. Les grains brunissent et toute la page prend leur couleur. Puis on choisit son café, sa mouture, et on paie en un geste.',
    'b3.s1': 'Grain vert',
    'b3.s2': 'Séchage',
    'b3.s3': 'Le grain jaunit',
    'b3.s4': 'Premier crack',
    'b3.s5': 'Second crack',
    'w.also': 'Aussi',
    'x1.t': 'Une année de ventes sur une page',
    'x1.p': `Tableau de bord Excel · 1${nb}830 commandes résumées en 8 chiffres clés`,
    'x2.t': 'Devis et factures dans Excel',
    'x2.p': 'Totaux automatiques, historique payée, impayée ou en retard',
    'x3.t': 'Robot de collecte + rapport Excel',
    'x3.p': `Python · un catalogue de 1${nb}000 livres, un rapport propre en une minute`,
    'a.store': 'Ouvrir la boutique',
    'a.site': 'Ouvrir le site',
    'a.full': 'Voir en grand',
    'a.same': 'Je veux la même chose →',
    'w.note': 'Les noms et chiffres affichés dans ces exemples sont des données de démonstration.',
    's.title': 'Ce que je peux construire pour vous',
    's1.t': 'Site web ou boutique en ligne',
    's1.p': 'Un site ou une boutique sur mesure, beau sur téléphone, avec Shopify ou sans.',
    's1.d': `dès 3${nb}jours`,
    's2.t': 'Automatisation',
    's2.p': 'Commandes, factures, emails et rapports traités tout seuls avec n8n, Make, Zapier ou Python, et une étape IA quand c’est utile.',
    's2.d': `dès 3${nb}jours`,
    's3.t': 'Tableau de bord Excel ou Google Sheets',
    's3.p': 'Vos chiffres sur une page claire, avec des factures et des suivis qui se calculent seuls.',
    's3.d': `dès 2${nb}jours`,
    's4.t': 'Appli Android',
    's4.p': 'Votre idée en appli à installer, avec le code source. Je corrige et mets aussi à jour les applis existantes.',
    's4.d': `dès 5${nb}jours`,
    's.q': 'prix fixe sur devis',
    's.talk': 'En parler',
    's.also': `Aussi${nb}: chatbots IA, collecte de données, landing pages et intégrations d’API.`,
    'how.t': 'Je vous accompagne du premier message jusqu’après la livraison',
    'how.pay': 'Paiement sécurisé, seulement quand le prix vous convient. Aucun mot de passe ne vous est demandé.',
    'how.cta': 'Parlez-moi de votre projet →',
    'how1.t': 'Vous décrivez votre projet',
    'how1.p': 'Deux minutes avec le formulaire en bas de la page.',
    'how2.t': `Je vous réponds sous 24${nb}h`,
    'how2.p': 'Avec un plan et un prix fixe. Vous décidez ensuite, sans engagement.',
    'how3.t': 'Je construis, vous suivez',
    'how3.p': 'Vous essayez un aperçu à chaque étape et vous demandez les changements.',
    'how4.t': 'C’est livré, et je reste là',
    'how4.p': `Avec les fichiers sources et 14${nb}jours de corrections gratuites. Ensuite, je reste disponible pour faire évoluer votre projet.`,
    'ab.title': 'Derrière Masquo, un seul interlocuteur',
    'ab.p': 'Je construis des boutiques, des automatisations et des applis de A à Z. Chaque projet de cette page marche vraiment, vous pouvez l’ouvrir et l’essayer. Vous parlez toujours à la même personne, du premier échange jusqu’après la mise en ligne.',
    'ab.f1': 'Français · anglais',
    'ab.f1s': 'des clients partout dans le monde',
    'ab.f2': '8 projets',
    'ab.f2s': 'à ouvrir sur ce site',
    'ab.f3': 'Code source',
    'ab.f3s': 'livré avec chaque projet',
    'q.title': 'Ce qu’on me demande souvent',
    'q1': `Combien ça coûte${nb}?`,
    'q1a': 'Chaque projet est différent. Après votre message, je vous envoie un prix fixe, avant de commencer. Pas de surprise ensuite.',
    'q2': `En combien de temps${nb}?`,
    'q2a': 'Quelques jours pour une boutique ou une automatisation simple, une à trois semaines pour un projet complet. Le délai est écrit dans le devis.',
    'q3': `Comment se passe le paiement${nb}?`,
    'q3a': 'Par un paiement sécurisé, seulement quand le prix et le délai vous conviennent.',
    'q4': `Dois-je vous donner mes mots de passe${nb}?`,
    'q4a': 'Non. Sur Shopify, vous m’invitez comme collaborateur. Pour le reste, des accès limités suffisent.',
    'q5': `Et si je veux des changements${nb}?`,
    'q5a': `Les changements sont inclus pendant la construction, puis 14${nb}jours de corrections gratuites après la livraison.`,
    'q6': `À qui appartient ce qui est livré${nb}?`,
    'q6a': 'À vous. Les fichiers sources sont inclus.',
    'q7': `Vous m’aidez aussi après la livraison${nb}?`,
    'q7a': `Oui. Vous avez 14${nb}jours de corrections gratuites, puis je reste disponible pour faire évoluer votre projet.`,
    'c.title': 'Parlons de votre projet',
    'c.p': `Décrivez votre idée en deux minutes. Je vous réponds par email, en général sous 24${nb}h, avec un plan clair et un prix fixe. Sans engagement.`,
    'c.fine': `Sans engagement${nb}: vous décidez après avoir lu ma proposition.`,
    'f.need': `Que voulez-vous construire${nb}?`,
    'f.n1': 'Boutique Shopify',
    'f.n2': 'Automatisation',
    'f.n3': 'Tableau de bord Excel / Sheets',
    'f.n4': 'Appli Android',
    'f.n5': 'Site web',
    'f.n6': 'Autre chose',
    'f.name': 'Votre nom',
    'f.email': 'Votre email',
    'f.shop': 'Votre boutique ou site actuel',
    'f.opt': '(facultatif)',
    'f.shop.ph': 'maboutique.fr',
    'f.goal': 'Votre objectif',
    'f.goal.ph': `Exemple${nb}: je vends des bougies sur Etsy et je veux ma propre boutique Shopify, avec les factures envoyées toutes seules.`,
    'f.budget': 'Votre budget',
    'f.b1': `Moins de 300${nb}€`,
    'f.b2': `300 à 1${nb}000${nb}€`,
    'f.b3': `1${nb}000 à 3${nb}000${nb}€`,
    'f.b4': `Plus de 3${nb}000${nb}€`,
    'f.b5': 'Je ne sais pas encore',
    'f.when': `Pour quand${nb}?`,
    'f.d1': 'Dès que possible',
    'f.d2': 'Dans le mois',
    'f.d3': 'Dans les 3 mois',
    'f.d4': 'Pas pressé',
    'f.consent': `J’accepte que Masquo utilise ces informations uniquement pour répondre à ma demande. Elles sont gardées 12${nb}mois au maximum, avec l’adresse IP, le pays et le navigateur d’envoi (pour la sécurité), puis effacées. La vérification anti-robot est faite par Cloudflare.`,
    'f.send': 'Envoyer ma demande',
    'f.ok.t': 'Merci',
    'f.ok.p': `Votre demande est bien arrivée. Je vous réponds par email, en général sous 24${nb}h. Pensez à regarder dans vos courriers indésirables.`,
    'ft.p': 'Boutiques Shopify, automatisations, tableaux de bord Excel et applis Android.',
    'ft.also': 'Aussi sur',
    'f.priv': 'Adresse IP, lieu approximatif (pays, région, ville), opérateur, page visitée, provenance, navigateur et langue enregistrés 30 jours, pour la sécurité et les statistiques.',
    'lb.close': 'Fermer',
    'lb.hint': '<span class="hint-m">Cliquez sur l’image pour zoomer</span><span class="hint-t">Touchez l’image pour zoomer</span> · faites défiler pour tout voir',
  };
  const META = {
    en: {
      title: 'Masquo · Websites, online stores, automations, Excel & Android apps',
      desc: 'Your online business, built and automated, with support throughout the project: websites and online stores, automations with n8n, Make, Zapier and Python, Excel and Google Sheets dashboards, and Android apps.',
    },
    fr: {
      title: 'Masquo · Sites, boutiques en ligne, automatisations, Excel et applis Android',
      desc: `Votre commerce en ligne, créé et automatisé, avec un accompagnement sur tout le projet${nb}: sites et boutiques en ligne, automatisations avec n8n, Make, Zapier et Python, tableaux de bord Excel et Google Sheets, et applis Android.`,
    },
  };

  function pickLang() {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'fr' || q === 'en') return q;
    try {
      const s = localStorage.getItem('lang');
      if (s === 'fr' || s === 'en') return s;
    } catch (e) { /* stockage bloqué : on continue */ }
    return (navigator.language || '').toLowerCase().startsWith('fr') ? 'fr' : 'en';
  }

  function applyLang(lang) {
    document.querySelectorAll('[data-i]').forEach((el) => {
      if (el.dataset.en === undefined) el.dataset.en = el.innerHTML;
      const fr = FR[el.dataset.i];
      el.innerHTML = lang === 'fr' && fr ? fr : el.dataset.en;
    });
    document.querySelectorAll('[data-i-ph]').forEach((el) => {
      if (el.dataset.enPh === undefined) el.dataset.enPh = el.getAttribute('placeholder') || '';
      const fr = FR[el.dataset.iPh];
      el.setAttribute('placeholder', lang === 'fr' && fr ? fr : el.dataset.enPh);
    });
    document.querySelectorAll('[data-i-aria]').forEach((el) => {
      if (el.dataset.enAria === undefined) el.dataset.enAria = el.getAttribute('aria-label') || '';
      const fr = FR[el.dataset.iAria];
      el.setAttribute('aria-label', lang === 'fr' && fr ? fr : el.dataset.enAria);
    });
    // images et liens en français quand on choisit FR (la version anglaise est dans le HTML)
    document.querySelectorAll('[data-src-fr]').forEach((el) => {
      if (el.dataset.srcEn === undefined) el.dataset.srcEn = el.getAttribute('src');
      el.setAttribute('src', lang === 'fr' ? el.dataset.srcFr : el.dataset.srcEn);
    });
    document.querySelectorAll('[data-href-fr]').forEach((el) => {
      if (el.dataset.hrefEn === undefined) el.dataset.hrefEn = el.getAttribute('href');
      el.setAttribute('href', lang === 'fr' ? el.dataset.hrefFr : el.dataset.hrefEn);
    });
    root.lang = lang;
    document.title = META[lang].title;
    const d = document.querySelector('meta[name="description"]');
    if (d) d.content = META[lang].desc;
    document.querySelectorAll('.lang button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    document.dispatchEvent(new CustomEvent('masquo:lang', { detail: lang }));
  }

  applyLang(pickLang());
  document.querySelectorAll('.lang button').forEach((b) => b.addEventListener('click', () => {
    applyLang(b.dataset.lang);
    try { localStorage.setItem('lang', b.dataset.lang); } catch (e) { /* rien */ }
  }));

  /* ------------------------------------------------------------------ menu plein au défilement */
  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('is-solid', window.scrollY > 30);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ------------------------------------------------------------------ entrée du haut de page */
  const hero = document.querySelector('.hero');
  const start = () => {
    if (!hero || hero.classList.contains('is-in')) return;
    hero.classList.add('is-in');
    nav.classList.add('is-in');
  };
  requestAnimationFrame(() => requestAnimationFrame(start));

  /* ------------------------------------------------------------------ apparition au défilement */
  document.querySelectorAll('.svc, .how__list').forEach((list) => {
    list.querySelectorAll('[data-reveal]').forEach((el, k) => el.style.setProperty('--d', `${k * 90}ms`));
  });
  const reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* ------------------------------------------------------------------ bandeau d'outils : boucle sans saut */
  const tools = document.querySelector('.tools__track');
  if (tools) [...tools.children].forEach((li) => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); tools.appendChild(c); });

  /* ------------------------------------------------------------------ « Je veux la même chose » / « En parler » */
  document.querySelectorAll('[data-need]').forEach((a) => a.addEventListener('click', () => {
    document.querySelectorAll('#pform input[name="need"]').forEach((i) => { i.checked = i.value === a.dataset.need; });
  }));

  // Sur téléphone et tablette, saut DIRECT (pas de défilement doux) vers le formulaire et vers les projets des cases
  // de la machine : glisser sur des milliers de pixels laissait l'écran noir un instant (le navigateur n'a pas le
  // temps de dessiner tout ce qui défile). La cible apparaît ensuite en fondu.
  const stacked = window.matchMedia('(max-width: 900px)');
  const jump = (target, hash) => {
    const html = document.documentElement;
    html.style.scrollBehavior = 'auto';
    target.scrollIntoView({ block: 'start' });
    requestAnimationFrame(() => { html.style.scrollBehavior = ''; });
    if (history.replaceState) history.replaceState(null, '', hash);
  };
  document.querySelectorAll('a[href="#contact"]').forEach((a) => a.addEventListener('click', (e) => {
    const pform = document.getElementById('pform');
    if (!pform || !stacked.matches) return;
    e.preventDefault();
    jump(pform, '#contact');
    if (!reduced) { pform.classList.remove('is-arrive'); void pform.offsetWidth; pform.classList.add('is-arrive'); }
  }));
  document.querySelectorAll('.machine__c').forEach((a) => a.addEventListener('click', (e) => {
    const target = document.getElementById(a.getAttribute('href').slice(1));
    if (!target || !stacked.matches) return;
    e.preventDefault();
    jump(target, a.getAttribute('href'));
  }));

  /* ------------------------------------------------------------------ motion design */
  // (uniquement transform et opacity ; tout s'arrête si le visiteur a demandé moins d'animations)

  // titre du haut : chaque ligne monte derrière un masque
  const wrapLines = () => document.querySelectorAll('.hero h1 > span').forEach((line) => {
    if (line.querySelector('.ln')) return;
    const ln = document.createElement('span');
    ln.className = 'ln';
    while (line.firstChild) ln.appendChild(line.firstChild);
    line.appendChild(ln);
  });
  // titres de section : découpés en mots qui montent un par un
  function splitWords(el) {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((ch) => {
        if (ch.nodeType === 3) {
          const frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span');
            w.className = 'w';
            const inner = document.createElement('span');
            inner.textContent = part;
            inner.style.setProperty('--i', i);
            i += 1;
            w.appendChild(inner);
            frag.appendChild(w);
          });
          ch.replaceWith(frag);
        } else if (ch.nodeType === 1 && !ch.classList.contains('w')) {
          walk(ch);
        }
      });
    };
    walk(el);
  }
  const splitTitles = () => document.querySelectorAll('.rh h2, .sec-head h2, .how__head h2, .about h2, .contact__intro h2').forEach(splitWords);
  wrapLines();
  splitTitles();
  document.addEventListener('masquo:lang', () => { wrapLines(); splitTitles(); });

  // groupes qui s'animent en entrant dans l'écran
  const groups = document.querySelectorAll('.rh, .sec-head, .how__head, .about, .contact__intro');
  if ('IntersectionObserver' in window && !reduced) {
    const gio = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); gio.unobserve(en.target); } });
    }, { threshold: 0.2, rootMargin: '0px 0px -60px 0px' });
    groups.forEach((g) => gio.observe(g));
  } else {
    groups.forEach((g) => g.classList.add('is-in'));
  }

  if (!reduced) {
    // en descendant, le texte du haut remonte un peu et s'efface (variable --p lue par le CSS)
    if (hero) {
      let raf = 0;
      const depth = () => {
        raf = 0;
        const p = Math.min(1, Math.max(0, window.scrollY / Math.max(1, hero.offsetHeight)));
        hero.style.setProperty('--p', p.toFixed(3));
      };
      window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(depth); }, { passive: true });
      depth();
    }

    // boutons principaux aimantés (souris seulement)
    if (window.matchMedia('(pointer: fine)').matches) {
      document.querySelectorAll('.nav .btn, .hero .btn, .pf-send').forEach((b) => {
        b.classList.add('magnetic');
        b.addEventListener('pointermove', (e) => {
          const r = b.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
          const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
          b.style.transform = `translate(${(dx * 10).toFixed(1)}px, ${(dy * 8).toFixed(1)}px)`;
        });
        b.addEventListener('pointerleave', () => { b.style.transform = ''; });
      });
    }
  }

  /* ------------------------------------------------------------------ visionneuse : images en grand et vidéos */
  const box = document.querySelector('.lightbox');
  if (box && typeof box.showModal === 'function') {
    const img = box.querySelector('.lightbox__img');
    const vid = box.querySelector('.lightbox__video');
    const hint = box.querySelector('.lightbox__hint');
    const scroller = box.querySelector('.lightbox__scroll');
    const fr = () => root.lang === 'fr';
    const phone = window.matchMedia('(max-width: 640px)');
    const fit = () => {
      const r = img.naturalWidth / Math.max(1, img.naturalHeight);
      img.classList.toggle('is-wide', r > scroller.clientWidth / Math.max(1, scroller.clientHeight));
    };
    img.addEventListener('load', () => { fit(); box.classList.remove('is-loading'); });
    img.addEventListener('error', () => box.classList.remove('is-loading'));
    document.querySelectorAll('[data-lightbox]').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      box.classList.remove('is-zoom', 'is-video', 'is-tall');
      img.hidden = false; hint.hidden = false; vid.hidden = true;
      box.classList.add('is-loading');
      img.src = a.getAttribute('href');
      box.showModal();
      scroller.scrollTo(0, 0);
    }));
    img.addEventListener('click', (e) => {
      const r = img.getBoundingClientRect();
      const fx = (e.clientX - r.left) / r.width;
      const fy = (e.clientY - r.top) / r.height;
      box.classList.toggle('is-zoom');
      requestAnimationFrame(() => {
        scroller.scrollLeft = fx * scroller.scrollWidth - scroller.clientWidth / 2;
        scroller.scrollTop = fy * scroller.scrollHeight - scroller.clientHeight / 2;
      });
    });
    document.querySelectorAll('[data-video]').forEach((a) => a.addEventListener('click', (e) => {
      e.preventDefault();
      const d = a.dataset;
      const tall = phone.matches && d.videoTall;
      box.classList.remove('is-zoom', 'is-loading');
      box.classList.add('is-video');
      box.classList.toggle('is-tall', !!tall);
      img.hidden = true; hint.hidden = true; vid.hidden = false;
      vid.src = tall ? ((fr() && d.videoTallFr) || d.videoTall) : ((fr() && d.videoFr) || a.getAttribute('href'));
      box.showModal();
      vid.play().catch(() => { /* le navigateur attend un clic sur le lecteur */ });
    }));
    box.querySelector('.lightbox__close').addEventListener('click', () => box.close());
    box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
    box.addEventListener('close', () => {
      img.src = 'data:,'; box.classList.remove('is-zoom', 'is-video', 'is-tall', 'is-loading');
      vid.pause(); vid.removeAttribute('src'); vid.load();
      img.hidden = false; hint.hidden = false; vid.hidden = true;
    });
  }

  /* ------------------------------------------------------------------ formulaire « Parlons de votre projet » */
  const form = document.getElementById('pform');
  if (form && window.fetch) {
    const MSG = {
      en: {
        name: 'Please enter your name.',
        email: 'Please enter a valid email address, so I can reply to you.',
        goal: 'Please describe your goal in a few words.',
        consent: 'Please tick the agreement box to send your request.',
        net: 'Sending didn’t work. Check your connection and try again, or write to me on',
        limit: 'You have already sent several requests today: I have received them and will reply soon. Anything to add? Write to me on',
        busy: 'The form is not available right now. You can write to me on',
        sending: 'Sending…',
        human: 'Please complete the “I’m human” check just above, then send again.',
      },
      fr: {
        name: 'Indiquez votre nom.',
        email: 'Indiquez une adresse email valide, pour que je puisse vous répondre.',
        goal: 'Décrivez votre objectif en quelques mots.',
        consent: 'Cochez la case d’accord pour envoyer votre demande.',
        net: 'L’envoi n’a pas marché. Vérifiez votre connexion et réessayez, ou écrivez-moi sur',
        limit: 'Vous avez déjà envoyé plusieurs demandes aujourd’hui : je les ai bien reçues et je vous réponds vite. Un ajout ? Écrivez-moi sur',
        busy: 'Le formulaire n’est pas disponible pour le moment. Vous pouvez m’écrire sur',
        sending: 'Envoi…',
        human: 'Validez la vérification « je suis humain » juste au-dessus, puis renvoyez.',
      },
    };
    const EMAIL = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;
    const L = () => (root.lang === 'fr' ? 'fr' : 'en');
    const field = (n) => form.elements[n];
    const err = form.querySelector('.pf-err');
    const send = form.querySelector('.pf-send');
    const sendLabel = send.querySelector('[data-i]');
    const body = form.querySelector('.pform__body');
    const done = form.querySelector('.pform__done');
    const who = form.querySelector('.pform__who');
    const goal = field('goal');
    const count = form.querySelector('.pf__count');
    let errKey = '';
    let t0 = 0;
    let busy = false;
    let sentName = '';

    // si le formulaire ne peut pas recevoir la demande, le visiteur garde un autre moyen de me joindre : Fiverr
    const FALLBACK = ['net', 'limit', 'busy'];
    const showErr = (k) => {
      errKey = k; err.hidden = !k; err.textContent = k ? MSG[L()][k] : '';
      if (k && FALLBACK.includes(k)) {
        const a = document.createElement('a');
        a.href = 'https://www.fiverr.com/devappmob'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Fiverr';
        err.append(' ', a, '.');
      }
    };
    const mark = (input, bad) => { if (bad) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); };
    const setWho = () => { who.textContent = sentName ? (L() === 'fr' ? `, ${sentName}${nb}!` : `, ${sentName}!`) : (L() === 'fr' ? `${nb}!` : '!'); };
    const updCount = () => { count.textContent = `${goal.value.length} / 2000`; };

    form.addEventListener('focusin', () => { if (!t0) t0 = Date.now(); });
    form.addEventListener('input', (e) => {
      if (!t0) t0 = Date.now();
      if (e.target.getAttribute('aria-invalid')) mark(e.target, false);
      if (e.target === goal) updCount();
    });
    form.addEventListener('change', (e) => { if (e.target.name === 'consent' && e.target.checked) { mark(e.target, false); if (errKey === 'consent') showErr(''); } });
    updCount();

    // vérification « je suis humain » de Cloudflare : son script n'est chargé que quand le formulaire approche
    const human = form.querySelector('.pf-human');
    // sur le PC (localhost), la clé d'essai publique de Cloudflare ; en ligne, la vraie clé publique du formulaire
    const SITEKEY = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? '1x00000000000000000000AA' : (form.dataset.sitekey || '');
    let tsId = null;
    let tsLoading = false;
    const renderTs = () => {
      if (!SITEKEY || !window.turnstile || !human) return;
      if (tsId !== null) { try { window.turnstile.remove(tsId); } catch (x) { /* rien */ } tsId = null; }
      // le format « flexible » fait au moins 300 px : sur un petit téléphone (320 px), il élargissait tout le formulaire
      // et coupait son bord droit → format compact (150 px) quand la place manque
      const narrow = human.getBoundingClientRect().width < 300;
      tsId = window.turnstile.render(human, {
        sitekey: SITEKEY, theme: 'dark', language: L(), size: narrow ? 'compact' : 'flexible', action: 'brief',
        callback: () => { if (errKey === 'human') showErr(''); },
      });
    };
    const loadTs = () => {
      if (!SITEKEY || tsLoading) return;
      tsLoading = true;
      const sc = document.createElement('script');
      sc.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      sc.async = true;
      sc.addEventListener('load', renderTs);
      sc.addEventListener('error', () => { tsLoading = false; });
      document.head.appendChild(sc);
    };
    if (SITEKEY && human) {
      human.classList.add('is-on');
      form.addEventListener('focusin', loadTs);
      if ('IntersectionObserver' in window) {
        const tio = new IntersectionObserver((en) => { if (en.some((x) => x.isIntersecting)) { tio.disconnect(); loadTs(); } }, { rootMargin: '600px 0px' });
        tio.observe(form);
      } else {
        loadTs();
      }
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (busy) return;
      const name = field('name').value.trim();
      const email = field('email').value.trim();
      const text = goal.value.trim();
      const checks = [
        ['name', field('name'), name.length >= 2],
        ['email', field('email'), EMAIL.test(email) && email.length <= 120],
        ['goal', goal, text.length >= 10],
        ['consent', field('consent'), field('consent').checked],
      ];
      checks.forEach(([, input, good]) => mark(input, !good));
      const bad = checks.find((c) => !c[2]);
      if (bad) { showErr(bad[0]); bad[1].focus(); return; }
      let ts = '';
      if (SITEKEY) {
        ts = (window.turnstile && tsId !== null && window.turnstile.getResponse(tsId)) || '';
        if (!ts) { loadTs(); showErr('human'); return; }
      }
      showErr('');
      busy = true;
      send.disabled = true;
      sendLabel.textContent = MSG[L()].sending;
      const payload = {
        lang: L(), name, email, shop: field('shop').value.trim(), goal: text,
        need: [...form.querySelectorAll('input[name="need"]:checked')].map((x) => x.value),
        budget: (form.querySelector('input[name="budget"]:checked') || {}).value || '',
        deadline: (form.querySelector('input[name="deadline"]:checked') || {}).value || '',
        consent: true, hp: field('mq_hp').value, t: t0 ? Date.now() - t0 : 0, page: location.pathname, ts,
      };
      let res = 'net';
      try {
        const r = await fetch(form.dataset.endpoint, {
          method: 'POST', mode: 'cors', credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer',
          headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify(payload),
        });
        let d = {};
        try { d = await r.json(); } catch (x) { /* réponse vide */ }
        if (r.ok && d.ok) res = 'ok';
        else if (d.error === 'limit') res = 'limit';
        else if (d.error === 'consent') res = 'consent';
        else if (d.error === 'captcha') res = 'human';
        else if (d.error === 'invalid') res = 'email';
        else res = 'busy';   // service plein ou en panne : on propose Fiverr
      } catch (x) { res = 'net'; }
      busy = false;
      send.disabled = false;
      if (SITEKEY && window.turnstile && tsId !== null) { try { window.turnstile.reset(tsId); } catch (x) { /* rien */ } }
      sendLabel.innerHTML = L() === 'fr' ? FR['f.send'] : sendLabel.dataset.en;
      if (res !== 'ok') { showErr(res); if (res === 'email') { mark(field('email'), true); field('email').focus(); } return; }
      sentName = name.split(/\s+/)[0].slice(0, 40);
      setWho();
      body.hidden = true;
      done.hidden = false;
      done.focus({ preventScroll: true });
      form.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    });
    document.addEventListener('masquo:lang', () => { if (errKey) showErr(errKey); setWho(); if (tsId !== null) renderTs(); });
  }
})();
