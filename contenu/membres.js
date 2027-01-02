/* LES MEMBRES
   Ils s'affichent dans l'ordre de cette liste : gardez les mêmes instruments côte à côte.

   instrument : laissez "" si vous ne savez pas encore, le site écrira « Instrument à préciser »
                Son dessin se place tout seul : trompette, trombone, euphonium, soubassophone,
                saxophone alto, ténor ou baryton, percussions. Deux instruments : écrivez "Trompette et Percussions"
   texte      : une ou deux phrases. Laissez "" et le site écrira « Présentation à venir »
   portrait   : nom d'un fichier du dossier images/membres/ (carré, 320 x 320 pixels).
                Laissez "" et le site affichera le logo */
const MEMBRES = [
  { prenom: "Tonino",  instrument: "Trompette",     texte: "Grand manitou, nous sommes tous à sa disposition et il sait être un peu sévère... Heureusement qu'on le lui demande...", portrait: "toninoportrait.webp" },
  { prenom: "Mathieu", instrument: "Trompette",     texte: "Homme à tout faire, il fait pas grand chose mais il le fait bien.", portrait: "mathieuportrait.webp" },
  { prenom: "Paul",    instrument: "Trompette",     texte: "", portrait: "paulportrait.webp" },
  { prenom: "Erwan",   instrument: "Trompette",     texte: "Il a la magie dans les doigts, et dans les cartes.", portrait: "erwanportrait.webp" },
  { prenom: "Estelle",   instrument: "Trompette",     texte: "", portrait: "" },
  { prenom: "Emily",   instrument: "Trombone",      texte: "", portrait: "emilyportrait.webp" },
  { prenom: "Arthur",  instrument: "Trombone",              texte: "", portrait: "arthurportrait.webp" },
  { prenom: "Capu",    instrument: "Euphonium",     texte: "", portrait: "capucineportrait.webp" },
  { prenom: "Ruben",   instrument: "Soubassophone", texte: "Explorateur sensoriel", portrait: "rubenportrait.webp" },
  { prenom: "Pierre",  instrument: "Saxophone alto",     texte: "", portrait: "pierrecportrait.webp" },
  { prenom: "Ariane",  instrument: "Saxophone alto",     texte: "", portrait: "arianeportrait.webp" },
  { prenom: "Pierre", instrument: "Saxophone alto",   texte: "", portrait: "pierrepportrait.webp" },
  { prenom: "Célestine", instrument: "Saxophone alto",   texte: "", portrait: "" },
  { prenom: "Léo",     instrument: "Saxophone baryton",     texte: "", portrait: "leoportrait.webp" },
  { prenom: "Dionis",  instrument: "Saxophone ténor",              texte: "", portrait: "dionisportrait.webp" },
  { prenom: "Mehdi", instrument: "Saxophone ténor",     texte: "", portrait: "" },
  { prenom: "Martin",  instrument: "Saxophone ténor et Percussions",     texte: "Sex symbol du groupe, il lead par son déhanché. Âmes sensibles, s'abstenir", portrait: "martinportrait.webp" },
  { prenom: "Hélène",  instrument: "Percussions",   texte: "", portrait: "helene.webp" },
];
