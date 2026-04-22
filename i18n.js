/* ═══════════════════════════════════════════════════════════════
   i18n.js — Atlas Mountain View · FR / EN / NL
   Usage: add data-i18n="key" on any element whose textContent
          should be translated.
          add data-i18n-placeholder="key" for inputs.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var STORAGE_KEY = 'amv-lang';
  var DEFAULT_LANG = 'fr';
  var LANGS = ['fr', 'en', 'nl'];

  /* ── TRANSLATIONS ─────────────────────────────────────────── */
  var T = {

    /* ── FRENCH (default) ──────────────────────────────────── */
    fr: {
      /* Nav */
      'nav.home'    : 'ACCUEIL',
      'nav.resort'  : 'LE RESORT',
      'nav.villas'  : 'LES VILLAS',
      'nav.contact' : 'CONTACT',
      'nav.cta'     : 'ÊTRE RAPPELÉ',
      /* Mobile menu */
      'mob.home'    : 'Accueil',
      'mob.resort'  : 'Le Resort',
      'mob.villas'  : 'Les Villas',
      'mob.contact' : 'Contact',
      /* Stats bar */
      'stats.city'       : 'du centre-ville',
      'stats.villas'     : 'villas premium',
      'stats.residences' : 'résidences',
      'stats.secured'    : 'sécurisées',
      /* About section */
      'about.label' : 'La nouvelle résidence premium',
      'about.sub1'  : 'Parce que chaque famille a sa propre vision du confort et de l\'art de vivre, ATLAS MOUNTAIN VIEW est née comme une résidence premium au cœur de Marrakech.',
      'about.sub2'  : 'Une adresse pensée pour ceux qui recherchent l\'espace, l\'intimité et l\'excellence.',
      'about.check1.title': 'Accès voiture direct',
      'about.check1.desc' : 'Stationnement privatif devant chez soi',
      'about.check2.title': 'Villas indépendantes',
      'about.check2.desc' : 'Plus d\'espace, plus d\'intimité, zéro sous-sol',
      'about.check3.title': 'Jardins généreux',
      'about.check3.desc' : 'De grands espaces extérieurs privatifs aménagés',
      'about.check4.title': 'Tout en suite',
      'about.check4.desc' : 'Chaque chambre dispose de sa propre salle de bain',
      'about.cta'   : 'Voir les Villas →',
      /* Resort section */
      'resort.label': 'Le Resort',
      'resort.sub1' : 'Un resort résidentiel unique à Marrakech. Pensé comme un véritable éco-village résidentiel durable, le projet se compose de 10 résidences privées et sécurisées, reliées par une coulée verte paysagée.',
      'resort.sub2' : 'Face aux majestueuses montagnes de l\'Atlas, AMV offre un cadre de vie rare où nature, confort et sérénité se rencontrent à seulement 8 minutes du centre-ville.',
      'resort.cta'  : 'Découvrir le Resort →',
      /* Equipements Q&A */
      'equip.label'   : 'Equipements',
      'equip.heading' : 'Qu\'offre le resort\u00A0AMV\u00A0?',
      'equip.q1'      : 'Quels espaces de bien-être sont disponibles\u00A0?',
      'equip.a1'      : 'Spa & Hammam traditionnel marocain, piscines privatives et communes, espaces de relaxation immergés dans la coulée verte paysagée — pour se ressourcer sans quitter la résidence.',
      'equip.q2'      : 'Quelles infrastructures sportives propose AMV\u00A0?',
      'equip.a2'      : 'Courts de padel & tennis, terrains de football homologués, salles de sport entièrement équipées et 10 km de pistes cyclables dédiées — tout pour rester actif au quotidien.',
      'equip.q3'      : 'Comment la nature est-elle intégrée au projet\u00A0?',
      'equip.a3'      : 'Une coulée verte traverse l\'ensemble du resort, reliant les résidences. Chaque villa bénéficie de jardins privatifs, d\'une esplanade centrale paysagée et d\'une ferme pédagogique partagée.',
      'equip.q4'      : 'Quels services et niveaux de sécurité sont assurés\u00A0?',
      'equip.a4'      : 'Conciergerie disponible 24h/24 · 7j/7, résidences entièrement fermées et sécurisées, gardiennage permanent et contrôle d\'accès — pour une tranquillité absolue.',
      'equip.q5'      : 'AMV est-il adapté aux familles avec enfants\u00A0?',
      'equip.a5'      : 'Absolument. La ferme pédagogique, les pistes cyclables sécurisées, l\'esplanade centrale et les espaces verts en font un cadre idéal pour grandir — à 8 minutes du centre de Marrakech.',
      /* Villas grid */
      'villas.label'  : 'Nos Villas',
      'villas.heading': '5 Typologies Premium',
      'villas.sub'    : 'Des villas innovantes, conscientes aux détails et parfaitement équipées pour offrir aux résidents une vie saine et de qualité.',
      'villas.all'    : 'Voir toutes les villas →',
      'villa.cta'     : 'Voir la Villa →',
      /* Amenities banner */
      'banner.label'  : 'Résidences fermées & sécurisées',
      'banner.heading': 'Tous les équipements AMV dans un cadre encore plus exclusif',
      'banner.text'   : 'Piscines · Padel & Tennis · Spa & Hammam · 10 km de pistes cyclables · Conciergerie 24h/24 · Et bien plus encore.',
      'banner.cta'    : 'Voir les équipements →',
      /* Video section */
      'video.label'   : 'Présentation vidéo',
      'video.heading' : 'Découvrez Atlas Mountain View',
      'video.sub'     : 'Une visite immersive de votre future résidence — architecture, paysages et art de vivre.',
      /* Location */
      'location.label'  : 'Localisation',
      'location.heading': 'Situation Privilégiée',
      'location.sub'    : 'À environ 8 minutes du boulevard Mohammed VI vers la route de l\'Ourika — une position stratégique alliant proximité du centre-ville, accessibilité et cadre naturel exceptionnel.',
      'location.cta.map': '📍 Itinéraire',
      'location.cta.tel': '📞 Nous appeler',
      /* Brochure band */
      'brochure.heading': 'Téléchargez la Brochure Complète AMV',
      'brochure.sub'    : 'Plans détaillés · Disponibilités · Typologies · Calcul de contenance',
      'brochure.cta'    : 'Recevoir sur WhatsApp',
      /* Contact section (index) */
      'contact.section.heading': 'Demandez votre Brochure Privée',
      'contact.section.sub'    : 'Un conseiller vous rappelle sous 5 minutes pour vous présenter les disponibilités et organiser une visite privée.',
      'contact.section.visits' : 'Visites privées sur rendez-vous',
      'contact.bureau.label'   : 'Bureau de vente',
      'contact.wa.label'       : 'WhatsApp',
      'contact.wa.value'       : 'Réponse en moins de 5 min',
      'contact.email.label'    : 'Email',
      'contact.name.ph'        : 'VOTRE NOM',
      'contact.phone.ph'       : 'VOTRE TÉLÉPHONE',
      'contact.msg.ph'         : 'VOTRE MESSAGE (optionnel)',
      'contact.submit'         : 'Envoyer →',
      'contact.privacy'        : 'Vos données sont traitées confidentiellement.',
      /* Contact page */
      'cpage.eyebrow'      : 'Atlas Mountain View — Marrakech',
      'cpage.headline'     : 'Prenons contact',
      'cpage.whatsapp'     : 'WhatsApp',
      'cpage.cta'          : 'Être rappelé →',
      'cpage.brochure'     : 'Recevoir la brochure',
      'cpage.brochure.ph'  : 'VOTRE EMAIL',
      'cpage.footer.villas': 'Les Villas',
      'cpage.footer.legal' : 'Mentions légales',
      'cpage.footer.copy'  : 'Atlas Mountain View © 2025',
      /* Projets page */
      'projets.label'  : 'Nos Villas',
      'projets.heading': '5 Typologies Premium',
      'projets.sub'    : 'Des villas innovantes, conscientes aux détails et parfaitement équipées pour offrir aux résidents une vie saine et de qualité.',
      /* Villa detail pages */
      'villa.back'        : '← REVENIR AUX TYPOLOGIES',
      'villa.next.label'  : 'VILLA SUIVANTE',
      'villa.svc.rooms'   : 'Suites & Chambres',
      'villa.svc.terrain' : 'Surface Terrain',
      'villa.svc.brochure': 'Brochure',
      'villa.svc.request' : 'Demander',
    },

    /* ── ENGLISH ────────────────────────────────────────────── */
    en: {
      'nav.home'    : 'HOME',
      'nav.resort'  : 'THE RESORT',
      'nav.villas'  : 'THE VILLAS',
      'nav.contact' : 'CONTACT',
      'nav.cta'     : 'CALL ME BACK',
      'mob.home'    : 'Home',
      'mob.resort'  : 'The Resort',
      'mob.villas'  : 'The Villas',
      'mob.contact' : 'Contact',
      'stats.city'       : 'from city centre',
      'stats.villas'     : 'premium villas',
      'stats.residences' : 'residences',
      'stats.secured'    : 'secured',
      'about.label' : 'The new premium residence',
      'about.sub1'  : 'Because every family has its own vision of comfort and the art of living, ATLAS MOUNTAIN VIEW was born as a premium residence in the heart of Marrakech.',
      'about.sub2'  : 'An address designed for those seeking space, privacy and excellence.',
      'about.check1.title': 'Direct car access',
      'about.check1.desc' : 'Private parking right in front of your home',
      'about.check2.title': 'Independent villas',
      'about.check2.desc' : 'More space, more privacy, no basement',
      'about.check3.title': 'Generous gardens',
      'about.check3.desc' : 'Large landscaped private outdoor spaces',
      'about.check4.title': 'En-suite bathrooms',
      'about.check4.desc' : 'Every bedroom has its own private bathroom',
      'about.cta'   : 'Discover the Villas →',
      'resort.label': 'The Resort',
      'resort.sub1' : 'A unique residential resort in Marrakech. Conceived as a genuine sustainable eco-village, the project comprises 10 private, secured residences connected by a landscaped green corridor.',
      'resort.sub2' : 'Facing the majestic Atlas Mountains, AMV offers a rare living environment where nature, comfort and serenity meet just 8 minutes from the city centre.',
      'resort.cta'  : 'Discover the Resort →',
      'equip.label'   : 'Amenities',
      'equip.heading' : 'What does AMV resort offer\u00A0?',
      'equip.q1'      : 'What wellness spaces are available\u00A0?',
      'equip.a1'      : 'Traditional Moroccan Spa & Hammam, private and communal pools, relaxation areas immersed in the landscaped green corridor — to recharge without leaving the residence.',
      'equip.q2'      : 'What sports facilities does AMV offer\u00A0?',
      'equip.a2'      : 'Padel & tennis courts, regulation football pitches, fully equipped gyms and 10 km of dedicated cycling paths — everything to stay active every day.',
      'equip.q3'      : 'How is nature integrated into the project\u00A0?',
      'equip.a3'      : 'A green corridor runs throughout the resort, connecting the residences. Each villa benefits from private gardens, a landscaped central esplanade and a shared educational farm.',
      'equip.q4'      : 'What services and security levels are provided\u00A0?',
      'equip.a4'      : 'Concierge available 24/7, fully gated and secured residences, permanent security and access control — for absolute peace of mind.',
      'equip.q5'      : 'Is AMV suitable for families with children\u00A0?',
      'equip.a5'      : 'Absolutely. The educational farm, secure cycling paths, central esplanade and green spaces make it an ideal setting for families — just 8 minutes from Marrakech city centre.',
      'villas.label'  : 'Our Villas',
      'villas.heading': '5 Premium Types',
      'villas.sub'    : 'Innovative villas, detail-conscious and perfectly equipped to offer residents a healthy, high-quality lifestyle.',
      'villas.all'    : 'View all villas →',
      'villa.cta'     : 'View the Villa →',
      'banner.label'  : 'Gated & secured residences',
      'banner.heading': 'All AMV amenities in an even more exclusive setting',
      'banner.text'   : 'Pools · Padel & Tennis · Spa & Hammam · 10 km cycling paths · 24/7 Concierge · And much more.',
      'banner.cta'    : 'View amenities →',
      'video.label'   : 'Video presentation',
      'video.heading' : 'Discover Atlas Mountain View',
      'video.sub'     : 'An immersive tour of your future residence — architecture, landscapes and lifestyle.',
      'location.label'  : 'Location',
      'location.heading': 'Prime Location',
      'location.sub'    : 'Approximately 8 minutes from Boulevard Mohammed VI towards Route de l\'Ourika — a strategic position combining proximity to the city centre, accessibility and exceptional natural surroundings.',
      'location.cta.map': '📍 Get directions',
      'location.cta.tel': '📞 Call us',
      'brochure.heading': 'Download the Complete AMV Brochure',
      'brochure.sub'    : 'Detailed plans · Availability · Typologies · Floor area calculations',
      'brochure.cta'    : 'Receive on WhatsApp',
      'contact.section.heading': 'Request your Private Brochure',
      'contact.section.sub'    : 'An advisor will call you back within 5 minutes to present availability and arrange a private viewing.',
      'contact.section.visits' : 'Private viewings by appointment',
      'contact.bureau.label'   : 'Sales office',
      'contact.wa.label'       : 'WhatsApp',
      'contact.wa.value'       : 'Response in under 5 min',
      'contact.email.label'    : 'Email',
      'contact.name.ph'        : 'YOUR NAME',
      'contact.phone.ph'       : 'YOUR PHONE',
      'contact.msg.ph'         : 'YOUR MESSAGE (optional)',
      'contact.submit'         : 'Send →',
      'contact.privacy'        : 'Your data is handled confidentially.',
      'cpage.eyebrow'      : 'Atlas Mountain View — Marrakech',
      'cpage.headline'     : 'Let\'s connect',
      'cpage.whatsapp'     : 'WhatsApp',
      'cpage.cta'          : 'Call me back →',
      'cpage.brochure'     : 'Receive the brochure',
      'cpage.brochure.ph'  : 'YOUR EMAIL',
      'cpage.footer.villas': 'The Villas',
      'cpage.footer.legal' : 'Legal notice',
      'cpage.footer.copy'  : 'Atlas Mountain View © 2025',
      'projets.label'  : 'Our Villas',
      'projets.heading': '5 Premium Types',
      'projets.sub'    : 'Innovative villas, detail-conscious and perfectly equipped to offer residents a healthy, high-quality lifestyle.',
      'villa.back'        : '← BACK TO TYPOLOGIES',
      'villa.next.label'  : 'NEXT VILLA',
      'villa.svc.rooms'   : 'Suites & Rooms',
      'villa.svc.terrain' : 'Plot Area',
      'villa.svc.brochure': 'Brochure',
      'villa.svc.request' : 'Request',
    },

    /* ── DUTCH ──────────────────────────────────────────────── */
    nl: {
      'nav.home'    : 'STARTPAGINA',
      'nav.resort'  : 'HET RESORT',
      'nav.villas'  : 'DE VILLA\'S',
      'nav.contact' : 'CONTACT',
      'nav.cta'     : 'TERUGBELLEN',
      'mob.home'    : 'Startpagina',
      'mob.resort'  : 'Het Resort',
      'mob.villas'  : 'De Villa\'s',
      'mob.contact' : 'Contact',
      'stats.city'       : 'van het stadscentrum',
      'stats.villas'     : 'premium villa\'s',
      'stats.residences' : 'residenties',
      'stats.secured'    : 'beveiligd',
      'about.label' : 'De nieuwe premium residentie',
      'about.sub1'  : 'Omdat elk gezin zijn eigen visie heeft op comfort en de kunst van het leven, is ATLAS MOUNTAIN VIEW ontstaan als een premium residentie in het hart van Marrakech.',
      'about.sub2'  : 'Een adres ontworpen voor diegenen die ruimte, privacy en excellentie zoeken.',
      'about.check1.title': 'Directe autotoegang',
      'about.check1.desc' : 'Privé parkeerplaats voor uw woning',
      'about.check2.title': 'Onafhankelijke villa\'s',
      'about.check2.desc' : 'Meer ruimte, meer privacy, geen kelder',
      'about.check3.title': 'Royale tuinen',
      'about.check3.desc' : 'Grote aangelegde privé buitenruimtes',
      'about.check4.title': 'En-suite badkamers',
      'about.check4.desc' : 'Elke slaapkamer heeft een eigen privébadkamer',
      'about.cta'   : 'Ontdek de Villa\'s →',
      'resort.label': 'Het Resort',
      'resort.sub1' : 'Een uniek residentieel resort in Marrakech. Ontworpen als een duurzaam éco-dorp, bestaat het project uit 10 privé, beveiligde residenties verbonden door een aangelegde groene loper.',
      'resort.sub2' : 'Met uitzicht op de majestueuze Atlasgebergte biedt AMV een zeldzame leefomgeving waar natuur, comfort en sereniteit samenkomen op slechts 8 minuten van het stadscentrum.',
      'resort.cta'  : 'Ontdek het Resort →',
      'equip.label'   : 'Voorzieningen',
      'equip.heading' : 'Wat biedt het AMV resort\u00A0?',
      'equip.q1'      : 'Welke wellnessruimtes zijn beschikbaar\u00A0?',
      'equip.a1'      : 'Traditioneel Marokkaans Spa & Hammam, privé en gemeenschappelijke zwembaden, ontspanningsruimtes in de aangelegde groene loper — opladen zonder het resort te verlaten.',
      'equip.q2'      : 'Welke sportfaciliteiten biedt AMV\u00A0?',
      'equip.a2'      : 'Padel- & tennisbanen, erkende voetbalvelden, volledig uitgeruste sportscholen en 10 km fietsroutes — alles om dagelijks actief te blijven.',
      'equip.q3'      : 'Hoe is natuur geïntegreerd in het project\u00A0?',
      'equip.a3'      : 'Een groene loper loopt door het hele resort en verbindt de residenties. Elke villa heeft privétuinen, een aangelegde centrale esplanade en een gedeelde educatieve boerderij.',
      'equip.q4'      : 'Welke diensten en beveiligingsniveaus zijn voorzien\u00A0?',
      'equip.a4'      : 'Conciërge beschikbaar 24/7, volledig omheinde en beveiligde residenties, permanente bewaking en toegangscontrole — voor absolute gemoedsrust.',
      'equip.q5'      : 'Is AMV geschikt voor gezinnen met kinderen\u00A0?',
      'equip.a5'      : 'Absoluut. De educatieve boerderij, beveiligde fietspaden, centrale esplanade en groene ruimtes maken het een ideale omgeving voor gezinnen — slechts 8 minuten van het centrum van Marrakech.',
      'villas.label'  : 'Onze Villa\'s',
      'villas.heading': '5 Premium Types',
      'villas.sub'    : 'Innovatieve villa\'s, detailbewust en perfect uitgerust om bewoners een gezond en kwalitatief leven te bieden.',
      'villas.all'    : 'Bekijk alle villa\'s →',
      'villa.cta'     : 'Bekijk de Villa →',
      'banner.label'  : 'Gesloten & beveiligde residenties',
      'banner.heading': 'Alle AMV voorzieningen in een nog exclusievere omgeving',
      'banner.text'   : 'Zwembaden · Padel & Tennis · Spa & Hammam · 10 km fietspaden · Conciërge 24/7 · En nog veel meer.',
      'banner.cta'    : 'Bekijk voorzieningen →',
      'video.label'   : 'Videopresentatie',
      'video.heading' : 'Ontdek Atlas Mountain View',
      'video.sub'     : 'Een meeslepende tour van uw toekomstige residentie — architectuur, landschappen en levensstijl.',
      'location.label'  : 'Locatie',
      'location.heading': 'Bevoorrechte Ligging',
      'location.sub'    : 'Ongeveer 8 minuten van Boulevard Mohammed VI richting Route de l\'Ourika — een strategische positie die nabijheid van het stadscentrum, bereikbaarheid en uitzonderlijke natuur combineert.',
      'location.cta.map': '📍 Routebeschrijving',
      'location.cta.tel': '📞 Bel ons',
      'brochure.heading': 'Download de Volledige AMV Brochure',
      'brochure.sub'    : 'Gedetailleerde plannen · Beschikbaarheid · Typologieën · Oppervlakteberekening',
      'brochure.cta'    : 'Ontvangen via WhatsApp',
      'contact.section.heading': 'Vraag uw Privébrochure aan',
      'contact.section.sub'    : 'Een adviseur belt u binnen 5 minuten terug om de beschikbaarheid te presenteren en een privébezichtiging te regelen.',
      'contact.section.visits' : 'Privébezichtigingen op afspraak',
      'contact.bureau.label'   : 'Verkoopkantoor',
      'contact.wa.label'       : 'WhatsApp',
      'contact.wa.value'       : 'Reactie binnen 5 min',
      'contact.email.label'    : 'E-mail',
      'contact.name.ph'        : 'UW NAAM',
      'contact.phone.ph'       : 'UW TELEFOONNUMMER',
      'contact.msg.ph'         : 'UW BERICHT (optioneel)',
      'contact.submit'         : 'Verzenden →',
      'contact.privacy'        : 'Uw gegevens worden vertrouwelijk behandeld.',
      'cpage.eyebrow'      : 'Atlas Mountain View — Marrakech',
      'cpage.headline'     : 'Neem contact op',
      'cpage.whatsapp'     : 'WhatsApp',
      'cpage.cta'          : 'Bel me terug →',
      'cpage.brochure'     : 'Ontvang de brochure',
      'cpage.brochure.ph'  : 'UW E-MAILADRES',
      'cpage.footer.villas': 'De Villa\'s',
      'cpage.footer.legal' : 'Juridische kennisgeving',
      'cpage.footer.copy'  : 'Atlas Mountain View © 2025',
      'projets.label'  : 'Onze Villa\'s',
      'projets.heading': '5 Premium Types',
      'projets.sub'    : 'Innovatieve villa\'s, detailbewust en perfect uitgerust om bewoners een gezond en kwalitatief leven te bieden.',
      'villa.back'        : '← TERUG NAAR TYPES',
      'villa.next.label'  : 'VOLGENDE VILLA',
      'villa.svc.rooms'   : 'Suites & Kamers',
      'villa.svc.terrain' : 'Oppervlakte',
      'villa.svc.brochure': 'Brochure',
      'villa.svc.request' : 'Aanvragen',
    }
  };

  /* ── CORE ──────────────────────────────────────────────────── */
  function getLang() {
    return localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
  }

  function t(key, lang) {
    lang = lang || getLang();
    var d = T[lang] || T[DEFAULT_LANG];
    return d[key] !== undefined ? d[key] : (T[DEFAULT_LANG][key] || key);
  }

  function applyTranslations(lang) {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'), lang);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.placeholder = t(el.getAttribute('data-i18n-placeholder'), lang);
    });
    document.documentElement.lang = lang;
  }

  function updateSwitcher(lang) {
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.classList.toggle('lang-btn--active', btn.dataset.lang === lang);
      btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
    });
  }

  function setLang(lang) {
    if (LANGS.indexOf(lang) === -1) return;
    localStorage.setItem(STORAGE_KEY, lang);
    applyTranslations(lang);
    updateSwitcher(lang);
  }

  /* ── SWITCHER ──────────────────────────────────────────────── */
  function buildSwitcher() {
    document.querySelectorAll('.nav-links').forEach(function (ul) {
      var li = document.createElement('li');
      li.className = 'lang-switcher';
      li.setAttribute('aria-label', 'Language');
      li.innerHTML = LANGS.map(function (l) {
        return '<button class="lang-btn" data-lang="' + l + '" aria-pressed="false">' + l.toUpperCase() + '</button>';
      }).join('<span class="lang-sep" aria-hidden="true">·</span>');
      ul.appendChild(li);
    });

    document.addEventListener('click', function (e) {
      var btn = e.target.closest('.lang-btn');
      if (btn && btn.dataset.lang) setLang(btn.dataset.lang);
    });
  }

  /* ── INIT ──────────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    buildSwitcher();
    var lang = getLang();
    applyTranslations(lang);
    updateSwitcher(lang);
  });

  window.AMVi18n = { t: t, setLang: setLang, getLang: getLang };
})();
