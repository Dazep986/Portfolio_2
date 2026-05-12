## Portfolio V02

[![en](https://img.shields.io/badge/lang-en-blue.svg)](https://github.com/Dazep986/Portfolio_2/blob/public_main/README.md)

![Image du portfolio](https://github.com/Dazep986/Portfolio_2/blob/public_main/assets/Portfolio.jpeg)

[![Voir le site](https://img.shields.io/badge/[_Voir_le_site_]-grey?style=flat-square)](https://allanpinot.kesug.com/)

Portfolio interactif expérimental data-driven, utilisant Vue 3 et p5.js.  
Système de rendu personnalisé, architecture pilotée par JSON et système de traduction fait main.

## Stack technique

- Vue 3
- p5.js
- TailwindCSS
- TypeScript
- Pinia
- Vue Router V4

## Bibliothèques :

- [P5.js](https://github.com/processing/p5.js)
- [Poline](https://github.com/meodai/poline)
- [Color-convert](https://github.com/Qix-/color-convert)
- [EmailJS](https://www.npmjs.com/package/@emailjs/browser)

## Décisions techniques clés

- Architecture pilotée par les données
- Architecture de projets basée sur JSON personnalisé
- Système de traduction
- Formulaire de contact EmailJS avec honeypot anti-spam
- Architecture entièrement statique (sans backend)
- Génération des url automatique pour les images
- Génération de palettes de couleurs pilotée par les données

## Installation du projet

_Ce projet nécessite Vue 3._

### Exécuter les commandes suivantes pour récupérer les dépendances du projet :

```
npm install
```

### Compiler et recharger automatiquement pour le développement

```
npm run dev
```

## Choix techniques

### Système de traduction

Système de localisation léger personnalisé conçu pour s’intégrer directement à la structure des données du projet.

J’ai d’abord envisagé d’utiliser la bibliothèque i18n. Cependant, comme je dois gérer des projets enregistrés dans un fichier JSON, il m’a semblé plus simple de gérer toutes les traductions dans ce même fichier plutôt que d’utiliser des clefs partout dans le projet. J’ai donc construit mon propre système de traduction pour mieux correspondre à la structure du projet souhaitée.

### Formulaire de contact

Le formulaire de contact m’envoie directement un e-mail afin de pouvoir être notifié plus rapidement.
Le choix de la bibliothèque EmailJS permettait une mise en place plus simple qu’une stack plus complexe qui aurait nécessité un backend pour gérer la clé d'accès.

J’ai ajouté un système "honeypot" pour empêcher le spam des bots pour le moment, dans l’éventualité d’ajouter une vérification captcha si le trafic augmente.

### Structure des données du projet

J’ai fait le choix d'une structure statique **basée sur du JSON** pour les données de mes **projets**.
J’ai construit des **composants** préfabriqués pour intégrer dans les fenêtres des projets (comme les tags, descriptions, images, liens) ainsi qu’un **objet content** pouvant accepter du _HTML prêt à être rendu_ ou un _lien vers un composant spécifique au projet_.

Le choix des composants dans la page de contenu permet de simplifier la logique, de réutiliser les composants entre les projets, de faciliter la syntaxe et d’utiliser des outils de développement comme Tailwind, Prettier ou ESLint pour construire les pages projets. Je voulais une architecture flexible capable de s’adapter aux besoins de chaque projet.

### Absence de backend

Le portfolio précédent que j’avais réalisé utilisait un backend PHP avec une page pour ajouter des projets, un système d’authentification et un accès administrateur pour voir les messages.

**Pourquoi ne pas avoir conservé cette approche ?**

Je voulais que le portfolio soit flexible dans la gestion des projets. Je les écris directement en format JSON, ce qui facilite la traduction et m’évite de devoir modifier toute l’architecture juste pour ajouter un nouveau type de données. Ça favorise la maintenabilité, les itérations sur le portfolio et le déploiement. Avec cette architecture, je peux facilement ajouter de nouvelles structures de projets.
