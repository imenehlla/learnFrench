# Petit Cahier de Français

Petit site pour apprendre le français : des leçons, l'audio de chaque phrase, la prononciation, une recherche et un quiz.

## Les fichiers

| Fichier | À quoi il sert |
|---|---|
| `lessons.js` | **Tes leçons.** C'est le seul fichier à modifier chaque semaine. |
| `audio/` | Tes vocaux (mp3 ou m4a, de préférence). |
| `index.html` | La structure de la page. |
| `style.css` | Les couleurs, les polices et la mise en page. |
| `app.js` | Le fonctionnement : lecture audio, recherche, quiz, cœurs. |
| `sw.js`, `manifest.json`, `icons/` | Ce qui en fait une appli qui marche sans connexion. Normalement, tu n'y touches pas. |

## Voir le site sur ton ordinateur
Double-clique sur `index.html`. Dans VS Code, tu peux aussi installer l'extension **Live Server**, faire un clic droit sur `index.html`, puis choisir « Open with Live Server » : la page se recharge toute seule à chaque modification.

## Ajouter une phrase avec ton vocal
1. Mets ton fichier dans le dossier `audio/`, par exemple `audio/bonjour.m4a`.
2. Dans `lessons.js`, ajoute la phrase avec le chemin du fichier :
   ```js
   {"id": "p13", "fr": "Bonne soirée !", "en": "Have a nice evening!", "say": "bon swa-RAY", "audio": "audio/bonne-soiree.m4a"},
   ```
Sans `audio`, c'est la voix de l'ordinateur qui lit la phrase.
Évite le format .opus des vocaux WhatsApp : il ne se lit pas toujours sur iPhone.

## Mettre le site en ligne gratuitement
**GitHub Pages** : dans ton dépôt GitHub, va dans Settings → Pages → Source « Deploy from a branch » → branche `main`, dossier `/ (root)`. Le site sera disponible à l'adresse `https://<ton-pseudo>.github.io/learnFrench/`.

## L'appli sur son téléphone
1. Elle ouvre le lien du site une fois, avec du réseau.
2. Android (Chrome) : menu ⋮ puis « Ajouter à l'écran d'accueil ». iPhone (Safari) : bouton Partager, puis « Sur l'écran d'accueil ».
3. L'icône « French » apparaît. Ensuite tout marche sans connexion, et les nouvelles leçons arrivent toutes seules quand elle a du réseau.
