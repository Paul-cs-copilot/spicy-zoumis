/* INTERACTIONS : menu, affiches en grand, vidéos, tigres musiciens, formulaire. */

const EMAIL = "spicyzoumis@gmail.com";

/* ---------- Menu sur mobile ---------- */
const boutonMenu = document.querySelector(".menu-bouton");
const liensMenu = document.getElementById("menu-liens");
const ouvrirMenu = (ouvert) => {
  liensMenu.classList.toggle("ouvert", ouvert);
  boutonMenu.setAttribute("aria-expanded", ouvert);
};
boutonMenu.addEventListener("click", () => ouvrirMenu(!liensMenu.classList.contains("ouvert")));
liensMenu.addEventListener("click", () => ouvrirMenu(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && liensMenu.classList.contains("ouvert")) { ouvrirMenu(false); boutonMenu.focus(); }
});

/* ---------- Affiches en grand ---------- */
const fenetre = document.getElementById("agrandie");
document.getElementById("affiches").addEventListener("click", (e) => {
  const image = e.target.closest("button")?.querySelector("img");
  if (!image) return;
  const grande = fenetre.querySelector("img");
  grande.src = image.src;
  grande.alt = image.alt;
  fenetre.showModal();
});
fenetre.addEventListener("click", () => fenetre.close());

/* ---------- Vidéos : rien n'est chargé avant le clic ---------- */
const listeVideos = document.getElementById("liste-videos");

const lecteurYoutube = (id) => {
  const lecteur = document.createElement("iframe");
  lecteur.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`;
  lecteur.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  lecteur.referrerPolicy = "strict-origin-when-cross-origin";
  return lecteur;
};
const lecteurFichier = (fichier, cadrage) => {
  const lecteur = document.createElement("video");
  lecteur.src = `videos/${encodeURIComponent(fichier)}`;
  lecteur.controls = true;
  lecteur.autoplay = true;
  lecteur.playsInline = true;          // sur iPhone, lit la vidéo dans la page
  lecteur.style.objectPosition = `50% ${cadrage}`;
  return lecteur;
};
const arreterVideos = (sauf) => listeVideos.querySelectorAll("video").forEach((v) => v !== sauf && v.pause());

listeVideos.addEventListener("click", (e) => {
  const bouton = e.target.closest("button");
  if (!bouton) return;
  const { video, fichier, cadrage } = bouton.dataset;
  const lecteur = fichier ? lecteurFichier(fichier, cadrage) : lecteurYoutube(video);
  lecteur.title = bouton.getAttribute("aria-label");
  arreterVideos();
  arreterExtrait();
  bouton.replaceWith(lecteur);
  lecteur.focus();
});
// Une vidéo relancée coupe les autres vidéos du site et le tigre en cours.
listeVideos.addEventListener("play", (e) => { arreterVideos(e.target); arreterExtrait(); }, true);

/* ---------- Les tigres jouent quand on les touche ----------
   Chaque tigre joue l'extrait choisi dans contenu/tigres.js. Sans extrait, le navigateur
   fabrique quelques notes. */
let audio;
const PHRASES = {                      // fréquences en hertz, jouées à la suite
  trompette: [466, 587, 698],
  saxo: [349, 415, 466],
  euphonium: [233, 294, 349],
  soubassophone: [58, 87, 117],
};
const jouerNote = (frequence, debut) => {
  const source = audio.createOscillator();
  const filtre = audio.createBiquadFilter();
  const volume = audio.createGain();
  source.type = "sawtooth";
  source.frequency.value = frequence;
  filtre.type = "lowpass";
  filtre.frequency.setValueAtTime(frequence * 2, debut);
  filtre.frequency.linearRampToValueAtTime(frequence * 6, debut + 0.06);
  volume.gain.setValueAtTime(0, debut);
  volume.gain.linearRampToValueAtTime(0.16, debut + 0.03);
  volume.gain.exponentialRampToValueAtTime(0.001, debut + 0.24);
  source.connect(filtre).connect(volume).connect(audio.destination);
  source.start(debut);
  source.stop(debut + 0.25);
};
const frapperCaisse = (debut) => {
  const duree = 0.12;
  const bruit = audio.createBuffer(1, audio.sampleRate * duree, audio.sampleRate);
  const donnees = bruit.getChannelData(0);
  for (let i = 0; i < donnees.length; i++) donnees[i] = (Math.random() * 2 - 1) * (1 - i / donnees.length) ** 2;
  const source = audio.createBufferSource();
  const volume = audio.createGain();
  volume.gain.value = 0.25;
  source.buffer = bruit;
  source.connect(volume).connect(audio.destination);
  source.start(debut);
};
const jouerPetitesNotes = (tigre) => {
  audio ??= new AudioContext();
  audio.resume();
  const debut = audio.currentTime + 0.02;
  if (tigre.dataset.son === "caisse") [0, 0.12, 0.24, 0.42].forEach((t) => frapperCaisse(debut + t));
  else PHRASES[tigre.dataset.son].forEach((f, i) => jouerNote(f, debut + i * 0.14));
  tigre.classList.remove("joue");
  void tigre.offsetWidth;              // relance l'animation si on clique plusieurs fois
  tigre.classList.add("joue");
};

// Un seul extrait à la fois : un même lecteur sert à tous les tigres.
const lecteurSon = new Audio();
const astuce = document.querySelector(".astuce");
const texteAstuce = astuce.textContent;
let tigreEnCours = null;
let finExtrait = Infinity;

const arreterExtrait = () => {
  lecteurSon.pause();
  tigreEnCours?.classList.remove("danse");
  tigreEnCours = null;
  astuce.textContent = texteAstuce;
};
const jouerExtrait = async (tigre, son) => {
  tigreEnCours = tigre;
  tigre.classList.add("danse");
  if (son.titre) astuce.textContent = `♪ ${son.titre}`;
  const debut = son.debut || 0;
  finExtrait = son.duree ? debut + son.duree : Infinity;
  lecteurSon.src = `sons/${encodeURIComponent(son.fichier)}#t=${debut}`;
  try {
    await lecteurSon.play();
  } catch (erreur) {
    if (erreur.name === "AbortError" || tigreEnCours !== tigre) return;  // un autre tigre a pris la suite
    console.warn(`Extrait illisible : sons/${son.fichier}`, erreur);
    arreterExtrait();
    jouerPetitesNotes(tigre);
  }
};
lecteurSon.addEventListener("ended", arreterExtrait);
lecteurSon.addEventListener("timeupdate", () => {
  if (tigreEnCours && lecteurSon.currentTime >= finExtrait) arreterExtrait();
});

