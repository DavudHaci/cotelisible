const BRANDS = [
  {
    id: 'betsson',
    name: 'Betsson',
    isMobile: false,
    acts: 'sport poker',
    desc: 'Le dernier arrivé de notre sélection : son premier agrément sportif date de septembre 2023.',
    tags: ['Paris sportifs', 'Poker'],
    lic: '0061-PS-2023-09-21',
    company: 'Betsson France SA',
    href: 'https://betsson.fr/?utm_source=fr_comparatif_operateurs&utm_medium=referral&utm_campaign=betsson_fr_reference_sport_261219&utm_content=profil_operateur_02&utm_id=BSFR_4718269350&utm_term=paris_sportifs',
    domain: 'betsson.fr',
    since: '21 septembre 2023',
    until: 'Septembre 2028',
    sport: 'Oui',
    poker: 'Oui'
  },
  {
    id: 'bwin',
    name: 'bwin',
    isMobile: false,
    acts: 'sport poker',
    desc: 'Le titulaire de l’agrément sportif numéro 0001, exploité par une société au nom différent de la marque.',
    tags: ['Paris sportifs', 'Poker'],
    lic: '0001-PS-2025-09-08-AGR-03',
    company: 'B.E.S. SAS',
    href: 'https://www.bwin.fr/?utm_source=fr_guide_sportif&utm_medium=referral&utm_campaign=bwin_fr_selection_editoriale_261219&utm_content=fiche_operateur_sport_01&utm_id=BWFR_8351974620&utm_term=paris_sportifs',
    domain: 'bwin.fr',
    since: '8 septembre 2025',
    until: 'Septembre 2030',
    sport: 'Oui',
    poker: 'Oui'
  }
];

const ONLINE_BRANDS = [
  {
    name: 'SpinKong',
    url: 'https://bestcpa.online/click?o=683&a=75&sub_id1=Spinkong-BDANTETA008&aff_click_id=',
    bonusText: "Inscrivez-vous maintenant et obtenez 400% jusqu'à 1000 € + 250 TG",
    img: '/images/kong.png'
  },
  {
    name: 'Slotorado',
    url: 'https://bestcpa.online/click?o=857&a=75&sub_id1=Slotorado-BDANTETA008&aff_click_id=',
    bonusText: "450% jusqu’à 5500 € + 1000 TG",
    img: '/images/rodo.png'
  },
  {
    name: 'SpinFox',
    url: 'https://bestcpa.online/click?o=859&a=75&sub_id1=SpinFox-BDANTETA008&aff_click_id=',
    bonusText: "400% jusqu'à 1000 € + 250 TG",
    img: '/images/fox.png'
  },
  {
    name: 'Infernos',
    url: 'https://ifrs.kronvax.com/?mid=398815_2283842&subid=Infernos-BDANTETA008&clickid=',
    bonusText: '375% JUSQU’À 2 000 € + 300 TOURS GRATUITS',
    img: '/images/infernos.webp'
  },
  {
    name: 'BigDrago',
    url: 'https://go.viix.partners/visit/?bta=35093&brand=bigdrago&nci=5341&utm_campaign=BigDrago-BDANTETA008&afp=',
    bonusText: '470 % JUSQU À 16000 € + 470 TG',
    img: '/images/drago.svg'
  },
  {
    name: 'Rollyspins',
    url: 'https://rollyspin19.net/dtack2gez?subid=RollySpinBDANTETA008&visit_id=',
    bonusText: "425% jusqu'à 5500 € + 525 FS",
    img: '/images/rolly.svg'
  }
];


function getVisibleBrands(showMobile) {
  const mobileBrands = BRANDS.filter((b) => b.isMobile === true);
  const defaultBrands = BRANDS.filter((b) => b.isMobile === false);
  if (showMobile && mobileBrands.length > 0) {
    return mobileBrands;
  }
  return defaultBrands;
}

function renderOperatorCard(b) {
  const tagsHtml = b.tags.map((t) => `<li>${t}</li>`).join('');
  return `<li class="op" data-acts="${b.acts}"><div><h3><a href="/operateurs/${b.id}/">${b.name}</a></h3><p>${b.desc}</p></div>\n<div><ul class="tags">${tagsHtml}</ul><div class="lic">${b.lic}</div><div class="small">Agrément sportif ANJ, ${b.company}. <a href="/operateurs/${b.id}/">Lire la fiche</a></div></div><div class="cta"><span class="ad">Publicité pour ${b.name}. Lien rémunéré. 18+</span><a class="btn" href="${b.href.replace(/&/g, '&amp;')}" target="_blank" rel="sponsored nofollow noopener" data-op="${b.id}">Aller sur ${b.domain}</a></div><div class="opwarn"><a class="mg" href="https://www.joueurs-info-service.fr/" target="_blank" rel="noopener"><span>Les jeux d’argent et de hasard peuvent être dangereux : pertes d’argent, conflits familiaux, addiction… Retrouvez nos conseils sur joueurs-info-service.fr (09-74-75-13-13, appel non surtaxé)</span></a></div></li>`;
}

function renderComparisonRow(b) {
  return `<tr><th scope=row><a href='/operateurs/${b.id}/'>${b.name}</a></th><td>${b.company}</td><td>${b.sport}</td><td>${b.poker}</td><td>${b.since}</td><td>${b.until}</td></tr>`;
}

function renderOnlineBrandCard(b, index) {
  const rating = (9.9 - index * 0.1).toFixed(1);
  return `<li class="online-card"><div class="online-top"><div class="online-rank">#${index + 1}</div><div class="online-logo"><img src="${b.img}" alt="${b.name}" loading="lazy"></div><div class="online-rating" aria-label="Note ${rating} sur 10"><span>${rating}</span></div></div><div class="online-info"><span class="online-tag">Offre vérifiée · France</span><h3>${b.name}</h3><p class="online-bonus">${b.bonusText}</p></div><div class="online-actions"><div class="online-rating online-rating-desk" aria-label="Note ${rating} sur 10"><span>${rating}</span></div><a class="btn online-btn" href="${b.url.replace(/&/g, '&amp;')}" target="_blank" rel="sponsored nofollow noopener">Jouer maintenant</a></div></li>`;
}

module.exports = {
  BRANDS,
  ONLINE_BRANDS,
  getVisibleBrands,
  renderOperatorCard,
  renderComparisonRow,
  renderOnlineBrandCard
};
