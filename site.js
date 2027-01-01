/* Keismey Studio — le site : un écran par jeu, fondus, labo (votes, favoris, progression), compte, alertes, message.
   Contenu : games.js (labo), sortis.js (jeux sortis, réseaux, pages légales). Commun aux jeux : ks-studio.js. */
(() => {
  const STORE = 'keismey-hub';
  const OWNER = 'Keismey';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const val = v => typeof v === 'function' ? v() : v;
  const thumb = src => (window.VIGNETTES && window.VIGNETTES[src]) || src;
  const V = n => 'visuels/' + n + '.webp';
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), pc = matchMedia('(min-width:900px)');

  const load = () => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; } };
  const save = d => { try { localStorage.setItem(STORE, JSON.stringify(d)); } catch (e) {} };
  let hub = load();
  hub.launched = hub.launched || {}; hub.favs = hub.favs || {};
  const change = f => { hub = load(); hub.launched = hub.launched || {}; hub.favs = hub.favs || {}; f(hub); save(hub); };

  /* ---------- textes ---------- */
  let bellReady = false, accReady = false;
  const STR = {
    fr: {
      install: "Installer l'appli du studio",
      ios: "Sur iPhone : touche Partager puis « Sur l'écran d'accueil » pour installer le site.",
      nav: 'Navigation principale', nJeux: 'Jeux', nLabo: 'Labo', nStudio: 'Studio', nInfos: 'Infos',
      vJeux: 'Jeux sortis', vLabo: 'Le labo', vStudio: 'Le studio', vInfos: 'Infos légales', rail: 'Jeux, à faire défiler de côté',
      h1Jeux: 'Les jeux de Keismey Studio', h1Labo: 'Le labo : les jeux en test', h1Infos: 'Infos légales',
      out: 'Sortis', soon: 'Bientôt', prev: 'Jeu précédent', next: 'Jeu suivant', more: 'Découvrir', details: n => 'En savoir plus sur ' + n, tryLab: 'Essayer au labo', soonPlay: 'Bientôt disponible sur Google Play',
      tabs: ['Histoire', 'Vidéo', 'Captures', 'En bref'], trailer: n => 'Voir la bande-annonce de ' + n, onYT: 'Ouvrir dans YouTube', shot: (i, n, g) => 'Capture ' + i + ' sur ' + n + ' de ' + g,
      stdTitle: n => n + ' jeux, une seule personne aux manettes', numbers: ['Dix', 'Onze', 'Douze', 'Treize', 'Quatorze', 'Quinze', 'Seize', 'Dix-sept', 'Dix-huit', 'Dix-neuf', 'Vingt'],
      stdText: "J'imagine et je teste chaque jeu moi-même, et je les réalise avec l'aide de l'IA.", stdMore: ' Tous commencent au labo. Ceux que tu préfères partent sur Google Play.',
      favOn: 'Ajouté à tes favoris, en tête du labo à ta prochaine visite.', favOff: 'Retiré de tes favoris.', favShort: 'Favori', voted: 'Vote compté, merci\u00a0!', voteMoved: 'Vote changé. Toujours une seule voix par jeu.', voteOff: 'Vote retiré.', otherLang: 'Jouer en anglais',
      chipInstall: "Installe l'appli du studio", chipClose: 'Masquer',
      home: 'Keismey Studio, accueil', lang: 'Langue',
      privacy: "Mesure d'audience anonyme (Cloudflare), sans cookie.",
      supBtn: 'Soutenir sur Ko-fi',
      favAdd: n => 'Ajouter ' + n + ' aux favoris', favRemove: n => 'Retirer ' + n + ' des favoris',
      bellOff: 'Me prévenir', bellOn: 'Alertes activées',
      bellTitleOff: 'Recevoir une notification pour les nouveaux jeux et les grosses mises à jour',
      bellTitleOn: 'Alertes activées : touche pour les couper',
      notifOnBg: "C'est noté : tu seras prévenu des nouveaux jeux et des grosses mises à jour.",
      notifOnOpen: "C'est noté. Installe le site pour être prévenu même quand il est fermé ; sinon, les alertes arrivent à l'ouverture du site.",
      notifOff: 'Alertes coupées.',
      notifBlocked: 'Les notifications sont bloquées pour ce site. Autorise-les dans les réglages du navigateur, puis réessaie.',
      voteQ: 'Mérite le Play Store\u00a0?', voteUp: 'Oui, il mérite le Play Store', voteDown: 'Pas encore', voteAvis: 'Donner mon avis',
      voteErr: "Le vote n'est pas passé. Vérifie ta connexion et réessaie.",
      ctBtn: 'Écrire au studio',
      fmTitle: 'Écrire au studio', fmClose: 'Fermer', fmType: 'Type de message', fmSubject: 'Titre', fmBody: 'Message',
      tFeedback: "Retour d'expérience", tBug: 'Bug', tRequest: "Demande d'ajout", tIdea: 'Idée de jeu', tOther: 'Autre',
      fmNote: 'Pour un bug, précise le jeu et ce que tu faisais. Le type de navigateur est joint automatiquement.',
      fmSend: 'Envoyer', fmSending: 'Envoi…', fmThanks: 'Message envoyé, merci ! Je le lis dès que possible.', fmOk: 'Fermer',
      fmMissing: 'Il manque le titre ou le message.',
      fmError: "L'envoi n'a pas marché. Vérifie ta connexion et réessaie dans un moment.",
      play: 'Jouer', resume: 'Reprendre', inProgress: 'Partie en cours', noSave: 'Pas encore de partie',
      fresh: 'Nouvelle version', protoTag: 'Prototype à ses débuts', proto: 'Ce n\'est encore qu\'un prototype à ses débuts\u00a0: il est court, beaucoup de choses vont changer et ta partie peut être perdue.', updated: 'Mis à jour ', frOnly: '', sep: ' : ',
      today: "aujourd'hui", yesterday: 'hier', daysAgo: n => 'il y a ' + n + ' jours', on: d => 'le ' + d, locale: 'fr-FR',
      accTitle: 'Tes parties sur tous tes appareils',
      accBtnOff: 'Tes parties sur tous tes appareils : se connecter', accBtnOn: 'Compte connecté : tes parties sont synchronisées',
      accBtnConf: 'Compte : une partie attend ton choix',
      accText: "Connecte-toi pour retrouver tes parties sur ton téléphone, ton ordinateur, ou après avoir vidé ton navigateur. Le compte sert uniquement à ça : on ne garde ni ton nom, ni ton e-mail.",
      accWarn: "Les parties de cet appareil seront ajoutées à ton compte. Si tu joues déjà sur un autre appareil, tu choisiras, jeu par jeu, quelle partie garder.",
      accAuto: 'Tes parties se synchronisent toutes seules quand tu joues.',
      accOn: 'Compte connecté', accSynced: w => 'Compte connecté · synchronisé ' + w, accNow: "à l'instant", accMin: n => 'il y a ' + n + ' min',
      accAt: d => 'le ' + d, accSyncing: 'Synchronisation…',
      accConf: n => n > 1 ? n + ' jeux ont une partie différente ici et sur ton compte.' : 'Un jeu a une partie différente ici et sur ton compte.',
      accChoose: 'Choisir', accSync: 'Synchroniser maintenant', accLogout: 'Se déconnecter',
      accDelete: 'Supprimer mon compte et mes sauvegardes en ligne', accPrivacy: 'Confidentialité',
      accFirst: 'Tes parties sont maintenant sauvegardées sur ton compte.',
      accGot: 'Parties récupérées depuis ton compte.', accDone: 'Tout est à jour.',
      accLoginErr: "La connexion n'a pas marché. Vérifie ta connexion à Internet et réessaie.",
      accSyncErr: "Synchronisation impossible pour l'instant. Tes parties restent sur cet appareil, on réessaiera.",
      accBye: 'Déconnecté. Tes parties restent sur cet appareil.',
      accDelTitle: 'Supprimer ton compte ?',
      accDelText: "Tes sauvegardes en ligne seront effacées définitivement. Les parties de cet appareil restent, mais tes appareils ne seront plus synchronisés.",
      accDelYes: 'Supprimer', accDeleted: 'Compte supprimé. Tes parties restent sur cet appareil.', cancel: 'Annuler',
      syTitle: 'Quelle partie garder ?',
      syText: "Ces jeux ont une partie différente sur cet appareil et sur ton compte. Pour chacun, choisis celle à garder : l'autre sera remplacée.",
      syLater: "Tu peux aussi décider plus tard : rien n'est remplacé tant que tu n'as pas choisi.",
      syHere: 'Sur cet appareil', syOnline: 'Sur ton compte', syKeep: 'Garder celle-ci', syMod: d => 'Modifiée ' + d,
      syAllDone: "C'est réglé : tes appareils ont maintenant les mêmes parties."
    },
    en: {
      install: 'Install the studio app',
      ios: 'On iPhone: tap Share, then “Add to Home Screen” to install the site.',
      nav: 'Main navigation', nJeux: 'Games', nLabo: 'Lab', nStudio: 'Studio', nInfos: 'Info',
      vJeux: 'Released games', vLabo: 'The lab', vStudio: 'The studio', vInfos: 'Legal info', rail: 'Games, scroll sideways',
      h1Jeux: 'Games by Keismey Studio', h1Labo: 'The lab: games in testing', h1Infos: 'Legal info',
      out: 'Out now', soon: 'Coming soon', prev: 'Previous game', next: 'Next game', more: 'Discover', details: n => 'More about ' + n, tryLab: 'Try it in the lab', soonPlay: 'Coming soon to Google Play',
      tabs: ['Story', 'Trailer', 'Images', 'In short'], trailer: n => 'Watch the ' + n + ' trailer', onYT: 'Open in YouTube', shot: (i, n, g) => 'Screenshot ' + i + ' of ' + n + ' from ' + g,
      stdTitle: n => n + ' games, one person at the controls', numbers: ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty'],
      stdText: 'I design and test every game myself, and build them with the help of AI.', stdMore: ' They all start in the lab. The ones you like best move on to Google Play.',
      favOn: 'Added to your favorites, first in the lab on your next visit.', favOff: 'Removed from your favorites.', favShort: 'Favorite', voted: 'Vote counted, thank you!', voteMoved: 'Vote changed. Still one vote per game.', voteOff: 'Vote removed.', otherLang: 'Play in French',
      chipInstall: 'Install the studio app', chipClose: 'Hide',
      home: 'Keismey Studio, home', lang: 'Language',
      privacy: 'Anonymous visit statistics (Cloudflare), no cookies.',
      supBtn: 'Support me on Ko-fi',
      favAdd: n => 'Add ' + n + ' to favorites', favRemove: n => 'Remove ' + n + ' from favorites',
      bellOff: 'Notify me', bellOn: 'Alerts on',
      bellTitleOff: 'Get a notification for new games and big updates',
      bellTitleOn: 'Alerts on: tap to turn them off',
      notifOnBg: "Done: you'll be notified about new games and big updates.",
      notifOnOpen: 'Done. Install the site to be notified even when it is closed; otherwise alerts show up when you open the site.',
      notifOff: 'Alerts turned off.',
      notifBlocked: 'Notifications are blocked for this site. Allow them in your browser settings, then try again.',
      voteQ: 'Ready for the Play Store?', voteUp: 'Yes, it deserves the Play Store', voteDown: 'Not yet', voteAvis: 'Give feedback',
      voteErr: "Your vote didn't go through. Check your connection and try again.",
      ctBtn: 'Write to the studio',
      fmTitle: 'Write to the studio', fmClose: 'Close', fmType: 'Message type', fmSubject: 'Title', fmBody: 'Message',
      tFeedback: 'Feedback', tBug: 'Bug', tRequest: 'Feature request', tIdea: 'Game idea', tOther: 'Other',
      fmNote: 'For a bug, tell me which game and what you were doing. Your browser type is attached automatically.',
      fmSend: 'Send', fmSending: 'Sending…', fmThanks: 'Message sent, thank you! I will read it as soon as I can.', fmOk: 'Close',
      fmMissing: 'The title or the message is missing.',
      fmError: "Sending didn't work. Check your connection and try again in a moment.",
      play: 'Play', resume: 'Resume', inProgress: 'Game in progress', noSave: 'No save yet',
      fresh: 'New version', protoTag: 'Early prototype', proto: 'This is only an early prototype: it is short, a lot will change and your save may be lost.', updated: 'Updated ', frOnly: 'In French only for now.', sep: ': ',
      today: 'today', yesterday: 'yesterday', daysAgo: n => n + ' days ago', on: d => 'on ' + d, locale: 'en-GB',
      accTitle: 'Your games on every device',
      accBtnOff: 'Your games on every device: sign in', accBtnOn: 'Signed in: your games are synced',
      accBtnConf: 'Account: a game is waiting for your choice',
      accText: "Sign in to get your games back on your phone, your computer, or after clearing your browser. That's all the account is for: we keep neither your name nor your email.",
      accWarn: "The games on this device will be added to your account. If you already play on another device, you'll choose, game by game, which one to keep.",
      accAuto: 'Your games sync on their own while you play.',
      accOn: 'Signed in', accSynced: w => 'Signed in · synced ' + w, accNow: 'just now', accMin: n => n + ' min ago',
      accAt: d => 'on ' + d, accSyncing: 'Syncing…',
      accConf: n => n > 1 ? n + ' games have a different save here and on your account.' : 'One game has a different save here and on your account.',
      accChoose: 'Choose', accSync: 'Sync now', accLogout: 'Sign out',
      accDelete: 'Delete my account and my online saves', accPrivacy: 'Privacy',
      accFirst: 'Your games are now saved to your account.',
      accGot: 'Games restored from your account.', accDone: 'Everything is up to date.',
      accLoginErr: "Signing in didn't work. Check your Internet connection and try again.",
      accSyncErr: "Can't sync right now. Your games stay on this device; we'll try again.",
      accBye: 'Signed out. Your games stay on this device.',
      accDelTitle: 'Delete your account?',
      accDelText: 'Your online saves will be erased for good. The games on this device stay, but your devices will no longer be synced.',
      accDelYes: 'Delete', accDeleted: 'Account deleted. Your games stay on this device.', cancel: 'Cancel',
      syTitle: 'Which game do you keep?',
      syText: 'These games have a different save on this device and on your account. For each one, pick the one to keep: the other will be replaced.',
      syLater: 'You can also decide later: nothing is replaced until you choose.',
      syHere: 'On this device', syOnline: 'On your account', syKeep: 'Keep this one', syMod: d => 'Changed ' + d,
      syAllDone: 'All set: your devices now have the same games.'
    }
  };
  // Langue : ?lang=fr|en dans l'adresse, sinon le choix déjà fait, sinon celle du navigateur
  // (français si c'est sa première langue, anglais pour les autres). Seul un clic sur la langue est mémorisé.
  const askedLang = (() => { try { const q = new URLSearchParams(location.search).get('lang'); return q === 'fr' || q === 'en' ? q : null; } catch (e) { return null; } })();
  const browserLang = (() => { const l = (navigator.languages && navigator.languages[0]) || navigator.language || 'fr'; return /^fr/i.test(l) ? 'fr' : 'en'; })();
  let lang = askedLang || (hub.lang === 'fr' || hub.lang === 'en' ? hub.lang : browserLang);
  const T = () => STR[lang];
  const loc = v => v && typeof v === 'object' ? v[lang] || v.fr : v;

  const icon = (d, full) => '<svg viewBox="0 0 24 24" aria-hidden="true" ' + (full ? 'fill="currentColor"' : 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"') + '><path d="' + d + '"/></svg>';
  const I = {
    play: icon('M6 3.5v17l14-8.5z', 1), x: icon('M6 6l12 12M18 6L6 18'), left: icon('M15 5l-7 7 7 7'), right: icon('M9 5l7 7-7 7'), dots: icon('M5 12h.01M12 12h.01M19 12h.01').replace('2.2', '3.6'),
    star: icon('M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z'),
    thumb: icon('M7 11v9H4v-9zM7 11l4-8c1.6 0 2.5 1.2 2.2 2.7L12.6 9H19c1.2 0 2 1 1.7 2.2l-1.7 7A2.3 2.3 0 0 1 16.8 20H7'),
    film: icon('M4 5h16a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 20 19H4a1.5 1.5 0 0 1-1.5-1.5v-11A1.5 1.5 0 0 1 4 5zM10 9v6l5-3z'),
    gp: icon('M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z', 1)
  };

  /* ---------- les deux listes d'écrans ---------- */
  const DEF = '#14162a', GAMES = window.GAMES || [];
  const labText = g => { const L = (lang === 'en' && g.en) || {}, p = k => L[k] !== undefined ? L[k] : g[k]; return { nom: p('name'), genre: p('genre') || '', phrase: p('court') || p('tagline') || '', long: p('tagline') || '', path: p('path'), extra: p('extra') || [], frOnly: L.frOnly }; };
  const labIcon = g => thumb(g.icon || g.path.split('?')[0] + 'icons/icon-192.png');
  // un jeu sans « scene » dans games.js prend sa couverture et ses couleurs
  const scene = g => { const s = g.scene || {}; return { fond: s.fond || g.color || DEF, accent: s.accent || g.accent || '#e9b949', fx: s.fx || '', k: s.k || .8, f: s.f || g.focus || '50% 50%', fw: s.fw || s.f || g.focus || '50% 50%', images: [{ url: s.img ? V(s.imgw && pc.matches ? s.imgw : s.img) : val(g.cover) }] }; };
  // ordre du labo, fixé à l'arrivée : favoris, puis derniers lancés, puis ordre de games.js
  const LAB = GAMES.map((g, i) => [g, i]).sort((a, b) =>
    ((hub.favs[b[0].id] ? 1 : 0) - (hub.favs[a[0].id] ? 1 : 0)) || ((hub.launched[b[0].id] || 0) - (hub.launched[a[0].id] || 0)) || a[1] - b[1])
    .map(([g]) => Object.assign({ id: g.id, g }, scene(g)));
  const OUT = (window.SORTIS || []).map(s => {
    if (!s.labo) return Object.assign({}, s, { images: s.images.map(i => ({ url: V(i.src), classe: i.classe })), icone: V(s.icone), affiche: V(s.affiche) });
    const g = GAMES.find(x => x.id === s.labo); if (!g) return null;
    const c = scene(g); return Object.assign({ id: g.id, g, soon: true, affiche: c.images[0].url, icone: labIcon(g) }, c, s);
  }).filter(Boolean);
  const LIST = { jeux: OUT, labo: LAB }, VIEWS = ['jeux', 'labo', 'studio', 'infos'];
  const outText = s => Object.assign({ nom: s.nom }, s[lang] || s.fr, s.g ? (({ nom, genre, phrase }) => ({ nom, genre, phrase }))(labText(s.g)) : {});

  /* ---------- dates de mise à jour (GitHub) ---------- */
  let pushed = (hub.gh && hub.gh.map) || null;
  function ago(iso) {
    const d = new Date(iso), now = new Date(), day = x => new Date(x.getFullYear(), x.getMonth(), x.getDate());
    const n = Math.round((day(now) - day(d)) / 864e5), t = T();
    return n <= 0 ? t.today : n === 1 ? t.yesterday : n < 30 ? t.daysAgo(n) : t.on(d.toLocaleDateString(t.locale, { day: 'numeric', month: 'long', year: 'numeric' }));
  }
  async function pushes() {
    const c = hub.gh;
    if (c && Date.now() - c.at < 20 * 60e3) return c.map;
    try {
      const r = await fetch('https://api.github.com/users/' + OWNER + '/repos?per_page=100', { headers: { Accept: 'application/vnd.github+json' } });
      if (!r.ok) throw 0;
      const map = {};
      for (const x of await r.json()) map[x.name.toLowerCase()] = x.pushed_at;
      change(h => { h.gh = { at: Date.now(), map }; });
      return map;
    } catch (e) { return c ? c.map : null; }
  }
  const pushedAt = g => pushed && pushed[(g.repo || '').toLowerCase()];
  const isFresh = g => { const p = pushedAt(g), last = hub.launched[g.id]; return !!(p && last && new Date(p).getTime() > last); };
  const progress = g => { try { return g.progress ? g.progress(lang) : null; } catch (e) { return null; } };

  /* ---------- vote « mérite le Play Store ? » : une voix par compte connecté, sinon une par appareil ---------- */
  const VOTE_API = 'https://ks-sync.keismeystudio.workers.dev/v1/';
  let votes = null;   // { counts: { jeu: { up, down } }, mine: { jeu: 1 | -1 } } une fois chargé
  const voterId = (() => {
    try {
      let v = localStorage.getItem('ks-voter');
      if (!/^[a-f0-9]{32}$/.test(v || '')) {
        v = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
        localStorage.setItem('ks-voter', v);
      }
      return v;
    } catch (e) { return null; }
  })();
  function votePost(jeu, v) {
    const body = jeu ? { voter: voterId, jeu, v } : { voter: voterId };
    try { const a = JSON.parse(localStorage.getItem('ks-account') || 'null'); if (a && a.t) body.t = a.t; } catch (e) {}
    return fetch(VOTE_API + (jeu ? 'vote' : 'vote/list'), { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(body), credentials: 'omit' })
      .then(r => r.ok ? r.json() : Promise.reject(r.status))
      .then(j => {
        const counts = {}, mine = {};
        (j.counts || []).forEach(c => { counts[c.jeu] = { up: c.up || 0, down: c.down || 0 }; });
        (j.mine || []).forEach(c => { mine[c.jeu] = c.v; });
        votes = { counts, mine };
      });
  }
  const voteLoad = () => voterId ? votePost().then(render).catch(() => {}) : 0;
  function voteHtml(id, nom) {
    if (!voterId || !votes) return '';          // serveur injoignable : pas de vote affiché
    const t = T(), c = votes.counts[id] || { up: 0, down: 0 }, my = votes.mine[id];
    const b = (v, cls, label, n) => '<button type="button" class="' + cls + '" data-vote="' + esc(id) + '" data-v="' + v + '" aria-pressed="' + (my === v) + '" aria-label="' + esc(label + t.sep + n) + '">' + I.thumb + '<span>' + n + '</span></button>';
    return '<div class="votes" role="group" aria-label="' + esc(t.voteQ + t.sep + nom) + '">' + b(1, 'up', t.voteUp, c.up) + b(-1, 'dn', t.voteDown, c.down) + '</div>';
  }

  /* ---------- dessin des écrans ---------- */
  const launch = (g, path, cls, html, label) => '<a class="' + cls + '" data-launch="' + esc(g.id) + '" href="' + esc(path) + '"' + (label ? ' aria-label="' + esc(label) + '"' : '') + '>' + html + '</a>';
  const favBtn = (id, nom) => { const on = !!hub.favs[id]; return '<button type="button" class="btn o sq" data-fav="' + esc(id) + '" aria-pressed="' + on + '" aria-label="' + esc((on ? T().favRemove : T().favAdd)(nom)) + '">' + I.star + '</button>'; };
  function text(v, s) {
    const t = T();
    if (v === 'jeux') {
      const x = outText(s);
      return '<h2>' + esc(x.nom) + '</h2><p class="g">' + esc(x.genre) + '</p><p class="d">' + esc(x.phrase) + '</p><p class="m">' + esc(x.prix) + '</p><div class="row">' +
        (s.g ? '<button type="button" class="btn" data-lab="' + esc(s.id) + '">' + I.play + t.tryLab + '</button>'
          : s.soon ? '<span class="btn wait">' + I.gp + '<span>' + t.soonPlay + '</span></span>'
          : '<a class="btn" href="' + esc(s.play) + '" target="_blank" rel="noopener" aria-label="' + esc(x.nom + t.sep + t.stGet) + '">' + I.gp + 'Google Play</a>') +
        '<button type="button" class="btn o" data-more="' + esc(s.id) + '" aria-label="' + esc(t.details(x.nom)) + '">' + t.more + '</button>' +
        (s.video ? '<button type="button" class="btn o sq" data-film="' + esc(s.id) + '" aria-label="' + esc(t.trailer(x.nom)) + '">' + I.film + '</button>' : '') + '</div>';
    }
    const g = s.g, x = labText(g), st = progress(g), fresh = isFresh(g), cta = st ? t.resume : t.play;
    return '<h2>' + esc(x.nom) + '</h2><p class="g">' + esc(x.genre) + '</p>' +
      (g.proto ? '<p class="p proto"><span class="new">' + t.protoTag + '</span></p>' : '') +
      (st || fresh ? '<p class="p">' + esc(st ? st.join(' · ') || t.inProgress : '') + (fresh ? '<span class="new">' + t.fresh + '</span>' : '') + '</p>' : '') +
      '<p class="d">' + esc(x.phrase) + '</p><div class="row">' + launch(g, x.path, st ? 'btn long' : 'btn', I.play + cta, cta + t.sep + x.nom) + voteHtml(g.id, x.nom) + favBtn(g.id, x.nom) +
      '<button type="button" class="btn o sq" data-plus="' + esc(g.id) + '" aria-label="' + esc(t.details(x.nom)) + '">' + I.dots + '</button></div>';
  }
  function build(v) {
    const list = LIST[v];
    $('#' + v + ' .rail').innerHTML = '<div class="track" style="--n:' + list.length + '">' + list.map(s =>
      '<article class="slide" style="--b:' + s.fond + ';--a:' + s.accent + ';--f:' + s.f + ';--fw:' + (s.fw || s.f) + ';--k:' + (s.k || 1) + (s.taille ? ';--ts:' + s.taille : '') + (s.police ? ';--t:' + esc(s.police) : '') + '"><div class="art">' +
      s.images.map(i => '<img data-src="' + esc(i.url) + '" alt=""' + (i.classe ? ' class="' + i.classe + '"' : '') + '>').join('') + '</div><div class="txt"></div></article>').join('') +
      '<div class="stops" aria-hidden="true">' + '<i></i>'.repeat(list.length) + '</div></div>';
    const b = (s, i) => '<li><button type="button" data-i="' + i + '"><img src="' + esc(v === 'jeux' ? s.affiche : labIcon(s.g)) + '" alt=""></button></li>';
    $('#' + v + ' .dock').innerHTML = v === 'labo' ? '<ul style="--c2:' + Math.max(5, Math.ceil(list.length / 2)) + ';--c1:' + Math.max(10, list.length) + '">' + list.map(b).join('') + '</ul>'
      : [[false, 'out'], [true, 'soon']].map(([soon, k]) => list.some(s => !!s.soon === soon) ? '<div><small data-i18n="' + k + '"></small><ul>' + list.map((s, i) => !!s.soon === soon ? b(s, i) : '').join('') + '</ul></div>' : '').join('');
    $('#' + v).insertAdjacentHTML('beforeend', '<div class="arr"><button type="button" class="rnd" data-step="-1" data-i18n-aria="prev">' + I.left + '</button><button type="button" class="rnd" data-step="1" data-i18n-aria="next">' + I.right + '</button></div>');
  }
  // (re)écrit seulement les textes qui ont changé : progression, votes, favoris, langue
  const last = new Map();
  function render() {
    hub = load(); hub.launched = hub.launched || {}; hub.favs = hub.favs || {};
    for (const v of ['jeux', 'labo']) {
      const S = $$('#' + v + ' .slide'), B = $$('#' + v + ' .dock button');
      LIST[v].forEach((s, i) => {
        const nom = v === 'jeux' ? outText(s).nom : labText(s.g).nom, h = text(v, s), key = v + i;
        if (last.get(key) !== h) { last.set(key, h); $('.txt', S[i]).innerHTML = h; S[i].setAttribute('aria-label', nom); }
        const b = B.find(x => +x.dataset.i === i), fav = v === 'labo' && !!hub.favs[s.id];
        b.setAttribute('aria-label', nom + (fav ? ' (' + T().favShort + ')' : ''));
        const st = $('.st', b.parentNode);
        if (fav && !st) b.insertAdjacentHTML('beforebegin', '<span class="st" aria-hidden="true">' + I.star + '</span>'); else if (!fav && st) st.remove();
      });
    }
  }

  /* ---------- images : l'écran affiché et ses voisins d'abord, le reste quand la page est calme ---------- */
  const need = (v, i) => { const s = $$('#' + v + ' .slide')[i]; return s ? Promise.all($$('.art img', s).map(im => { if (!im.src) im.src = im.dataset.src; return im.decode ? im.decode().catch(() => {}) : 0; })) : Promise.resolve(); };
  const around = (v, i) => { const n = LIST[v].length; need(v, i); need(v, (i + 1) % n); need(v, (i + n - 1) % n); };
  const idle = f => window.requestIdleCallback ? requestIdleCallback(f, { timeout: 4000 }) : setTimeout(f, 1500);
  const allOf = {};
  const loadAll = v => { if (allOf[v] || (navigator.connection && navigator.connection.saveData)) return; allOf[v] = true; idle(() => LIST[v].forEach((_, i) => need(v, i))); };

  /* ---------- fondu enchaîné ----------
     Une pile de scènes, la plus récente au-dessus. Celle du dessous reste opaque, donc jamais de trou noir.
     Au doigt, le fondu suit le balayage ; au clic, il va droit au jeu choisi. */
  const at = { jeux: 0, labo: 0 }, FADE = 620;
  const ease = t => t * t * (3 - 2 * t), clamp = t => Math.max(0, Math.min(1, t));
  const stack = { jeux: [{ k: 0, o: 1, to: 1 }], labo: [{ k: 0, o: 1, to: 1 }] }, loop = {}, auto = { jeux: true, labo: true };
  let view = '';
  function paint() {
    const s = LIST[view] && LIST[view][at[view]], r = document.body.style;
    r.setProperty('--a', s ? s.accent : '#e9b949'); r.setProperty('--b', s ? s.fond : '#0c1017');
    $('meta[name=theme-color]').setAttribute('content', s ? s.fond : '#0c1017');
    setFx(s ? s.fx : '');
  }
  function mark(v, i) {
    at[v] = i; around(v, i);
    $$('#' + v + ' .slide').forEach((s, k) => { s.classList.toggle('on', k === i && view === v); s.inert = k !== i; });
    $$('#' + v + ' .dock button').forEach(b => b.setAttribute('aria-current', String(+b.dataset.i === i)));
    if (v === view) { paint(); address(); }
  }
  function draw(v) {
    const st = stack[v];
    $$('#' + v + ' .slide').forEach((s, k) => {
      const z = st.findIndex(l => l.k === k), e = s.style;
      if (z < 0) { e.visibility = ''; return; }
      const l = st[z], up = st[z + 1], t = ease(l.o), u = up ? ease(up.o) : 0, dir = up ? up.dir : l.dir || 1;
      e.visibility = 'inherit'; e.zIndex = z; e.opacity = z ? t : 1;
      e.setProperty('--o', clamp(z ? (t - .35) / .65 : 1) * clamp(1 - u * 2.2));
      e.setProperty('--p', up ? -dir * u : z ? dir * (1 - t) : 0); e.setProperty('--q', z ? 1 - t : 0);
    });
  }
  function run(v) {
    let before = performance.now(); cancelAnimationFrame(loop[v]);
    const f = now => {
      const d = Math.min(40, Math.max(0, now - before)) / FADE; before = now;
      let st = stack[v];
      for (const l of st) l.o = l.to ? Math.min(1, l.o + d) : Math.max(0, l.o - d);
      let full = 0; st.forEach((l, i) => { if (l.o === 1) full = i; });
      st = stack[v] = st.slice(full).filter(l => l.o > 0 || l.to);
      draw(v);
      if (st.length > 1) loop[v] = requestAnimationFrame(f);
    };
    loop[v] = requestAnimationFrame(f);
  }
  function goTo(v, i, jump) {
    const n = LIST[v].length, dir = i >= at[v] ? 1 : -1, r = $('#' + v + ' .rail');
    i = (i + n) % n; auto[v] = true; r.scrollTo({ left: i * r.clientWidth, behavior: 'instant' });
    if (jump) { cancelAnimationFrame(loop[v]); stack[v] = [{ k: i, o: 1, to: 1 }]; draw(v); mark(v, i); return; }
    if (i !== at[v]) mark(v, i);
    // image pas encore là : on lui laisse un instant avant de lancer le fondu
    Promise.race([need(v, i), new Promise(ok => setTimeout(ok, 400))]).then(() => {
      if (at[v] !== i || !auto[v]) return;
      const st = stack[v], z = st.findIndex(l => l.k === i);
      if (z >= 0) { st[z].to = 1; st.slice(z + 1).forEach(l => { l.to = 0; }); } else st.push({ k: i, o: 0, to: 1, dir });
      run(v);
    });
  }
  function bindRail(v) {
    const r = $('#' + v + ' .rail'), free = () => { auto[v] = false; };
    r.addEventListener('pointerdown', free); r.addEventListener('touchstart', free, { passive: true });
    r.addEventListener('scroll', () => {
      if (auto[v]) return;
      const n = LIST[v].length, x = Math.max(0, Math.min(n - 1, r.scrollLeft / (r.clientWidth || 1))), a = Math.min(n - 1, Math.floor(x + .002)), t = x - a;
      cancelAnimationFrame(loop[v]); stack[v] = [{ k: a, o: 1, to: 1 }];
      if (t > .002 && a + 1 < n) stack[v].push({ k: a + 1, o: t, to: 1, dir: 1 });
      draw(v);
      const i = Math.round(x); if (i !== at[v]) mark(v, i);
    }, { passive: true });
    let wl = 0;
    $('#' + v).addEventListener('wheel', e => {
      if (e.ctrlKey) return;
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) { free(); return; }
      e.preventDefault();
      const now = Date.now(); if (now - wl < 620 || Math.abs(e.deltaY) < 8) return;
      wl = now; goTo(v, at[v] + (e.deltaY > 0 ? 1 : -1));
    }, { passive: false });
    let w = 0;
    new ResizeObserver(() => { if (r.clientWidth !== w) { w = r.clientWidth; goTo(v, at[v], 1); } }).observe(r);
  }

  /* ---------- écrans et adresses ----------
     #jeux #labo #studio #infos, #<jeu>, #account, #mentions #conditions #confidentialite.
     Le retour du téléphone ramène à l'écran Jeux avant de quitter le site. */
  let wantJeux = false, addrT;
  const tabbed = () => !!(history.state && history.state.ksTab);
  function hashFor() {
    const s = LIST[view] && LIST[view][at[view]];
    if (!s || (view === 'jeux' && (s.g || !at.jeux)) || (view === 'labo' && !at.labo)) return '#' + view;
    return '#' + s.id;
  }
  function address() {          // l'adresse suit le jeu affiché : retour depuis un jeu et lien à partager
    clearTimeout(addrT);
    addrT = setTimeout(() => { if (!booted || wantJeux) return; const h = hashFor(); if (location.hash !== h && !(h === '#jeux' && !location.hash)) history.replaceState(history.state, '', h); }, 300);
  }
  let booted = false;
  function show(v) {
    if (v === view) { paint(); return; }
    view = v;
    $$('.view').forEach(s => { s.classList.toggle('on', s.id === v); s.inert = s.id !== v; });
    $$('.nav button').forEach(b => b.dataset.go === v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
    for (const o of ['jeux', 'labo']) if (o !== v) $$('#' + o + ' .slide').forEach(s => s.classList.remove('on'));
    if (LIST[v]) { mark(v, at[v]); loadAll(v); } else { paint(); address(); }
    if (v === 'studio') wall();
    paintChip();
  }
  function go(v) {
    if (v === view) return;
    if (v === 'jeux' && tabbed()) { wantJeux = true; show('jeux'); history.back(); return; }
    show(v);
    if (v !== 'jeux' && !tabbed()) history.pushState({ ksTab: 1 }, '', hashFor()); else history.replaceState(history.state, '', hashFor());
  }
  function route() {
    let id = ''; try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) {}
    const lab = LAB.findIndex(s => s.id === id), out = OUT.findIndex(s => s.id === id && !s.g), law = (window.LEGAL || []).findIndex(d => d.id === id);
    if (VIEWS.includes(id)) show(id);
    else if (lab >= 0) { at.labo = lab; show('labo'); goTo('labo', lab, 1); }
    else if (out >= 0) { at.jeux = out; show('jeux'); goTo('jeux', out, 1); }
    else if (law >= 0) { show('infos'); doc(law); }
    else if (id === 'account') { show(view || 'jeux'); openAccount(); }
    else show('jeux');
  }
  addEventListener('popstate', () => { if (wantJeux) { wantJeux = false; history.replaceState(history.state, '', hashFor()); return; } route(); });

  /* ---------- feuilles (fiche, compte, message…) ---------- */
  function shut(d) {
    if (!d || !d.open || d.classList.contains('bye')) return;
    if (calm.matches) { d.close(); return; }
    d.classList.add('bye'); setTimeout(() => { d.classList.remove('bye'); d.style.transform = ''; if (d.open) d.close(); }, 210);
  }
  function opens(d) { try { toastEl.hidePopover(); } catch (e) {} if (!d.open) { d.classList.remove('bye'); d.style.transform = ''; d.showModal(); } swipe(d); }
  function swipe(d) {          // glisser l'en-tête vers le bas ferme la feuille
    const h = $('.hd', d); if (!h || h.ksSwipe || d.id === 'ask-dlg') return; h.ksSwipe = true;
    let y = null, dy = 0;
    h.addEventListener('pointerdown', e => { if (pc.matches || e.target.closest('button')) return; y = e.clientY; dy = 0; h.setPointerCapture(e.pointerId); });
    h.addEventListener('pointermove', e => { if (y === null) return; dy = Math.max(0, e.clientY - y); d.style.transform = 'translateY(' + dy + 'px)'; });
    const end = () => { if (y === null) return; y = null; if (dy > 90) shut(d); else d.style.transform = ''; };
    h.addEventListener('pointerup', end); h.addEventListener('pointercancel', end);
  }
  $$('dialog').forEach(d => {
    if (d.id === 'ask-dlg') return;
    d.addEventListener('cancel', e => { if (e.target !== d) return; e.preventDefault(); shut(d); });
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-x]')) shut(d); });
  });
  const D = $('#dlg');
  function sheet(titre, corps, o = {}) {
    D.className = o.auto ? 'auto' : ''; D.style.setProperty('--s', o.fond || '#1a2130'); D.style.setProperty('--a', o.accent || '#e9b949');
    D.innerHTML = '<div class="hd">' + (o.icone ? '<img src="' + esc(o.icone) + '" alt="">' : '') + '<h2 id="dt">' + esc(titre) + '</h2><button type="button" class="rnd" data-x aria-label="' + esc(T().fmClose) + '">' + I.x.replace('<svg', '<svg width="20" height="20"') + '</button></div>' + (o.seg || '') + '<div class="bd">' + corps + '</div>' + (o.pied || '');
    opens(D);
  }
  D.addEventListener('close', () => { const f = $('iframe', D); if (f) f.remove(); });
  const rows = l => '<dl>' + l.map(p => '<div><dt>' + esc(p[0]) + '</dt><dd>' + esc(p[1]) + '</dd></div>').join('') + '</dl>';
  function more(id, tab = 0) {          // fiche d'un jeu sorti
    const s = OUT.find(x => x.id === id), x = outText(s), t = T(), tabs = [0, ...(s.video ? [1] : []), ...(s.captures ? [2] : []), 3], yt = loc(s.video);
    const P = [
      '<p class="big">' + esc(x.histoire) + '</p><ul class="pts">' + x.points.map(p => '<li><b>' + esc(p[0]) + '</b>' + esc(p[1]) + '</li>').join('') + '</ul>',
      // rien n'est chargé depuis YouTube avant le clic
      yt ? '<div class="film"><button type="button" class="play" aria-label="' + esc(t.trailer(x.nom)) + '"><img src="' + esc((s.images.find(i => i.classe === 'lit') || s.images[0]).url) + '" alt="" style="object-position:' + s.fw + '"><span>' + I.play + '</span></button></div><a class="link" href="https://www.youtube.com/watch?v=' + yt + '" target="_blank" rel="noopener">' + esc(t.onYT) + '</a>' : '',
      s.captures ? '<ul class="gal" tabindex="0" aria-label="' + esc(t.tabs[2]) + '">' + s.captures.map((c, i) => '<li><img class="cap" src="' + V(c) + '" alt="' + esc(t.shot(i + 1, s.captures.length, x.nom)) + '"></li>').join('') + '</ul>' : '',
      rows(x.bref)];
    sheet(x.nom, P[tab], {
      fond: s.fiche, accent: s.accent, icone: s.icone,
      seg: '<div class="seg" role="group">' + tabs.map(i => '<button type="button" data-tab="' + i + '" aria-pressed="' + (i === tab) + '">' + esc(t.tabs[i]) + '</button>').join('') + '</div>',
      pied: '<div class="ft">' + (s.g ? '<button type="button" class="btn" data-x data-lab="' + esc(s.id) + '">' + I.play + t.tryLab + '</button>' : s.soon ? '<span class="btn wait">' + I.gp + '<span>' + t.soonPlay + '</span></span>' : '<a class="btn" href="' + esc(s.play) + '" target="_blank" rel="noopener">' + I.gp + 'Google Play</a>') + '</div>'
    });
    $('.bd', D).addEventListener('click', e => {
      const b = e.target.closest('.film .play'); if (!b) return;
      b.parentNode.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + yt + '?autoplay=1&rel=0&playsinline=1&hl=' + lang + '" title="' + esc(t.trailer(x.nom)) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    });
    $('.seg', D).addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      $$('.seg button', D).forEach(y => y.setAttribute('aria-pressed', String(y === b)));
      const B = $('.bd', D); B.innerHTML = '<div class="soft">' + P[+b.dataset.tab] + '</div>'; B.scrollTop = 0;
    });
  }
  function plus(id) {          // fiche d'un jeu du labo
    const s = LAB.find(x => x.id === id), g = s.g, x = labText(g), t = T(), st = progress(g), p = pushedAt(g), cta = st ? t.resume : t.play;
    const l = [[t.inProgress, st ? st.join(' · ') : t.noSave]]; if (p) l.push([t.updated.trim(), ago(p)]);
    sheet(x.nom, '<p class="big">' + esc(x.long) + '</p>' + (g.proto ? '<p class="note">' + esc(t.proto) + '</p>' : '') + (x.frOnly && t.frOnly ? '<p class="note">' + esc(t.frOnly) + '</p>' : '') + rows(l) +
      '<div class="row">' + x.extra.map(e => launch(g, e.path, 'btn o', esc(t.otherLang), e.label)).join('') + '<button type="button" class="btn o" data-avis="' + esc(x.nom) + '">' + t.voteAvis + '</button></div>',
      { auto: 1, accent: s.accent, icone: labIcon(g), pied: '<div class="ft">' + launch(g, x.path, 'btn', I.play + cta) + '</div>' });
  }

  /* ---------- studio et infos légales ---------- */
  let walled = false;
  function wall() {
    if (walled) return; walled = true;
    const all = [...new Set([...OUT, ...LAB].filter(s => s.images.length < 2 || s.images[1].classe === 'lit').map(s => s.images[s.images.length - 1].url))], n = all.length;
    $('.wall').innerHTML = [0, 1, 2, 3, 4, 5].map(c => { const o = [0, 1, 2, 3, 4, 5].map(i => all[(i * 5 + c * 7) % n]); return '<ul>' + [...o, ...o].map(u => '<li><img src="' + esc(u) + '" alt="" loading="lazy"></li>').join('') + '</ul>'; }).join('');
  }
  const legal = d => {
    const x = d[lang] || d.fr, q = lang === 'en' ? '?lang=en' : '';
    return '<div class="law">' + x.parties.map(([h, ...ps]) => '<section><h3>' + esc(h) + '</h3>' + ps.map(p => '<p>' + esc(p).replace(/\[\[(.+?)\]\]/g, '<mark>$1</mark>') + '</p>').join('') + '</section>').join('') +
      (d.liens ? '<div>' + d.liens.map(l => '<a href="' + l[0] + q + '">' + esc(loc(l[1])) + '</a>').join('') + '</div>' : '') + '</div>';
  };
  let docAt = 0;
  function pane() {
    const d = window.LEGAL[docAt];
    $('#pane').innerHTML = '<div class="soft"><h2>' + esc((d[lang] || d.fr).titre) + '</h2>' + legal(d) + '</div>'; $('#pane').scrollTop = 0;
    $$('#docs button').forEach((b, k) => pc.matches && k === docAt ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  }
  function doc(i) { docAt = i; pane(); if (!pc.matches) { const d = window.LEGAL[i]; sheet((d[lang] || d.fr).titre, legal(d)); } }
  function paintStatic() {
    const n = new Set([...OUT, ...LAB].map(s => s.id)).size, t = T();
    $('#std-title').textContent = t.stdTitle(t.numbers[n - 10] || n);
    $('#docs').innerHTML = window.LEGAL.map((d, i) => { const x = d[lang] || d.fr; return '<button type="button" data-doc="' + i + '">' + icon(d.d) + '<span><b>' + esc(x.titre) + '</b><span>' + esc(x.sous) + '</span></span></button>'; }).join('');
    pane();
  }
  $('#soc').innerHTML = (window.RESEAUX || []).map(r => '<a href="' + esc(r[1]) + '" target="_blank" rel="noopener" style="--c:' + r[2] + ';--k:' + r[3] + '">' + icon(r[4], 1) + esc(r[0]) + '</a>').join('');

  function applyLang() {
    const t = T();
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(el => { el.textContent = t[el.dataset.i18n]; });
    $$('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t[el.dataset.i18nAria]));
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $('#acc-privacy').href = 'confidentialite.html' + (lang === 'en' ? '?lang=en' : '');
    if (bellReady) paintBell();
    if (accReady) paintAccount();
    paintStatic(); render(); paintChip();
  }

  /* ---------- petite annonce : la dernière nouvelle (moins de 45 jours), sinon l'installation ----------
     announcements.json (notifie aussi les abonnés aux alertes) et news.json (affichée seulement) ; la plus récente gagne.
     Une fois masquée, elle ne revient pas. */
  let news = null, deferred = null;
  function paintChip() {
    const c = $('#chip'), t = T(), m = news && hub.newsOff !== news.id && (news[lang] || news.fr || news.en), inst = !m && deferred && !hub.instOff;
    c.hidden = !(LIST[view] && (m || inst)); if (c.hidden) return;
    const close = '<button type="button" id="chip-x" aria-label="' + esc(t.chipClose) + '">' + I.x + '</button>';
    c.innerHTML = m ? '<a href="' + esc(news.url || '/') + '"><span>' + esc(t.newsNew + (m.title || m.body)) + '</span></a>' + close : '<button type="button" id="chip-in"><span>' + esc(t.chipInstall) + '</span></button>' + close;
    $('#chip-x').onclick = () => { change(h => { if (m) h.newsOff = news.id; else h.instOff = true; }); paintChip(); };
    if (inst) $('#chip-in').onclick = install;
  }
  Promise.all(['/announcements.json', '/news.json'].map(u =>
    fetch(u, { cache: 'no-cache' }).then(r => r.ok ? r.json() : []).catch(() => []))
  ).then(lists => {
    const now = Date.now(), ids = new Set();
    const ok = [].concat(...lists.map(l => Array.isArray(l) ? l : []))
      .filter(n => n && (n.fr || n.en) && n.date && now - new Date(n.date + 'T12:00:00') < 45 * 864e5)
      .filter(n => { if (!n.id) return true; if (ids.has(n.id)) return false; ids.add(n.id); return true; });
    ok.sort((a, b) => String(a.date).localeCompare(String(b.date)));
    news = ok.length ? ok[ok.length - 1] : null;
    paintChip();
  }).catch(() => {});

  /* ---------- alertes : nouveaux jeux et grosses mises à jour ----------
     Notifications push : le navigateur donne une adresse d'abonnement, gardée par le serveur ks-sync
     (aucune donnée sur la personne). Quand une annonce est ajoutée à announcements.json, le serveur
     réveille chaque abonné ; le service worker lit l'annonce et l'affiche, même site fermé.
     En plus : Periodic Background Sync (Android, site installé) et vérification à chaque ouverture.
     L'état (activé, langue, annonces déjà vues) est rangé dans le Cache Storage, lisible par le service worker. */
  const bell = $('#bell'), toastEl = $('#toast');
  const STATE_CACHE = 'ks-state', STATE_KEY = '/__ks-state';
  let notifOn = false, toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    // dans le « top layer » : reste visible au-dessus d'une feuille ouverte
    try { toastEl.hidePopover(); } catch (e) {}
    try { toastEl.showPopover(); } catch (e) {}
    void toastEl.offsetWidth; toastEl.classList.add('on');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove('on'), 4200);
  }
  function paintBell() {
    const t = T();
    bell.setAttribute('aria-pressed', String(notifOn));
    bell.title = notifOn ? t.bellTitleOn : t.bellTitleOff;
    bell.setAttribute('aria-label', bell.title);
  }
  // copie de secours dans localStorage : un jeu du site peut vider le Cache Storage, qui est commun à tout keismey.github.io
  const STATE_BACKUP = 'ks-alerts';
  async function writeState(st) {
    try { localStorage.setItem(STATE_BACKUP, JSON.stringify(st)); } catch (e) {}
    try { await (await caches.open(STATE_CACHE)).put(STATE_KEY, new Response(JSON.stringify(st), { headers: { 'content-type': 'application/json' } })); } catch (e) {}
  }
  async function readState() {
    try { const r = await (await caches.open(STATE_CACHE)).match(STATE_KEY); if (r) return await r.json(); } catch (e) {}
    let st = {};
    try { st = JSON.parse(localStorage.getItem(STATE_BACKUP) || '{}') || {}; } catch (e) {}
    if (st.on !== undefined) await writeState(st);     // état perdu : on le remet pour le service worker
    return st;
  }
  async function updateState(patch) {
    const st = Object.assign(await readState(), patch);
    await writeState(st);
    return st;
  }
  const PUSH_API = 'https://ks-sync.keismeystudio.workers.dev/v1/';   // le même serveur que la synchro (ks-studio.js)
  const pushPost = (a, b) => fetch(PUSH_API + a, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(b || {}), credentials: 'omit' })
    .then(r => r.ok ? r.json() : Promise.reject(r.status));
  let pushKey = null;
  const loadKey = () => pushKey || (pushKey = pushPost('push/key').then(j => j.key).catch(e => { pushKey = null; throw e; }));
  const keyBytes = k => Uint8Array.from(atob(k.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((k.length + 3) % 4)), c => c.charCodeAt(0));
  async function ensurePush(reg, force) {
    if (!reg || !reg.pushManager) return false;
    try {
      let sub = await reg.pushManager.getSubscription();
      const st = await readState();
      if (sub && !force && st.pushAt && Date.now() - st.pushAt < 7 * 86400e3) return true;   // déjà signalé au serveur récemment
      if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(await loadKey()) });
      await pushPost('push/subscribe', { endpoint: sub.endpoint });
      await updateState({ pushAt: Date.now() });
      return true;
    } catch (e) { return false; }
  }
  async function dropPush() {
    try {
      const reg = await navigator.serviceWorker.ready, sub = reg.pushManager && await reg.pushManager.getSubscription();
      if (!sub) return;
      await pushPost('push/unsubscribe', { endpoint: sub.endpoint }).catch(() => {});
      await sub.unsubscribe();
    } catch (e) {}
    await updateState({ pushAt: 0 });
  }
  async function ensurePeriodic(reg) {
    if (!('periodicSync' in reg)) return false;
    try {
      const ps = await navigator.permissions.query({ name: 'periodic-background-sync' });
      if (ps.state !== 'granted') return false;
      await reg.periodicSync.register('ks-news', { minInterval: 12 * 3600e3 });
      return true;
    } catch (e) { return false; }
  }
  async function enableAlerts() {
    let perm = Notification.permission;
    if (perm === 'default') perm = await Notification.requestPermission();
    if (perm !== 'granted') { toast(T().notifBlocked); return; }
    const reg = await navigator.serviceWorker.ready;
    let ids = [];
    try { const r = await fetch('/announcements.json', { cache: 'no-store' }); if (r.ok) ids = (await r.json()).map(n => n.id); } catch (e) {}
    const st = await readState();
    // les annonces déjà publiées ne déclenchent rien : seules les prochaines seront notifiées
    await updateState({ on: true, lang, seen: [...new Set([...(st.seen || []), ...ids])] });
    notifOn = true; paintBell();
    const push = await ensurePush(reg, true), periodic = await ensurePeriodic(reg);
    toast(push || periodic ? T().notifOnBg : T().notifOnOpen);
  }
  async function disableAlerts() {
    await updateState({ on: false });
    await dropPush();
    try { const reg = await navigator.serviceWorker.ready; if ('periodicSync' in reg) await reg.periodicSync.unregister('ks-news'); } catch (e) {}
    notifOn = false; paintBell(); toast(T().notifOff);
  }
  if ('Notification' in window && 'serviceWorker' in navigator && 'caches' in window) {
    bell.hidden = false; bellReady = true; paintBell();
    if ('PushManager' in window && Notification.permission !== 'denied') loadKey().catch(() => {});   // clé prête avant le clic (iPhone)
    bell.addEventListener('click', () => (notifOn ? disableAlerts() : enableAlerts()));
    readState().then(async st => {
      notifOn = !!st.on && Notification.permission === 'granted';
      paintBell();
      if (!notifOn) return;
      const reg = await navigator.serviceWorker.ready;
      await ensurePeriodic(reg);                       // si le hub a été installé depuis
      await ensurePush(reg);                           // abonnement push (créé ou rappelé au serveur chaque semaine)
      if (reg.active) reg.active.postMessage({ type: 'ks-check' });
    });
  }

  /* ---------- compte : synchro des sauvegardes ----------
     Toute la logique est dans ks-studio.js (KS.account), commun aux jeux : ici, seulement l'affichage.
     Le bouton Google n'est chargé que si la feuille est ouverte et que personne n'est connecté.
     Tant que SYNC_API et GOOGLE_ID sont vides dans ks-studio.js, le bouton du compte reste caché. */
  const ACC = window.KS && window.KS.account;
  let conflicts = [], syncing = false, lastRec = 0, gLoad = null, gInit = false, gLang = null;
  function when(ts) {
    const t = T(), m = Math.round((Date.now() - ts) / 60000);
    if (m < 1) return t.accNow;
    if (m < 60) return t.accMin(m);
    return t.accAt(new Date(ts).toLocaleString(t.locale, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }));
  }
  function paintAccount() {
    const t = T(), on = ACC.signedIn();
    const ab = $('#accbtn'), lbl = on ? (conflicts.length ? t.accBtnConf : t.accBtnOn) : t.accBtnOff;
    $('#acc-dot').hidden = !(on && conflicts.length); ab.setAttribute('aria-pressed', String(on));
    ab.setAttribute('aria-label', lbl); ab.title = lbl;
    $('#acc-out').hidden = on; $('#acc-in').hidden = !on;
    if (!on) { if ($('#account').open) googleButton(); return; }
    const s = ACC.lastSync();
    $('#acc-status').textContent = syncing ? t.accSyncing : s ? t.accSynced(when(s)) : t.accOn;
    $('#acc-conf').hidden = !conflicts.length;
    if (conflicts.length) $('#acc-conf-txt').textContent = t.accConf(conflicts.length);
  }
  function loadGoogle() {
    if (!gLoad) gLoad = new Promise((ok, ko) => {
      const s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
      s.onload = ok; s.onerror = () => { gLoad = null; ko(); };
      document.head.appendChild(s);
    });
    return gLoad;
  }
  function googleButton() {
    if (gLang === lang) return;
    loadGoogle().then(() => {
      if (!gInit) { google.accounts.id.initialize({ client_id: ACC.clientId, callback: onCredential, ux_mode: 'popup', auto_select: false, itp_support: true }); gInit = true; }
      const el = $('#g-btn'); el.innerHTML = '';
      const w = Math.max(220, Math.min(400, Math.floor($('#g-wrap').clientWidth || 320)));
      el.style.width = w + 'px';
      google.accounts.id.renderButton(el, { type: 'standard', theme: 'filled_black', size: 'large', shape: 'pill', text: 'continue_with', logo_alignment: 'center', width: w, locale: lang === 'en' ? 'en' : 'fr' });
      gLang = lang;
    }).catch(() => {});
  }
  function after(r, firstTime) {
    syncing = false; lastRec = Date.now();
    conflicts = r.conflicts;
    if (r.changed) render();
    paintAccount();
    if (conflicts.length) openSync();
    else if (firstTime) toast(r.changed ? T().accGot : T().accFirst);
  }
  async function onCredential(resp) {
    $('#acc-err').hidden = true;
    syncing = true;
    try { after(await ACC.login(resp.credential), true); voteLoad(); }
    catch (e) {
      syncing = false; paintAccount();
      if (ACC.signedIn()) { toast(T().accSyncErr); return; }   // connecté, mais le rapprochement a échoué : on réessaiera
      $('#acc-err').textContent = T().accLoginErr; $('#acc-err').hidden = false;
    }
  }
  async function reconcile(manual) {
    if (!ACC.signedIn() || syncing) return;
    syncing = true; paintAccount();
    try {
      const r = await ACC.reconcile();
      after(r, false);
      if (manual && !r.conflicts.length) toast(r.changed ? T().accGot : T().accDone);
    } catch (e) {
      syncing = false; lastRec = Date.now(); paintAccount();
      if (manual && ACC.signedIn()) toast(T().accSyncErr);
    }
  }

  // Écran de choix : pour chaque jeu en conflit, les deux parties côte à côte, avec le résumé de la carte du jeu
  const sdlg = $('#sync-dlg');
  const gameOf = jeu => games.find(g => (g.path || '').indexOf('/' + jeu + '/') === 0 || (jeu === 'Pico-Clinic' && g.id === 'pico-clinic'));
  function openSync() {
    const t = T(), list = $('#sync-list');
    list.innerHTML = conflicts.map((c, i) => {
      const g = gameOf(c.jeu), name = g ? (lang === 'en' && g.en && g.en.name) || g.name : c.jeu;
      const opt = (side, title, ts) => '<div class="opt" data-i="' + i + '" data-side="' + side + '"><b>' + esc(title) + '</b>' +
        '<span class="sum">' + esc(t.inProgress) + '</span>' + (ts ? '<span>' + esc(t.syMod(when(ts))) + '</span>' : '') +
        '<button type="button" class="btn"' + (c.done ? ' disabled' : '') + '>' + esc(t.syKeep) + '</button></div>';
      return '<div class="game-c"><h3>' + esc(name) + '</h3><div class="opts">' + opt('local', t.syHere, c.lt) + opt('remote', t.syOnline, c.updated) + '</div></div>';
    }).join('');
    conflicts.forEach((c, i) => ['local', 'remote'].forEach(side => {
      ACC.summary(c.jeu, side === 'local' ? c.local : c.remote, lang).then(s => {
        const el = list.querySelector('.opt[data-i="' + i + '"][data-side="' + side + '"] .sum');
        if (el && s) el.textContent = s.join(' · ');
      });
    }));
    opens(sdlg);
  }
  const closeSync = () => shut(sdlg);
  function afterSync() { conflicts = conflicts.filter(c => !c.done); paintAccount(); }
  $('#sync-list').addEventListener('click', async e => {
    const b = e.target.closest('.opt .btn'); if (!b) return;
    const opt = b.closest('.opt'), c = conflicts[+opt.dataset.i];
    if (!c || c.done) return;
    b.disabled = true;
    const ok = await ACC.resolve(c, opt.dataset.side).catch(() => false);
    if (!ok) { b.disabled = false; toast(T().accSyncErr); return; }
    c.done = true;
    opt.classList.add('chosen');
    opt.closest('.game-c').querySelectorAll('.btn').forEach(x => { x.disabled = true; });
    if (opt.dataset.side === 'remote') render();
    if (conflicts.every(x => x.done)) { setTimeout(closeSync, 500); toast(T().syAllDone); }
  });
  sdlg.addEventListener('close', afterSync);

  function openAccount() { if (!ACC || !ACC.enabled) return; opens($('#account')); paintAccount(); }

  // Petite fenêtre de confirmation (suppression du compte)
  const adlg = $('#ask-dlg');
  function ask(title, text, yes) {
    return new Promise(ok => {
      let done = false;
      const end = v => { if (done) return; done = true; if (adlg.close && adlg.open) adlg.close(); else adlg.removeAttribute('open'); ok(v); };
      $('#ask-title').textContent = title; $('#ask-text').textContent = text; $('#ask-yes').textContent = yes;
      $('#ask-yes').onclick = () => end(true);
      $('#ask-no').onclick = () => end(false);
      adlg.onclick = e => { if (e.target === adlg) end(false); };
      adlg.onclose = () => end(false);
      if (adlg.showModal) adlg.showModal(); else adlg.setAttribute('open', '');
      setTimeout(() => $('#ask-no').focus(), 50);
    });
  }

  if (ACC && ACC.enabled) {
    $('#accbtn').hidden = false;
    accReady = true;
    $('#accbtn').addEventListener('click', () => { if (conflicts.length && ACC.signedIn()) openSync(); else openAccount(); });
    paintAccount();
    $('#acc-choose').addEventListener('click', openSync);
    $('#acc-sync').addEventListener('click', () => reconcile(true));
    $('#acc-out-btn').addEventListener('click', async () => { await ACC.logout(); conflicts = []; paintAccount(); voteLoad(); toast(T().accBye); });
    $('#acc-del').addEventListener('click', async () => {
      const t = T();
      if (!(await ask(t.accDelTitle, t.accDelText, t.accDelYes))) return;
      try { await ACC.remove(); conflicts = []; paintAccount(); voteLoad(); toast(t.accDeleted); }
      catch (e) { toast(t.accSyncErr); }
    });
    if (ACC.signedIn()) reconcile(false);
    // retour sur le hub : on rattrape ce qui a été joué ailleurs (au plus toutes les 30 s)
    document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - lastRec > 30000) reconcile(false); });
    setInterval(() => { if (ACC.signedIn() && !syncing) paintAccount(); }, 60000);   // « il y a N min »
  }

  /* ---------- formulaire de contact ----------
     Pas de serveur : FormSubmit relaie le message par e-mail vers la boîte du studio.
     Au tout premier envoi, FormSubmit envoie un e-mail d'activation à cette adresse :
     il faut cliquer dessus une fois, sinon rien n'arrive.
     FORM_TO est la clé FormSubmit qui remplace l'adresse e-mail du studio,
     pour qu'elle n'apparaisse pas dans le code. */
  const FORM_TO = 'fc5ba88a39307caadfc8b869acdb7983';
  const standalone = matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: fullscreen)').matches || navigator.standalone;
  const dlg = $('#form-dlg'), cform = $('#contact-form');
  const fmMsg = $('#fm-msg'), fmSend = $('#fm-send');
  function showMsg(txt) { fmMsg.textContent = txt; fmMsg.classList.add('err'); fmMsg.hidden = false; }
  function resetForm() {
    cform.reset(); fmMsg.hidden = true;
    $('#fm-fields').hidden = false; $('#fm-done').hidden = true;
    fmSend.disabled = false; fmSend.querySelector('span').textContent = T().fmSend;
  }
  function openForm() {
    if ($('#fm-done').hidden === false) resetForm();
    opens(dlg);
  }
  const closeForm = () => shut(dlg);
  $('#open-form').addEventListener('click', openForm);
  // « Donner mon avis » (fiche d'un jeu du labo) et votes
  document.addEventListener('click', e => {
    const av = e.target.closest('[data-avis]');
    if (av) {
      shut(D); openForm();
      $('#fm-type').value = "Retour d'expérience";
      $('#fm-subject').value = av.dataset.avis + ' : ';
      return;
    }
    const b = e.target.closest('button[data-vote]');
    if (!b || b.disabled) return;
    const jeu = b.dataset.vote, v = b.getAttribute('aria-pressed') === 'true' ? 0 : +b.dataset.v;
    const had = !!(votes && votes.mine[jeu]);
    b.disabled = true;
    votePost(jeu, v).then(() => {
      render(); toast(v ? had ? T().voteMoved : T().voted : T().voteOff);
      const nb = document.querySelector('button[data-vote="' + jeu + '"][data-v="' + b.dataset.v + '"]');
      if (nb) nb.focus({ preventScroll: true });
    }).catch(() => { b.disabled = false; toast(T().voteErr); });
  });
  // lien « Signaler un bug » des jeux : /?contact=bug&jeu=Nom du jeu → formulaire prérempli
  (() => {
    let q; try { q = new URLSearchParams(location.search); } catch (e) { return; }
    if (q.get('contact') !== 'bug') return;
    const jeu = (q.get('jeu') || '').slice(0, 60);
    try { const u = new URL(location.href); ['contact', 'jeu'].forEach(k => u.searchParams.delete(k)); history.replaceState(history.state, '', u.pathname + u.search + u.hash); } catch (e) {}
    openForm();
    $('#fm-type').value = 'Bug';
    if (jeu) { $('#fm-subject').value = jeu + ' : '; $('#fm-body').placeholder = lang === 'en' ? 'What were you doing when it happened?' : 'Que faisais-tu quand c’est arrivé ?'; }
  })();
  $('#fm-ok').addEventListener('click', () => { closeForm(); resetForm(); });
  cform.addEventListener('submit', async e => {
    e.preventDefault();
    const t = T();
    const fd = new FormData(cform);
    const titre = String(fd.get('titre') || '').trim();
    const message = String(fd.get('message') || '').trim();
    const type = String(fd.get('type') || 'Autre');
    if (!titre || !message) { showMsg(t.fmMissing); return; }
    if (fd.get('_honey')) { $('#fm-fields').hidden = true; $('#fm-done').hidden = false; return; }   // robot : on fait semblant
    fmMsg.hidden = true;
    fmSend.disabled = true; fmSend.querySelector('span').textContent = t.fmSending;
    try {
      const r = await fetch('https://formsubmit.co/ajax/' + FORM_TO, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: '[Hub] ' + type + ' : ' + titre,
          _template: 'table',
          _captcha: 'false',
          Type: type,
          Titre: titre,
          Message: message,
          Langue: lang.toUpperCase(),
          Navigateur: navigator.userAgent,
          Mode: standalone ? 'Hub installé' : 'Navigateur'
        })
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || String(j.success) === 'false') throw 0;
      $('#fm-fields').hidden = true; $('#fm-done').hidden = false;
      $('#fm-ok').focus();
    } catch (err) {
      showMsg(t.fmError);
      fmSend.disabled = false; fmSend.querySelector('span').textContent = t.fmSend;
    }
  });

  /* ---------- clics ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('button,a'); if (!b) return;
    const d = b.dataset;
    if (d.go) go(d.go);
    else if (d.i !== undefined && b.closest('.dock')) goTo(b.closest('.view').id, +d.i);
    else if (d.step) goTo(view, at[view] + +d.step);
    else if (d.more) more(d.more);
    else if (d.film) more(d.film, 1);
    else if (d.plus) plus(d.plus);
    else if (d.doc !== undefined) doc(+d.doc);
    else if (d.lab) { const i = LAB.findIndex(s => s.id === d.lab); goTo('labo', i, 1); go('labo'); }
    else if (d.launch) change(h => { h.launched[d.launch] = Date.now(); });
    else if (d.fav) {
      const id = d.fav; change(h => { if (h.favs[id]) delete h.favs[id]; else h.favs[id] = true; });
      render(); toast(hub.favs[id] ? T().favOn : T().favOff);
      const nb = $('#labo .slide.on [data-fav]'); if (nb) nb.focus({ preventScroll: true });
    } else if (d.lang && d.lang !== lang) {
      lang = d.lang; change(h => { h.lang = lang; }); applyLang();
      if (notifOn) updateState({ lang });
    }
  });
  document.addEventListener('keydown', e => {
    if (!LIST[view] || e.altKey || e.ctrlKey || e.metaKey || $('dialog[open]')) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); goTo(view, at[view] + (e.key === 'ArrowRight' ? 1 : -1)); }
  });
  pc.addEventListener('change', pane);

  /* ---------- particules propres à chaque jeu ---------- */
  const C = $('#fx'), c2 = C.getContext('2d'); var fxWant, fxNow, fxT, ps, fxRun, W, H;
  const K = { fire: ['255,214,120', 26, 0, -.12, 2.2], stars: ['255,255,255', 60, 0, 1.5, 1.3], dust: ['255,236,200', 20, .1, -.06, 1.6], snow: ['255,255,255', 60, -.25, .7, 2], soul: ['125,255,74', 26, 0, -.5, 2], ember: ['255,150,70', 34, .15, -.75, 1.8], bubble: ['150,240,225', 22, 0, -.45, 3] };
  const mk = () => ({ x: Math.random() * W, y: Math.random() * H, z: .4 + Math.random() * .8, o: Math.random() * 6.3 });
  function setFx(f) {
    if (f === fxWant) return; fxWant = f; C.style.opacity = 0; clearTimeout(fxT);
    fxT = setTimeout(() => { fxNow = f; ps = K[f] && !calm.matches ? Array.from({ length: K[f][1] }, mk) : []; C.style.opacity = 1; if (!ps.length) c2.clearRect(0, 0, W, H); else if (!fxRun) fxRun = requestAnimationFrame(tick); }, 300);
  }
  function tick(now) {
    fxRun = 0; c2.clearRect(0, 0, W, H);
    const k = K[fxNow]; if (!k || !ps.length) return;
    const bas = H * (pc.matches ? .8 : .62);
    for (const p of ps) {
      p.x += (k[2] + Math.sin(now / 1400 + p.o) * .25) * p.z; p.y += k[3] * p.z;
      if (p.y < -8) p.y = bas; if (p.y > bas) p.y = -6; if (p.x < -8) p.x = W + 6; if (p.x > W + 8) p.x = -6;
      const a = Math.max(0, Math.min(1, (bas - p.y) / 90)) * (.35 + .45 * Math.abs(Math.sin(now / 900 + p.o))) * (pc.matches ? clamp((p.x / W - .3) * 4) : 1);
      c2.beginPath(); c2.arc(p.x, p.y, k[4] * p.z, 0, 6.3);
      if (fxNow === 'bubble') { c2.strokeStyle = 'rgba(' + k[0] + ',' + a + ')'; c2.stroke(); } else { c2.fillStyle = 'rgba(' + k[0] + ',' + a + ')'; c2.fill(); }
    }
    if (!document.hidden) fxRun = requestAnimationFrame(tick);
  }
  function size() { const r = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; C.width = W * r; C.height = H * r; c2.setTransform(r, 0, 0, r, 0, 0); (ps || []).forEach(p => Object.assign(p, mk())); }
  addEventListener('resize', size); size();

  /* ---------- installation ---------- */
  function install() {
    if (!deferred) return;
    deferred.prompt();
    deferred.userChoice.catch(() => {}).then(() => { deferred = null; $('#install').hidden = true; paintChip(); });
  }
  $('#install').addEventListener('click', install);
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; $('#install').hidden = false; paintChip(); });
  addEventListener('appinstalled', () => { deferred = null; $('#install').hidden = true; paintChip(); });
  if (!standalone && /iphone|ipad|ipod/i.test(navigator.userAgent)) $('#ios-hint').hidden = false;

  /* ---------- démarrage ---------- */
  build('jeux'); build('labo');
  applyLang();
  bindRail('jeux'); bindRail('labo');
  route(); booted = true;
  document.addEventListener('visibilitychange', () => { if (document.hidden) return; render(); if (ps && ps.length && !fxRun) fxRun = requestAnimationFrame(tick); });
  addEventListener('pageshow', e => { if (e.persisted) render(); });      // retour depuis un jeu : progression à jour
  pushes().then(m => { if (m) { pushed = m; render(); } });
  voteLoad();

  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