document.querySelectorAll(".tigre").forEach((tigre) => {
  tigre.addEventListener("click", () => {
    const son = TIGRES[tigre.dataset.son];
    const dejaEnCours = tigreEnCours === tigre;
    arreterExtrait();
    arreterVideos();
    if (dejaEnCours) return;           // un deuxième clic arrête la musique
    if (son?.fichier) jouerExtrait(tigre, son);
    else jouerPetitesNotes(tigre);
  });
  tigre.addEventListener("animationend", () => tigre.classList.remove("joue"));
});

/* ---------- Formulaire : prépare un e-mail dans la messagerie du visiteur ---------- */
const formulaire = document.getElementById("formulaire");
const suite = document.getElementById("apres-envoi");

document.getElementById("liste-formules").addEventListener("click", (e) => {
  const lien = e.target.closest("[data-formule]");
  if (lien) formulaire.formule.value = lien.dataset.formule;
});

formulaire.addEventListener("submit", (e) => {
  e.preventDefault();
  const champ = Object.fromEntries(new FormData(formulaire));
  const date = champ.date ? champ.date.split("-").reverse().join("/") : "à définir";
  const sujet = `Demande de devis : ${champ.evenement}, ${date}`;
  const texte = [
    "Bonjour les Zoumis,", "", champ.message, "",
    `Événement : ${champ.evenement}`, `Formule : ${champ.formule}`,
    `Fixe ou déambulation : ${champ.configuration}`,
    `Date : ${date}`, `Lieu : ${champ.lieu || "à définir"}`, "", champ.nom,
  ].join("\n");

  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(texte.replace(/\n/g, "\r\n"))}`;

  suite.innerHTML = `<p><strong>Votre messagerie doit s'ouvrir : il reste à appuyer sur Envoyer.</strong><br>
    Rien ne s'ouvre ? Copiez le message et envoyez-le à ${EMAIL}.</p>
    <button class="bouton bouton-clair" type="button">Copier le message</button>`;
  suite.querySelector("button").addEventListener("click", async (clic) => {
    try {
      await navigator.clipboard.writeText(texte);
      clic.target.textContent = "Message copié";
    } catch {
      clic.target.textContent = "Copie impossible";
    }
  });
});
