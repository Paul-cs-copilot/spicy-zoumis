/* LE RÉPERTOIRE
   Ajoutez un morceau : copiez une ligne { ... }, collez-la dans la liste, modifiez-la.
   Le site range tout seul les morceaux par style, dans l'ordre de STYLES.

   style   : "Pop", "Variété" ou "Brass band", écrit exactement comme dans STYLES
   artiste : laissez "" si vous ne savez pas, rien ne s'affichera */
const STYLES = ["Pop", "Variété", "Brass band"];

const MORCEAUX = [
  /* Pop */
  { style: "Pop", titre: "Bad Romance", artiste: "Lady Gaga" },
  { style: "Pop", titre: "Bad Guy", artiste: "Billie Eilish" },
  { style: "Pop", titre: "Crazy in Love", artiste: "Beyoncé et Jay-Z" },
  { style: "Pop", titre: "Hot Stuff", artiste: "Donna Summer" },
  { style: "Pop", titre: "Danza Kuduro / Dragostea din tei / Take On Me (medley)", artiste: "Don Omar et Lucenzo / O-Zone / a-ha" },
  { style: "Pop", titre: "Kids", artiste: "MGMT" },
  { style: "Pop", titre: "Can't Take My Eyes Off You", artiste: "Frankie Valli" },
  { style: "Pop", titre: "High Hopes / Pompeii (medley)", artiste: "Panic! at the Disco / Bastille" },
  { style: "Pop", titre: "Señorita / Let's Get It Started (medley)", artiste: "Shawn Mendes et Camila Cabello / The Black Eyed Peas" },
  { style: "Pop", titre: "Moves Like Jagger", artiste: "Maroon 5 et Christina Aguilera" },
  { style: "Pop", titre: "Reptilia", artiste: "The Strokes" },
  { style: "Pop", titre: "Basket Case", artiste: "Green Day" },
  { style: "Pop", titre: "Lone Digger", artiste: "Caravan Palace" },
  { style: "Pop", titre: "Aerodynamic", artiste: "Daft Punk" },
  { style: "Pop", titre: "Influenceur", artiste: "Ascendant Vierge" },
  { style: "Pop", titre: "Soul Finger", artiste: "The Bar-Kays" },
  { style: "Pop", titre: "California Dreamin'", artiste: "The Mamas & The Papas" },
  { style: "Pop", titre: "Pony", artiste: "Deluxe" },  
  { style: "Pop", titre: "Don't Stop Me Now", artiste: "Queen" },
  { style: "Pop", titre: "Thrift Shop", artiste: "Macklemore & Ryan Lewis" },
  { style: "Pop", titre: "Rasputin", artiste: "Boney M." },
  { style: "Pop", titre: "Sweet Dreams", artiste: "Eurythmics" },

  /* Variété : chanson française, latino, fête */
  { style: "Variété", titre: "Dans les yeux d'Émilie", artiste: "Joe Dassin" },
  { style: "Variété", titre: "Bella", artiste: "Maître Gims" },
  { style: "Variété", titre: "Ma chérie / Chatroulette (medley)", artiste: "DJ Antoine / Max Boublil" },
  { style: "Variété", titre: "La Tournée du patron", artiste: "Sébastien Patoche" },
  { style: "Variété", titre: "Peña Baiona", artiste: "Chœurs de l'Aviron" },
  { style: "Variété", titre: "La vida es un carnaval", artiste: "Celia Cruz" },
  { style: "Variété", titre: "La dueña del swing", artiste: "Los Hermanos Rosario" },
  { style: "Variété", titre: "Speed Date Car", artiste: "Ludovic Bource" },
  { style: "Variété", titre: "Poupée de cire, poupée de son", artiste: "France Gall" },

  /* Brass band : cuivres de La Nouvelle-Orléans, des Balkans et d'ailleurs */
  { style: "Brass band", titre: "Brooklyn", artiste: "Youngblood Brass Band" },
  { style: "Brass band", titre: "Crescent City", artiste: "Youngblood Brass Band" },
  { style: "Brass band", titre: "Round One", artiste: "Youngblood Brass Band" },
  { style: "Brass band", titre: "Newblood", artiste: "Youngblood Brass Band" },
  { style: "Brass band", titre: "Pastime Paradise", artiste: "Stevie Wonder/Arr. Youngblood Brass Band" },
  { style: "Brass band", titre: "Diesel", artiste: "Gallowstreet" },
  { style: "Brass band", titre: "Cuzco", artiste: "Broken Brass" },
  { style: "Brass band", titre: "Backatown", artiste: "Trombone Shorty" },
  { style: "Brass band", titre: "Gibbous", artiste: "Hypnotic Brass Ensemble" },
  { style: "Brass band", titre: "Move your body", artiste: "Rebirth Brass Band" },
  { style: "Brass band", titre: "Do watcha wanna", artiste: "Rebirth Brass Band" },
  { style: "Brass band", titre: "Peas", artiste: "Broken Brass" },
  { style: "Brass band", titre: "Black Cat White Cat / Pit Bull", artiste: "No Smoking Orchestra" },
];
