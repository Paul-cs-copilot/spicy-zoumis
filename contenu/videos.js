/* LES VIDÉOS ET LES PHOTOS
   Les vidéos s'affichent dans l'ordre de la liste, la première en grand.

   Vidéo YouTube
     id      : le code placé après « watch?v= » dans son adresse
   Court extrait hébergé sur le site (moins de 10 Mo)
     fichier : nom du fichier .mp4 du dossier videos/
     image   : image d'aperçu, dans images/videos/
     cadrage : facultatif, pour une vidéo verticale. Partie visible, de "0%" (haut) à "100%" (bas) */
const VIDEOS = [
  { id: "HSWkKQM-YhQ", titre: "Le concert de départ", detail: "Avant six mois en Amérique du Sud" },
  { id: "-Se5vuesdhk", titre: "Cuzco, joué à Cuzco", detail: "Reprise de Broken Brass, au Pérou" },
  { id: "dvcnZi_quIU", titre: "Pastime Paradise", detail: "Dans une rue de Paris" },
  { fichier: "guirlandes.mp4", image: "guirlandes.webp", titre: "Sous les guirlandes", detail: "Au milieu de la foule" },
  { fichier: "marches.mp4", image: "marches.webp", cadrage: "52%", titre: "Concert de nuit", detail: "Sur les marches d'une place à Cuzco" },
];

/* fichier : nom d'un fichier du dossier images/photos/ */
const PHOTOS = [
  { fichier: "saut.webp", description: "La fanfare saute en jouant sur une place pavée" },
  { fichier: "tour-eiffel.webp", description: "En costume devant la tour Eiffel" },
  { fichier: "escalade.webp", description: "Des musiciens suspendus à un mur d'escalade" },
  { fichier: "berets.webp", description: "Le groupe en bérets rouges" },
  { fichier: "plein-air.webp", description: "Des saxophonistes jouent en plein air" },
];
