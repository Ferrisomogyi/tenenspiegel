/* Toe Reading service worker · v9.34.1 (27 dec: vormteksten Duits, Italiaans, Portugees, melding cadeaucode; daarvoor: 27 dec: code uit de bevestigingsmail; v9.33.2: leesbare tekst in de spiegel; v9.33.1: groene knop alleen op de site; 22 dec: landingspagina start.html; daarvoor: 22 dec: tekst boekkaart; daarvoor: 22 dec: fotoknop bovenaan en boekkaart op het startscherm; daarvoor: 16 dec: knop Lees het boek van Imre; daarvoor: 12 dec: trechtertellers zonder persoonsgegevens; daarvoor: 11 dec: ?worker= alleen lokaal; daarvoor: 9 dec: eerste fotoanalyse zonder account, lezing achter een gratis account; v9.28.13 9 dec: prijzen terug, los 2,99, 10-pakket 14,99, jaar 79,99, 20 vragen 2,99; v9.28.12 4 dec: demovideo per taal; v9.28.11 4 dec: demovideo bovenaan de homepage, /video/ gaat niet via de cache; v9.28.10 3 dec: gratis-regel als groene pil, groter; v9.28.9 3 dec: eerste analyse gratis zichtbaar op het startscherm; v9.28.8 30 nov: stille versiecheck, de app herlaadt zichzelf in rust als er een nieuwere versie live staat, /sw.js zelf gaat nooit via de cache; v9.28.7 30 nov: bij account verwijderen een zin over een lopend store-abonnement, een store-aankoop blijft in de wachtrij als de sessie verlopen is; v9.28.6 30 nov: Opnieuw beginnen bij de foto wist ook de vormen; v9.28.5 30 nov: draaiknop bij de foto, venster bij tenen die opzij wijzen, bevestiging na zelf ingevulde vormen; v9.28.4 29 nov: zwevende balk na het aanpassen van vormen en bevestiging bij opnieuw analyseren; v9.28.3 29 nov: leerfoto bewaart de vormen als lijst, met apart wat de analyse vond en wat de klant aanpast; v9.28.2 29 nov: fototips-popup bij zwevende voeten en bij een afgekeurde foto ook op een breed scherm; v9.28.1 29 nov: bij zwevende voeten pas terugboeken en wissen na de fototips, knop Terug in de popup; v9.28.0 28 nov: leervinkje, voetfoto bewaren om de analyse te verbeteren alleen met toestemming; v9.27.1 28 nov: tegoed op valt op in rood, lezing ook terug na annuleren in de kassa; v9.27.0 28 nov: codeveld van de tenenlezer bij aanmelden, concept doorverwijzen per lezing, lezing terug na de kassa bij 20 vragen; v9.26.2 27 nov: kaart Wil je dieper gaan ook bij een bewaarde lezing, concept van het bericht en de open lezing komen terug na herladen; v9.26.1 27 nov: tegoed op zonder sprong naar het account, knoptekst uitgebreide lezing, donkere kaart Wil je dieper gaan; v9.26.0 26 nov: knop Wil je dieper gaan, vormteksten krom, hallux en onderduik, nieuwe prijzen; v9.25.0 26 nov: spaarpot jaarabonnement, AI-regel bij de fotoanalyse; v9.24.0 25 nov: Noors, Deens en Fins erbij, 33 talen; v9.23.9 19 nov: Play-aankoop, vangnet bij Google tijdens en na het kopen; v9.23.8 17 nov: privacyverklaring, twee zinnen over volgen en bezoeken tellen; v9.23.7 17 nov: eigen bezoekersteller en herkomst bij aanmelden, privacy noemt regio, plaats en het toestel; v9.23.6 17 nov: het vinkje bij wissen noemt e-mailadres en taal, privacy met bewaartermijn en bezoeken tellen, Cloudflare Web Analytics; v9.23.5 16 nov: geheugen leeg na uitloggen, bewaren en doorgaan na inloggen, sprong naar de balk bij de korte lezing, canonical; v9.23.4 15 nov avond: Open in app, Mijn lezingen inklapbaar, wachtregel, venster bij uitloggen, vinkje in het wis-venster; v9.23.3 15 nov: naam per lezing, knop uitgebreide lezing, herinneringskaartje, duo-stap persoon 2, meldingen in kader met icoon, delen als Tekst, Word en PDF met /lib/; v9.23.2 14 nov avond: afgekeurde foto uit beeld, een uitleg bij voeten omhoog, Mijn lezingen met tijd en miniatuur; v9.23.1 14 nov: fixlijst E2E v2, startscherm, fototips-popup, drie-missers-regel; v9.22.1 3 nov: Engelse footer en Over zeggen Toe Reading in plaats van Toe Mirror; v9.22.0 3 nov: Chinese merknaam 足镜/足鏡, geen logo in zh/zht, eigen manifest en iconen; v9.21.2 3 nov: FAQ moedervlekken en sproeten in Over; v9.21.1 3 nov: herinnering/nieuws-kaartje onder de lezing; v9.21.0 2 nov: hulpbot-knop via /hulp/knop.js, /hulp/ network-first; v9.20.3 2 nov: foto-belofte eerlijk in Over en Prijzen; v9.20.2 2 nov: eerlijke AI-toestemming Anthropic, privacy foto-bewaring; v9.20.1 1 nov: Alibaba Cloud in de AI-toestemming en privacy, zht-vormteksten; 1 nov: Chinese teksten opnieuw in natuurlijk Chinees, feedbackknoppen goed/redelijk/slecht, bevestigingsmail opnieuw sturen; 31 okt: bevestigpagina voor maillinks, taal mee bij registreren; 30 okt: kostenregel onder Analyseer mijn voeten, nieuwe uitleg als je tegoed op is; 30 okt: verhaal bij zelf invullen, kleurkaarten in potloodstijl, balkje bij een vraag, een duo-blok, gesprek blijft staan; 30 okt: foto bij de lezing alleen op het toestel, logo in de kop; 30 okt: nieuwe iconen, logo 13; vragen over bewaarde lezingen; koopnoot bank-modus; tweede kassa iDEAL | Wero en Bancontact, jaarpas, KvK in de footer; v9.19.2 kijkrichting en omwisselen, regioslot, zh-Hant, bewaarvraag, lezingen op het toestel; v9.19.1 store-prijzen per product, tegoed op eigen uid, Play-melding achter PLAY_LIVE; v9.19.0 store-betalen, AI-toestemming, fair use 8; v9.18.2 domein toereading.com; v9.18.1 Forse teen op teen 2-5, benadrukte teen, anders in rust, staand-regel; v9.18.0 voorbeeldlezing + duo-voorbeeld, rondleiding, voortgangsbalk; v9.17.0 spiegel vertelt meteen, klopte-je-lezing, foto staand; v9.16.3 vormen versmalling en dunneaanzet; v9.16.2 duo-verhaal zonder markdown; v9.16.1 duo-hint; v9.16.0 meekijkfoto; v9.15.9 fix: navigatie naar andere pagina's overschreef de offline-kopie van index.html)
   Strategie:
   - navigaties (de pagina zelf): network-first, val terug op cache → nieuwe deploys komen direct door, offline blijft werken
   - overige same-origin GET (manifest, iconen): cache-first
   - POST-calls naar de worker (workers.dev) worden met rust gelaten */
