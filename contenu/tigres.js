/* LES SONS DES TIGRES (page d'accueil)
   Déposez vos extraits MP3 dans le dossier sons/, puis indiquez leur nom ici.

   fichier : par exemple "cuzco-trompette.mp3". Laissez "" pour garder les petites notes d'origine.
   titre   : affiché sous les tigres pendant la lecture, par exemple "Cuzco"
   debut   : à quelle seconde du fichier commencer
   duree   : combien de secondes jouer. 0 = jusqu'à la fin du fichier

   Exemple : { fichier: "cuzco.mp3", titre: "Cuzco", debut: 12.5, duree: 8 }, */
const TIGRES = {
  trompette:     { fichier: "trompette2tomasa.m4a", titre: "Morceau à venir...", debut: 1, duree: 0 },
  caisse:        { fichier: "trompettepastime.m4a", titre: "Pastime paradise", debut: 1, duree: 0 },
  soubassophone: { fichier: "soubapastime.m4a", titre: "Pastime paradise - solo de Ruben", debut: 0, duree: 0 },
  saxo:          { fichier: "reptiliasaxo.m4a", titre: "Reptilia", debut: 0.1, duree: 0 },
  euphonium:     { fichier: "influenceurextrait.m4a", titre: "Influenceur", debut: 0, duree: 0 },
};
