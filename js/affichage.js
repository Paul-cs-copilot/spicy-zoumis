/* AFFICHAGE : place les contenus du dossier contenu/ dans la page.
   Pour changer une date, un membre ou un morceau, modifiez contenu/, pas ce fichier. */

// Raccourci : écrit une liste dans l'élément qui porte cet identifiant.
const remplir = (id, liste, modele) => {
  document.getElementById(id).innerHTML = liste.map(modele).join("");
};

// Protège les caractères spéciaux (& < > ") pour qu'un texte ne casse jamais la page.
const propre = (texte) =>
  String(texte ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/* ---------- Concerts ---------- */
const enDate = (texte) => {
  const [annee, mois, jour] = texte.split("-").map(Number);
  return new Date(annee, mois - 1, jour);
};
const aujourdhui = new Date();
aujourdhui.setHours(0, 0, 0, 0);

const aVenir = CONCERTS.filter((c) => enDate(c.date) >= aujourdhui).sort((a, b) => enDate(a.date) - enDate(b.date));
const passes = CONCERTS.filter((c) => enDate(c.date) < aujourdhui).sort((a, b) => enDate(b.date) - enDate(a.date));

const ligneConcert = (c) => {
  const date = enDate(c.date);
  const titre = c.lien ? `<a href="${propre(c.lien)}">${propre(c.titre)}</a>` : propre(c.titre);
  return `<li>
    <time datetime="${propre(c.date)}">${date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}<small>${date.getFullYear()}</small></time>
    <div><strong>${titre}</strong>${propre(c.lieu)}</div>
    <span class="heure">${propre(c.heure)}</span>
  </li>`;
};

remplir("concerts-a-venir", aVenir, ligneConcert);
remplir("concerts-passes", passes, ligneConcert);

if (aVenir.length === 0) {
  document.getElementById("concerts-a-venir").innerHTML = `<li class="vide">
    <strong>Les prochaines dates arrivent bientôt</strong>
    Suivez <a href="https://www.instagram.com/spicyzoumis/">@spicyzoumis</a> pour ne rien rater, ou <a href="#contact">invitez-nous chez vous</a>.
  </li>`;
}

remplir("affiches", [...aVenir, ...passes].filter((c) => c.affiche).slice(0, 2), (c) =>
  `<button type="button"><img src="images/${propre(c.affiche)}" alt="Affiche : ${propre(c.titre)}, ${propre(c.lieu)}" width="905" height="1280" loading="lazy"></button>`);

/* ---------- Le groupe ---------- */
// Dessin de chaque instrument : le premier mot trouvé dans son nom donne le fichier de images/instruments/.
const DESSINS = [
  ["trompette", "trompette"],
  ["trombone", "trombone"],
  ["euphonium", "euphonium"],
  ["soubassophone", "soubassophone"],
  ["baryton", "saxophone-baryton"],
  ["ténor", "saxophone-tenor"],
  ["saxophone", "saxophone-alto"],
  ["percussion", "percussions"],
  ["caisse", "percussions"],
];

// Une ligne par instrument : « Saxophone ténor et Percussions » donne deux dessins.
const lignesInstruments = (texte) => (texte || "Instrument à préciser").split(" et ").map((nom) => {
  const dessin = DESSINS.find(([mot]) => nom.toLowerCase().includes(mot));
  return `<p class="instrument">${dessin ? `<img src="images/instruments/${dessin[1]}.svg" alt="" width="120" height="120" loading="lazy">` : ""}<span>${propre(nom)}</span></p>`;
}).join("");

remplir("membres", MEMBRES, (m) => `<li>
  <img class="portrait" src="images/${m.portrait ? `membres/${propre(m.portrait)}` : "logo.webp"}" alt="${m.portrait ? `Portrait : ${propre(m.prenom)}` : ""}" width="320" height="320" loading="lazy">
  <h3>${propre(m.prenom)}</h3>
  ${lignesInstruments(m.instrument)}
  <p class="bio">${propre(m.texte || "Présentation à venir")}</p>
</li>`);

/* ---------- Vidéos et photos ---------- */
remplir("liste-videos", VIDEOS, (v) => `<article class="video">
  <div class="cadre"><button type="button" ${v.fichier
    ? `data-fichier="${propre(v.fichier)}" data-cadrage="${propre(v.cadrage || "50%")}"`
    : `data-video="${propre(v.id)}"`} aria-label="Lire la vidéo : ${propre(v.titre)}">
    <img src="${v.fichier ? `images/videos/${propre(v.image)}` : `https://i.ytimg.com/vi/${propre(v.id)}/hqdefault.jpg`}" alt="" loading="lazy">
  </button></div>
  <h3>${propre(v.titre)}</h3>
  <p>${propre(v.detail)}</p>
</article>`);

remplir("photos", PHOTOS, (p) =>
  `<img src="images/photos/${propre(p.fichier)}" alt="${propre(p.description)}" loading="lazy">`);

/* ---------- Formules ---------- */
remplir("liste-formules", FORMULES, (f) => `<article class="ticket">
  <h3>${propre(f.nom)}</h3>
  <p class="resume">${propre(f.resume)}</p>
  <p>${propre(f.texte)}</p>
  <ul>${f.points.map((p) => `<li>${propre(p)}</li>`).join("")}</ul>
  <div class="bas"><p class="prix">${propre(f.prix)}</p><a class="bouton" href="#contact" data-formule="${propre(f.nom)}">Demander un devis</a></div>
</article>`);
document.getElementById("formule").innerHTML += FORMULES.map((f) => `<option>${propre(f.nom)}</option>`).join("");

/* ---------- Répertoire et questions ---------- */
remplir("morceaux", STYLES, (style) => `<h3 class="style-musical">${propre(style)}</h3>
<ul class="morceaux">${MORCEAUX.filter((m) => m.style === style).map((m) =>
  `<li><strong>${propre(m.titre)}</strong><span>${propre(m.artiste)}</span></li>`).join("")}</ul>`);
remplir("questions", QUESTIONS, (q) => `<details><summary>${propre(q.question)}</summary><p>${propre(q.reponse)}</p></details>`);
