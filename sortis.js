/*
  Keismey Studio — écran « Jeux » (jeux sortis et bientôt sortis), réseaux et pages légales.

  Jeu sorti : copier un bloc. Image de fond en hauteur dans visuels/, captures en 9:16.
  - play   : adresse Google Play
  - video  : bande-annonce sur YouTube, par langue (ce qui suit « v= » dans l'adresse). Chargée seulement au clic
  - labo   : jeu encore au labo et bientôt sorti (id de games.js) : image, couleurs et icône viennent de games.js
  - police : police du titre (celle du jeu) ; taille, k : taille sur téléphone et sur ordinateur
  - f, fw  : cadrage sur téléphone et sur ordinateur ; fx : particules
  - fr, en : textes. bref = lignes de l'onglet « En bref »

  Les passages entre [[ ]] dans les pages légales restent à compléter : ils sont surlignés sur le site.
*/
window.SORTIS = [
  {
    id: 'lanterval', nom: 'Lanterval', fond: '#14162a', fiche: '#1d2040', accent: '#e9b949', fx: 'fire',
    police: '800 46px/1 Cinzel,Georgia,serif', taille: '46px', k: .92, f: '50% 42%', fw: '50% 38%',
    images: [{ src: 'lan-brume' }, { src: 'lan-paix', classe: 'lit' }],          // la lanterne s'allume quand l'écran arrive
    affiche: 'lan-paix', icone: 'i-lanterval',
    play: 'https://play.google.com/store/apps/details?id=com.keismey.lanterval',
    video: { fr: 'xFOiY_3Gero', en: 'hqCFDieqdbg' },
    captures: ['cap-3-village', 'cap-2-combat', 'cap-4-recit', 'cap-5-classes', 'cap-6-carte'],
    fr: {
      genre: 'RPG à l’aquarelle', phrase: 'Rallume la lanterne de ton village, dans une brume qui efface les souvenirs.',
      prix: 'Acte 1 gratuit, la suite en un seul achat. Sans pub.',
      histoire: 'Chaque soir, la lumière baisse un peu plus et la brume gagne les champs. Kael, dix-sept ans, n’a jamais quitté la vallée. Il va pourtant devoir partir.',
      points: [['Une histoire complète', 'Quatre actes, quatre héros et une vraie fin.'], ['Des combats à réfléchir', 'Cinq éléments et 20 classes à changer quand tu veux.'], ['Un monde à fouiller', '19 lieux et plus de 70 monstres, peints à l’aquarelle.']],
      bref: [['Prix', 'Acte 1 gratuit'], ['Suite de l’aventure', 'Un seul achat'], ['Publicité', 'Aucune'], ['Durée', 'Environ 6 heures'], ['Langues', 'Français, anglais'], ['Hors ligne', 'Oui'], ['Âge', '13 ans et plus']]
    },
    en: {
      genre: 'Watercolor RPG', phrase: 'Relight your village lantern, in a mist that wipes out memories.',
      prix: 'Act 1 is free, the rest is a single purchase. No ads.',
      histoire: 'Every evening the light fades a little more and the mist creeps over the fields. Kael is seventeen and has never left the valley. Now he has to.',
      points: [['A complete story', 'Four acts, four heroes and a real ending.'], ['Fights that make you think', 'Five elements and 20 classes to swap whenever you like.'], ['A world to search', '19 places and more than 70 monsters, painted in watercolor.']],
      bref: [['Price', 'Act 1 is free'], ['Rest of the story', 'One purchase'], ['Ads', 'None'], ['Length', 'About 6 hours'], ['Languages', 'French, English'], ['Offline', 'Yes'], ['Age', '13 and up']]
    }
  },
  {
    id: 'oxyblox', nom: 'Oxyblox', fond: '#090c1c', fiche: '#161b3a', accent: '#ffb13d', fx: 'stars',
    police: '400 42px/1 Bungee,Montserrat,sans-serif', taille: '42px', k: .86, f: '50% 100%', fw: '50% 82%',
    images: [{ src: 'oxy-bg' }, { src: 'oxy-ship', classe: 'ship' }],
    affiche: 'i-oxyblox', icone: 'i-oxyblox',
    play: 'https://play.google.com/store/apps/details?id=com.keismey.oxyblox',
    video: { fr: 'qwKfO4nFbBU', en: 'HvmNcsew4FE' },
    captures: ['o-1', 'o-2', 'o-3', 'o-4', 'o-5', 'o-6'],
    fr: {
      genre: 'Shoot’em up et gestion', phrase: 'Construis ton vaisseau bloc par bloc et fais revivre une planète morte.',
      prix: 'Gratuit. Pub seulement si tu veux un bonus.',
      histoire: 'Ton vaisseau s’est écrasé sur une planète morte. Répare-le bloc par bloc, fais revivre ce monde et pars affronter les gardiens de sept secteurs.',
      points: [['Construis', '20 modules à placer où tu veux, et l’emplacement compte.'], ['Tire', 'Un doigt pour piloter, le tir est automatique.'], ['Respire', 'De monde mort à planète viable, étape par étape.']],
      bref: [['Prix', 'Gratuit'], ['Publicité', 'Facultative, contre un bonus'], ['Pack Commandant', 'Un achat, plus aucune pub'], ['Secteurs', '7, puis la Zone infinie'], ['Langues', '5, dont le français'], ['Hors ligne', 'Oui'], ['Âge', '13 ans et plus']]
    },
    en: {
      genre: 'Shoot ’em up and management', phrase: 'Build your ship block by block and bring a dead planet back to life.',
      prix: 'Free. Ads only if you want a bonus.',
      histoire: 'Your ship crashed on a dead planet. Repair it block by block, bring this world back to life and take on the guardians of seven sectors.',
      points: [['Build', '20 modules to place anywhere you like, and placement matters.'], ['Shoot', 'One finger to fly, firing is automatic.'], ['Breathe', 'From dead world to living planet, step by step.']],
      bref: [['Price', 'Free'], ['Ads', 'Optional, for a bonus'], ['Commander Pack', 'One purchase, no more ads'], ['Sectors', '7, then the Endless Zone'], ['Languages', '5, including English'], ['Offline', 'Yes'], ['Age', '13 and up']]
    }
  },
  {
    id: 'pico-clinic', nom: 'Pico-Clinic', fond: '#26140a', fiche: '#3b2212', accent: '#4fe0b8', fx: 'dust',
    police: '400 46px/1 "Bagel Fat One",Montserrat,sans-serif', taille: '46px', k: 1, f: '50% 0', fw: '50% 12%',
    images: [{ src: 'pico' }], affiche: 'pico', icone: 'i-pico-clinic',
    play: 'https://play.google.com/store/apps/details?id=com.keismey.picoclinic',
    video: { fr: '1dcZM5ba-14', en: 'yxSzXWjKTmg' },
    captures: ['c-1', 'c-2', 'c-3', 'c-4', 'c-5', 'c-6', 'c-7', 'c-8'],
    fr: {
      genre: 'Réparation de robots au doigt', phrase: 'Dévisse, soude et change les puces de drones et de peluches mécaniques.',
      prix: 'Gratuit avec pubs, à retirer en un seul achat.',
      histoire: 'Maître Ohm te confie son atelier. Des drones, des insectes mécaniques et des peluches robots attendent leur tour sur ton établi.',
      points: [['60 commandes', 'Cinq rangs à gravir, avec un examen pour chacun.'], ['Chaque geste compte', 'Visser, souder, recoudre, démêler : tout se fait au doigt.'], ['Un défi par jour', 'Et un atelier libre pour réparer sans pression.']],
      bref: [['Prix', 'Gratuit'], ['Publicité', 'Oui, à retirer en un achat'], ['Langues', '5, dont le français'], ['Hors ligne', 'Oui'], ['Âge', '13 ans et plus']]
    },
    en: {
      genre: 'Hands-on robot repair', phrase: 'Unscrew, solder and swap the chips of drones and mechanical plushies.',
      prix: 'Free with ads, removable with a single purchase.',
      histoire: 'Master Ohm is handing you his workshop. Drones, mechanical insects and robot plushies are waiting their turn on your bench.',
      points: [['60 orders', 'Five ranks to climb, each with its own exam.'], ['Every gesture counts', 'Screw, solder, stitch, untangle: it is all done with your finger.'], ['A daily challenge', 'And a free workshop to repair without pressure.']],
      bref: [['Price', 'Free'], ['Ads', 'Yes, removable with one purchase'], ['Languages', '5, including English'], ['Offline', 'Yes'], ['Age', '13 and up']]
    }
  },
  {
    labo: 'cartographe', taille: '36px', fiche: '#14343d',
    fr: {
      prix: 'Bientôt sur Google Play. Déjà jouable au labo.',
      histoire: 'Le roi veut une carte de son royaume. Écoute les habitants, place les lieux, trace les routes et rends-lui ta carte.',
      points: [['Huit contrées', 'À relever une par une, à partir de témoignages.']],
      bref: [['État', 'En préparation pour Android'], ['Au labo', 'Gratuit et sans pub']]
    },
    en: {
      prix: 'Coming soon to Google Play. Already playable in the lab.',
      histoire: 'The king wants a map of his realm. Listen to the villagers, place the landmarks, trace the roads and hand him your map.',
      points: [['Eight regions', 'To chart one by one, from what people tell you.']],
      bref: [['Status', 'Being prepared for Android'], ['In the lab', 'Free and ad-free']]
    }
  },
  {
    labo: 'pas-ce-soir', taille: '42px', fiche: '#2f1b1c', captures: ['t-1', 't-2', 't-3', 't-4', 't-5'],
    fr: {
      prix: 'Bientôt sur Google Play. Déjà jouable au labo.',
      histoire: 'Le Sanglier Borgne est plein, il neige et la file s’allonge. Gustave t’a embauché pour une seule chose : décider qui entre.',
      points: [['À la porte', 'Chaque soir, de nouvelles règles.'], ['En salle', 'Sers les bonnes boissons et compose des équipes.']],
      bref: [['État', 'En préparation pour Android'], ['Au labo', 'Gratuit et sans pub']]
    },
    en: {
      prix: 'Coming soon to Google Play. Already playable in the lab.',
      histoire: 'The One-Eyed Boar is packed, it is snowing and the queue keeps growing. Gustave hired you for one thing: deciding who gets in.',
      points: [['At the door', 'New rules every night.'], ['In the room', 'Serve the right drinks and put teams together.']],
      bref: [['Status', 'Being prepared for Android'], ['In the lab', 'Free and ad-free']]
    }
  }
];

