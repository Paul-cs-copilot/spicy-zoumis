# Site des Spicy Zoumis

Ouvrez `index.html` dans un navigateur pour voir le site. YouTube peut refuser de lire les vidéos tant que le site n'est pas en ligne, c'est normal. Il n'y a rien à installer : c'est du HTML, du CSS et du JavaScript simples.

## Je veux changer…

| Quoi | Où |
| --- | --- |
| Une date de concert, une affiche | `contenu/concerts.js` |
| Un membre, son instrument, son texte | `contenu/membres.js` |
| Le son d'un tigre | `contenu/tigres.js`, avec un MP3 dans `sons/` |
| Une vidéo YouTube, une photo | `contenu/videos.js` |
| Un court extrait vidéo | `contenu/videos.js`, avec un MP4 dans `videos/` et son aperçu dans `images/videos/` |
| Une formule, un prix | `contenu/formules.js` |
| Un morceau du répertoire | `contenu/morceaux.js` |
| Une question fréquente | `contenu/questions.js` |
| Les textes d'accueil, du groupe, du voyage | `index.html` |
| Les couleurs, les polices | `css/style.css`, partie 1 « Réglages » |
| L'adresse e-mail | `index.html` (3 endroits), `mentions-legales.html` et `js/interactions.js`, ligne 3 |

Chaque fichier de `contenu/` commence par un mode d'emploi. Deux règles :

- gardez les guillemets autour des textes et la virgule à la fin de chaque ligne ;
- si une section devient vide après une modification, il manque sûrement un guillemet ou une virgule dans le dernier fichier modifié.

Les concerts passent tout seuls dans « concerts passés » le lendemain de leur date.

## Modifier le site depuis GitHub

Pour une date, un membre ou un morceau, tout se fait dans le navigateur :

1. ouvrez le fichier, par exemple `contenu/concerts.js`, et cliquez sur le crayon ;
2. faites votre changement ;
3. cliquez sur « Commit changes », décrivez-le en quelques mots (« Ajout du concert du 21 juin ») et validez.

Pour une image : ouvrez `images/photos/` (ou un autre dossier de `images/`), puis « Add file » et « Upload files ».

Une erreur ? Ouvrez l'historique du fichier (« History ») : toutes les anciennes versions y sont, rien n'est perdu.

Prévenez les autres avant un gros changement, pour ne pas modifier le même fichier en même temps. Ne mettez jamais de mot de passe ici.

## Organisation

- `index.html` : la page, section par section
- `contenu/` : ce qui change souvent
- `css/style.css` : l'apparence, avec un sommaire en haut
- `js/affichage.js` : place les contenus dans la page
- `js/interactions.js` : menu, vidéos, sons des tigres, formulaire
- `images/` : dessins, affiches, portraits et photos
- `sons/` : les extraits joués par les tigres
- `videos/` : les courts extraits vidéo (les longues vidéos restent sur YouTube)
- `polices/` : les trois polices du site, déclarées dans `css/polices.css`

## Ajouter une image

Utilisez des fichiers `.webp` ou `.jpg` de moins de 400 Ko, sans espace ni accent dans le nom. Les portraits sont des carrés de 320 pixels. Les photos de la galerie sont affichées en bandeau, trois fois plus larges que hautes.

## Ajouter un extrait vidéo

Utilisez un `.mp4` de moins de 10 Mo, sans espace ni accent dans le nom. Renommer un `.MOV` d'iPhone ne suffit pas toujours : exportez-le en MP4 (H.264) pour qu'il soit lu partout. L'aperçu est une capture de la vidéo, en 16/9. Au-delà d'une minute, préférez YouTube.

## Mise en ligne

1. Compléter l'éditeur dans `mentions-legales.html`.
2. Compléter les instruments et les textes dans `contenu/membres.js`.

Le site est publié par GitHub Pages à l'adresse https://paul-cs-copilot.github.io/spicy-zoumis/ et se met à jour à chaque changement dans `main`.

Avec un nom de domaine, changez le début des adresses `og:url` et `og:image` dans `index.html` : elles servent à l'aperçu quand on partage le lien.