const CACHE = 'tenenspiegel-v9.34.1';
const KERN = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(KERN)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((sleutels) => Promise.all(sleutels.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === '/sw.js') return; /* v9.28.8: de versiecheck leest altijd de echte sw.js */
  if (url.pathname.startsWith('/video/')) return; /* v9.28.11: de demovideo gaat rechtstreeks naar het netwerk, niet in de cache */

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((antwoord) => {
          const kopie = antwoord.clone();
          /* v9.15.8: alleen de app zelf onder ./index.html bewaren; andere pagina's (pricing, beheer) onder hun eigen url */
          const isApp = url.pathname === '/' || url.pathname.endsWith('/index.html');
          caches.open(CACHE).then((c) => c.put(isApp ? './index.html' : req, kopie));
          return antwoord;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  /* v9.21.0: hulpbot (knop.js + kennisbank) altijd vers van het netwerk, offline uit de cache */
  if (url.pathname.startsWith('/hulp/')) {
    e.respondWith(
      fetch(req)
        .then((antwoord) => { const kopie = antwoord.clone(); if (antwoord.ok) caches.open(CACHE).then((c) => c.put(req, kopie)); return antwoord; })
        .catch(() => caches.match(req))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((hit) => hit || fetch(req).then((antwoord) => {
      const kopie = antwoord.clone();
      caches.open(CACHE).then((c) => c.put(req, kopie));
      return antwoord;
    }))
  );
});