/* Pages légales. d : tracé de l'icône. Chaque partie : [titre, paragraphe, paragraphe…] */
window.LEGAL = [
  {
    id: 'mentions', d: 'M4 20h16M6 20V9l6-5 6 5v11M10 20v-6h4v6',
    fr: { titre: 'Mentions légales', sous: 'Qui publie le site', parties: [
      ['Éditeur du site', 'Keismey Studio, [[nom et statut]], [[adresse]], [[SIRET, si tu en as un]].', 'Responsable de la publication : [[nom]].'],
      ['Contact', 'Par le formulaire « Écrire au studio », ou à l’adresse [[e-mail de contact]].'],
      ['Hébergement', 'GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis, pour le site. Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis, pour les comptes, les votes et les alertes.'],
      ['Droits d’auteur', 'Les jeux, leurs textes, leurs images et leurs musiques appartiennent à Keismey Studio. Google Play et Android sont des marques de Google LLC.']
    ] },
    en: { titre: 'Legal notice', sous: 'Who runs this site', parties: [
      ['Publisher', 'Keismey Studio, [[name and status]], [[address]], [[company number, if any]].', 'Publication manager: [[name]].'],
      ['Contact', 'Through the “Write to the studio” form, or at [[contact email]].'],
      ['Hosting', 'GitHub, Inc. (GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA, for the site. Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, USA, for accounts, votes and alerts.'],
      ['Copyright', 'The games, their texts, images and music belong to Keismey Studio. Google Play and Android are trademarks of Google LLC.']
    ] }
  },
  {
    id: 'conditions', d: 'M5 12.5l4.5 4.5L19 7',
    fr: { titre: 'Conditions d’utilisation', sous: 'Labo, compte et achats', parties: [
      ['Les jeux du labo', 'Ils sont gratuits et en test. Un jeu peut changer, quitter le labo ou passer sur Google Play. Une mise à jour peut aussi abîmer une partie : pense à exporter ta sauvegarde.'],
      ['Les jeux sortis', 'Ils sont distribués par Google Play, qui gère les achats et les remboursements.'],
      ['Ton compte', 'Il est facultatif et sert à retrouver tes parties. Tu peux le supprimer à tout moment.'],
      ['Tes messages et tes votes', 'Un vote par appareil et par jeu. Les idées envoyées peuvent inspirer un jeu, sans contrepartie.']
    ] },
    en: { titre: 'Terms of use', sous: 'Lab, account and purchases', parties: [
      ['Lab games', 'They are free and in testing. A game may change, leave the lab or move to Google Play. An update may also damage a save, so remember to export yours.'],
      ['Released games', 'They are distributed by Google Play, which handles purchases and refunds.'],
      ['Your account', 'It is optional and only used to get your games back. You can delete it at any time.'],
      ['Your messages and votes', 'One vote per device and per game. Ideas you send may inspire a game, without compensation.']
    ] }
  },
  {
    id: 'confidentialite', d: 'M12 3l7.5 3v5.5c0 4.5-3 8-7.5 9.5-4.5-1.5-7.5-5-7.5-9.5V6z',
    fr: { titre: 'Confidentialité', sous: 'Le site et chaque appli', parties: [
      ['En bref', 'Les jeux du labo n’ont pas de pub, et la mesure d’audience n’utilise pas de cookie. Le compte ne garde ni ton nom, ni ton e-mail.', 'Les bandes-annonces viennent de YouTube. Rien n’est chargé depuis YouTube tant que tu ne lances pas la lecture.']
    ] },
    en: { titre: 'Privacy', sous: 'The site and each app', parties: [
      ['In short', 'Lab games have no ads, and visit statistics use no cookies. The account keeps neither your name nor your email.', 'Trailers come from YouTube. Nothing is loaded from YouTube until you press play.']
    ] },
    liens: [['confidentialite.html', { fr: 'Le site et le labo', en: 'The site and the lab' }], ['confidentialite-lanterval.html', 'Lanterval'], ['confidentialite-oxyblox.html', 'Oxyblox'], ['confidentialite-pico-clinic.html', 'Pico-Clinic'], ['confidentialite-le-cartographe.html', { fr: 'Le Cartographe', en: 'The Cartographer' }], ['confidentialite-pas-ce-soir.html', 'Pas ce soir']]
  }
];

/* Réseaux : [nom, adresse, couleur de la tuile, couleur du texte, tracé de l'icône] */
window.RESEAUX = [
  ['TikTok', 'https://www.tiktok.com/@keismeystudio', '#2b323d', '#fff', 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z'],
  ['Instagram', 'https://www.instagram.com/keismeystudio/', '#c1306b', '#fff', 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077'],
  ['YouTube', 'https://www.youtube.com/@KeismeyStudio', '#c80d0d', '#fff', 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'],
  ['X', 'https://x.com/KeismeyStudio', '#2b323d', '#fff', 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z'],
  ['Threads', 'https://www.threads.com/@keismeystudio', '#f5f1e4', '#14171d', 'M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z'],
  ['Google Play', 'https://play.google.com/store/apps/developer?id=Keismey+Studio', '#13704f', '#fff', 'M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z']
];
