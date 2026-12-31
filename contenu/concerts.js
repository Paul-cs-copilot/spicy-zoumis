/* LES CONCERTS
   Ajoutez une date : copiez un bloc { ... }, collez-le dans la liste, modifiez-le.
   L'ordre n'a pas d'importance. Le site trie tout seul et range les dates passées
   dans « concerts passés ».

   date    : année-mois-jour, par exemple "2027-06-21"
   heure   : "20h", ou "" si elle n'est pas connue
   lien    : adresse d'une billetterie ou d'un événement, facultatif
   affiche : nom d'un fichier du dossier images/, facultatif */
const CONCERTS = [
  { date: "2026-12-17", heure: "18h30", titre: "Marché de Noël de la mairie du 17e", lieu: "Place Richard Baret, Paris 17e" },
  { date: "2026-11-27", heure: "19h30", titre: "Illuminations de Noël", lieu: "Rue de Lévis, Paris 17e" },
  { date: "2026-11-21", heure: "20h", titre: "Concert à l'Alliance 3", lieu: "112 avenue Jean Jaurès, Paris 19e" },
  { date: "2026-10-10", heure: "20h", titre: "De retour en France !", lieu: "Alliance 3, Paris 19e", affiche: "affiche-retour.webp" },
  { date: "2026-07-14", heure: "19h30", titre: "Noche francesa", lieu: "La Bo'm, Cuzco, Pérou" },
  { date: "2026-02-07", heure: "20h", titre: "Concert de départ", lieu: "Punk Paradise, Paris 11e", affiche: "affiche-depart.webp" },
  { date: "2025-03-16", heure: "", titre: "Festifanfare 2025", lieu: "Gif-sur-Yvette" },
  { date: "2025-01-16", heure: "", titre: "La Jungle Urbaine", lieu: "Paris" },
  { date: "2024-10-26", heure: "", titre: "Marathon de Chablis", lieu: "Chablis" },
];
