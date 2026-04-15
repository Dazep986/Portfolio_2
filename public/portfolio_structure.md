Le site étant inaccessible sans javascript, voici une version compilée de toutes les données du portfolio, nettoyées et formatées pour être facilement ingérées par un LLM.


# PORTFOLIO DATASET


## CATEGORY: Interaction et UI

Les planètes de ce système représentent les projets d'animation 2D/3D, incluant des courts métrages, des animations web et des effets visuels.

## PROJECT: Portfolio interactif

slug: portfolio
date: 2026

DESCRIPTION:
Je vous partage ici quelques détails techniques sur la conception de ce portfolio. Le code complet est disponible sur github.

STACK:
- Vue 3
- Vue Router V4
- P5.js
- TailwindCSS
- TypeScript
- Pinia

LIBRARIES:
- P5.js | https://github.com/processing/p5.js
- Poline | https://github.com/meodai/poline
- Color-convert | https://github.com/Qix-/color-convert
- EmailJS | https://www.npmjs.com/package/@emailjs/browser
- Highlightjs | https://highlightjs.org/
- Vue3 Compare Image | https://vue3-compare-image.vercel.app/

MAIN CONTENT:

En bref
**Portfolio interactif expérimental data-driven**, utilisant Vue 3 et p5.js.
Système de rendu personnalisé, **architecture pilotée par JSON** et **système de traduction fait main
Décisions techniques clés
- Système de fenêtres et docking gérées par store 
- **Architecture pilotée par les données** 
- Architecture de projets basée sur JSON personnalisé 
 - **Système de traduction** 
- Formulaire de contact EmailJS avec **honeypot anti-spam** 
- **Architecture entièrement statique** (sans backend) 
- Génération des URL automatique pour les images 
- **Génération de palettes de couleurs pilotée par les données**
Choix techniques
Système de traduction
**Système de localisation léger personnalisé** conçu pour s’intégrer directement à la structure des données du projet.
J’ai d’abord envisagé d’utiliser la bibliothèque i18n. Cependant, comme je dois gérer des projets enregistrés dans un fichier JSON, il m’a semblé plus simple de gérer toutes les traductions dans ce même fichier plutôt que d’utiliser des clefs partout dans le projet.
J’ai donc construit **mon propre système de traduction** pour mieux correspondre à la structure du projet souhaitée.
Formulaire de contact
Le formulaire de contact m’envoie directement un e-mail afin de pouvoir être notifié plus rapidement.
Le choix de la bibliothèque EmailJS permettait une mise en place **plus simple qu’une stack avec backend**.
J’ai ajouté un système **"honeypot"** pour empêcher le spam des bots pour le moment, dans l’éventualité d’ajouter une vérification captcha si le trafic augmente.
Structure des données du projet
J’ai fait le choix d'une **structure statique basée sur du JSON** pour les données de mes projets.
J’ai construit des **composants préfabriqués** pour intégrer dans les fenêtres des projets (comme les tags, descriptions, images, liens) ainsi qu’un objet content pouvant accepter du HTML prêt à être rendu ou un lien vers un composant spécifique au projet.
Le choix des composants dans la page de contenu permet de **simplifier la logique**, de **réutiliser les composants** entre les projets, de **faciliter la syntaxe** et d’utiliser des outils comme Tailwind, Prettier ou ESLint.
Je voulais une **architecture flexible** capable de s’adapter aux besoins de chaque projet.
Absence de backend
Le portfolio précédent que j’avais réalisé utilisait un backend PHP avec une page pour ajouter des projets, un système d’authentification et un accès administrateur pour voir les messages.
**Pourquoi ne pas avoir conservé cette approche ?**
Je voulais que le portfolio soit **flexible dans la gestion des projets**. Je les écris directement en format JSON, ce qui facilite la traduction et m’évite de devoir modifier toute l’architecture juste pour ajouter un nouveau type de données.
Ça favorise la **maintenabilité**, les **itérations rapides** et le **déploiement**.
Avec cette architecture, je peux facilement **ajouter de nouvelles structures de projets**.
Analyseur de performance temps réel
Ce module que j'ai développé permet de surveiller la performance du portfolio en temps réel dans le but d'adapter les graphismes. Il mesure le temps de rendu lissé sur plusieurs frames et ajuste dynamiquement la qualité en fonction des seuils de performance définis.Cela garantit une expérience fluide même sur des machines moins puissantes, tout en offrant des graphismes de haute qualité lorsque les ressources le permettent.

PAGES:

### Systeme de traduction
Le système de traduction
j'ai créé un système de traduction qui se base sur le fonctionnement de la librairie i18n. 
 Il y a un fichier de traduction globale pour le site et un fichier pour chaque page du portfolio pour les projets complexes. 

 Le contenu des projets moins complexes se trouve directement dans le fichier json qui déclare leur structure. La traduction se fait alors au même endroit.
Langues
Le système de traduction détècte et utilise automatiquement les langues disponibles dans les fichiers de traduction d'après la langue définie dans le navigateur. 

Si la langue n'est pas détectée ou qu'une partie de la traduction manque dans cette langue, le traducteur prend par défaut la traduction anglaise. Si aucune traduction n'existe il affiche alors la clef en lieu de texte et renvoie un warning dans la console.

### Analyseur de performance

LINKS:
- https://github.com/Dazep986/Portfolio_2

---


## PROJECT: Ancien Portfolio

slug: portfolio2021
date: 2021

DESCRIPTION:
Mon ancien portfolio, réalisé avec vuejs 2.7 (VUE CLI)

STACK:
- Vue 2
- Vue CLI V4
- BootstrapVue
- Axios
- PWA

LIBRARIES:
- GSAP | https://greensock.com/gsap/

MAIN CONTENT:

En bref
Projet développé avec Vue.js et GSAP, sous forme de single-page application animée. L’expérience utilisateur est basée sur des animations déclenchées au scroll et une génération dynamique du contenu.Le site repose sur une architecture modulaire avec des composants réutilisables et un système d’affichage data-driven permettant d’adapter automatiquement la mise en page au nombre de projets par catégorie.
Fonctionnalités clées
- Front-end Vue.js avec structure component-based- Animations avancées avec GSAP- Backend PHP (API custom)- Requêtes AJAX via Axios- Système d’administration pour création et édition de projets- Module de messagerie avec interface de gestion dédiée
Architecture
- Génération dynamique des contenus- Organisation modulaire par composants- Affichage adaptatif selon les données
Retours techniques (contexte actuel)
Le projet utilise aujourd’hui une stack datée (Vue 2, PHP sans framework moderne). Une refonte serait nécessaire pour une mise en production actuelle.Sur le plan sécurité, l’ancienne version ne comportait pas de protection contre les injections SQL ni de sanitation des contenus HTML dynamiques. Dans une version moderne, cela serait corrigé via librairie de sanitization type DOMPurify.La version actuelle sert uniquement de démonstration statique et ne repose plus sur son backend.

LINKS:
- /demos/portfolio

---


## PROJECT: Boss

slug: boss
date: 2021

DESCRIPTION:
Site web vitrine réalisé sur 2 jours comprennant maquetage et integration sur Vuejs.

STACK:
- Vue 2
- Bootstrap

MAIN CONTENT:

Contexte
Le "BOSS" est un projet qui faisait parti d'un partiel de 2 jours consécutif dont le but était de réaliser un site vitrine de A à Z.Le premier jour consistait en une étape de maquettage et design. Il fallait donc réflechir à la structure, l'expérience utilisateur et l'impacte visuel du site en allant à l'essentiel afin de tenir les délais. Le second jour était consacré à l'intégration du site sur le framwork Vuejs. Dans un soucis du respect du temps imparti, j'ai décidé d'uitliser bootstrap ce qui m'a permis d'optimiser le temps de création de l'interface et du design responsive.

PAGES:

### Intégration du site
Integration
L'integration s'est fait sur l'IDE Php storm. J'utilise un workflow simple basé sur babel, eslint et sass. Le code est disponible sur github dans la page du projet.
Structure_Code.jpg
Structure du code

LINKS:
- https://github.com/Dazep986/Portfolio_2
- /demos/bandc/

---


## CATEGORY: Animation & Mouvement

Les planètes de ce système représentent les projets d'animation 2D/3D, incluant des courts métrages, des animations web et des effets visuels.

## PROJECT: Estive

slug: estive
date: 2024

DESCRIPTION:
Court métrage d'animation de 5 min. Sélectionné dans 15 festivals internationaux, a remporté le **prix du public** au festival international du film d'animation de Melbourne (MIAF).

STACK:
- Harmony
- After Effect
- Photoshop
- Premiere Pro
- Miro
- Google sheets

MAIN CONTENT:

Contexte
Film étudiant réalisé en **3 mois de production** en collaboration avec *Muller Rafael*, *Lazari Mathieu*, *Camilli Diego*, *Lemau De Talancé Lancelot*, *Rocchi Elisa* et *Schaerer Laurine*.

Sélectionné en compétition dans **15 festivals à travers le monde** et ayant remporté le **prix du public** et du **jury** dans sa catégorie au *Festival International du Film d’Animation de Melbourne*.
Estive
Rôle
- **Animation rough, Tie-down et clean**.
- **Compositing**
- **Organisation et création du Leadsheet**
- **Organisation de la structure de fichiers** et mise en place des nomenclatures
- **Technical Director**
Mouvement
Compréhension du **mouvement** et de la **hiérarchie visuelle** :

Dans l’animation, rien n’est laissé au hasard. La lecture du mouvement, des silhouettes et des expressions est essentielle pour la **compréhension du spectateur**. Il faut anticiper les *centres d’attention* à l’image et le *message* (conscient et inconscient) que fait passer la scène.

La trame narrative, élément fondateur de la compréhension, est d’abord conçue à travers une suite d'images (**storyboard / animatique**) qui évolue le plus possible en fonction des retours tests avant de commencer la production officielle du court-métrage.

Ces itérations de pré-production se retrouvent également dans le **design des personnages**, de la **nature** et du **monde** qui enrobe l’histoire.
Organisation et structure
Dans un tel projet, il est important de maintenir des **règles d’organisation et de structuration** lors de la réalisation.
Des **audits réguliers**, un **tracking du temps précis** et des **assignations claires** sont nécessaires livrer le film dans les **délais**.

Pour assurer la qualité des scènes, des **retours** étaient donnés par le chef de secteur désigné afin de valider ou non le passage de la scène à la prochaine étape de production. Tant que la qualité requise n’était pas atteinte, la scène faisait l’objet d’une nouvelle itération à l’étape concernée.

Chaque étape de production comporte donc l’un des statuts suivants : *A faire, En cours, À valider, Retake, Définitif ou En attente*.
Diagrame de Gantt
Leadsheet
Développement d’outils et scripts
Afin de **faciliter l’organisation** et d'améliorer le **temps de production**, j’ai développé quelques outils :
Outil d’export rapide sur Toonboom Harmony
Cet outil permet de **sélectionner plusieurs layers** simultanément et de cliquer sur un bouton pour ajouter un **node d’export**. Le nommage se fait automatiquement ainsi que le **formatage en séquence d’images PNG**. Cet outil a permis de **gagner beaucoup de temps** sur la phase d’animation du projet.
Outil de synchronisation des cellules sur Google Sheet
J’ai développé cet outil pour **synchroniser les cellules** entre différentes feuilles sur Google Sheet. Il prend en compte les modifications dans les deux sens, pour les chiffres comme pour les statuts.
Il permet également de **valider automatiquement des statuts** en fonction de plusieurs autres statuts (par exemple, si les FXs **ET** l’animation **ET** le BG sont validés, alors la scène est validée).
Cela a permis de **faciliter la gestion des statuts** et **fluidifier le suivi**, réduisant ainsi considérablement les efforts nécessaires.

PAGES:

### Processus de production

LINKS:
- https://www.youtube.com/watch?v=3RXlBouHftk&t=21s

---


## PROJECT: Ne tire pas sur le pianiste [WIP]

slug: ne-tire-pas-sur-le-pianiste
date: unknown

DESCRIPTION:
**[WIP] Page de test, en travaux ! [WIP]**

LINKS:
- https://www.youtube.com/watch?v=3RXlBouHftk&t=21s

---


## CATEGORY: Applications & Outils

Les planètes de ce système représentent les projets d'applications que j'ai pu réaliser.

## PROJECT: Application collection DVD

slug: dvdcollectionapp
date: 2026

DESCRIPTION:
Application multiplateforme de collection de DVD

STACK:
- Flutter

LIBRARIES:
- API DVDfr | https://dvdfr.com/api/
- mobile_scanner: 7.2.0 | https://pub.dev/packages/mobile_scanner

MAIN CONTENT:

En bref
Application permettant de **scanner des codes-barres** afin de rechercher automatiquement des films édités en **DVD** et les ajouter à une **bibliothèque personnelle**.

En cas d’échec de l’API, une recherche manuelle est disponible ainsi qu’un mode hors ligne permettant d’ajouter un film via son titre et une photo de jaquette.

Les images sont compressées et optimisées pour limiter l’espace de stockage, et un moteur de recherche intelligent basé sur des mots-clés permet de retrouver rapidement un titre.
Images disponibles dans le Dock.
Tech Stack
Bibiliothèques
Décisions techniques clés
- API de recherche de films 
- Recherche par titre 
 - Ajouts manuels hors connexion 
- Indique si déjà ajouté grace au code-barre
- Design simpliste et accessible
Télécharger l'apk

LINKS:
- https://github.com/Dazep986/movie_collection_app
- https://drive.google.com/uc?export=download&id=1B3nZGFbOmEMoLLQFVQPM-NzRavVlBqcd

---


## CATEGORY: Systèmes de Gameplay

Les planètes de ce système représentent les projets liés aux jeux, incluant des jeux vidéo, des applications interactives et des outils de développement.

## PROJECT: Deskat

slug: deskat
date: 2022

DESCRIPTION:
Deskat est une application de bureau conçue comme un compagnon virtuel destiné à rendre les sessions de travail plus agréables, à la manière d’un tamagotchi.

STACK:
- Unity
- Photoshop

MAIN CONTENT:

Gameplay expérimental
L’utilisateur interagit avec le chat affiché en **overlay sur le bureau**. Ce compagnon nécessite de l’attention et propose différentes interactions, afin de créer une **présence vivante.**
Moteur basé sur la physique
Le chat est simulé via un **arbre de comportement**, qui le dirige grâce à des forces appliquées à son collider. Il peut donc interagir avec son environnement basé sur un **moteur physique 3D** mais rendu dans un style 2D grâce à des sprites dessinés à la main et une caméra orthographique.
Arbre de comportement
Editeur
L’entité se déplace dans la profondeur du décors et peut ainsi passer derrière et devant les éléments du décors au besoin.
 Pour les déplacements, j’utilise actuellement le système de **navmesh** de Unity. 

Si je devais reprendre ce projet aujourd’hui, je penserais éventuellement à intégrer un système de déplacement customisé afin de faciliter l'ajout de sauts sur des meubles et les interactions sur des points précis.
Ce que j’ai appris sur ce projet
- Intervention sur l’API de Windows pour gérer la fenêtre transparente et le click through. 
- Behavior three
- Gestion de colliders et interaction via raycast
- Moteur de physique Unity
- Animations (via state machine) du chat dans Unity avec support pour les accessoirs
- Interaction avec les objets via collider

PAGES:

### Systeme de traduction

LINKS:
- https://drive.google.com/

---


## PROJECT: Karna

slug: karna
date: 2018-2019

DESCRIPTION:
Développement d’un moteur de jeu 2D en C++ avec gestion des collisions, de la physique et du rendu via SFML. Editeur de niveau intégré.

STACK:
- C++

LIBRARIES:
- SFML | https://www.sfml-dev.org/

MAIN CONTENT:

Ce jeu a été développé entièrement en C++ natif, en utilisant uniquement la bibliothèque SFML. L’ensemble du projet a été conçu from scratch, allant des boutons et champs de texte jusqu’à la gestion complète de la fenêtre.Bien que certaines limites de conception soient aujourd’hui identifiées, ce projet reste un pilier majeur de mon parcours, car il a été mené intégralement . L’objectif principal était de créer un jeu stable, avec un minimum de bugs, tout en offrant une grande liberté et diversité d’expérience au joueur.
Présentation
Karna est un jeu de plateforme 2D de type side-scroller, où les personnages évoluent dans un décor en défilement, à la manière de Mario Bros. Le joueur progresse en terminant des niveaux afin d’en débloquer de nouveaux, avec une difficulté croissante. Chaque niveau intègre des énigmes à résoudre pour atteindre l’objectif final.Le jeu propose un mode coopératif à deux joueurs sur un même écran et un même clavier. La coordination est essentielle pour franchir les obstacles, éviter les pièges mortels et affronter les ennemis. Des mécaniques interactives (leviers, portes, modification de la gravité, etc.) enrichissent l’environnement de jeu.Les niveaux offrent une grande variété de styles, d’objectifs et de mécaniques, incluant parfois des mini-jeux pour dynamiser le rythme.Karna intègre également un éditeur de niveaux avancé, permettant de créer, tester et partager ses propres mondes. Un mode debug facilite la vérification en affichant les interactions et collisions. Le jeu se distingue ainsi par son ouverture, combinant contenu officiel et contenu généré par les joueurs, entièrement personnalisable, y compris au niveau des graphismes.
Détails techniques
- Système de sauvegarde en sérialisation faite main (sans JSON)- Chargement de maps complexes sauvegardées- Moteur physique simple (accélération, gravité)- Caméra dynamique avec suivi intelligent de plusieurs entités- Éditeur de niveaux intégré- Mode coopératif local (deux joueurs sur un clavier)- Support des texture packs et contenus personnalisés- Systèmes d’énigmes (portes, leviers, déclencheurs, inverseurs de gravité, etc.)- Gestion des animations via sprite sheets et séquenceur- Adaptation multi-résolutions (différents formats d’écran)- Taille des mondes personnalisable- Blocs animés
Le docker ci-dessous présente plusieurs aspects du jeu. Des documents téléchargeables sont également disponibles, contenant des détails techniques approfondis ainsi que le mode d’emploi complet.

PAGES:

### Moteur de jeu
Karna_play.gif
Présentation
Développement d’un moteur de jeu 2D entièrement conçu from scratch en C++, avec pour objectif de gérer toutes les briques fondamentales nécessaires à la création d’un jeu vidéo.Le moteur intègre notamment :- un système de rendu et de gestion des textures- un moteur physique (gravité, collisions, interactions)- une gestion des entités et des animations- une boucle de jeu complète (input, update, render)
Un système de sauvegarde et de chargement basé sur des fichiers personnalisés a également été conçu, permettant de créer, modifier et charger dynamiquement des niveaux.L’architecture orientée objet garantit une séparation claire des responsabilités (rendu, logique, données), ce qui facilite la maintenance, l’évolution du projet et l’ajout de nouvelles fonctionnalités.
Structure
Le moteur repose sur une architecture orientée objet structurée, avec une séparation des systèmes principaux : rendu, gestion des entités, chargement des niveaux et interface utilisateur.
Structure_Karna.jpg
Structure du moteur Karna
Implémentation d’un système de physique simple incluant la gestion des collisions et de la gravité, ainsi qu’un système de parsing permettant le chargement dynamique des niveaux depuis des fichiers.Un éditeur de niveaux intégré, directement connecté au moteur, permet de créer et modifier du contenu sans nécessiter de modification du code.

### Éditeur de niveau
L’éditeur a été fait grâce aux éléments d’UI que j’ai conçu pour le jeu. Il se veut ergonomique avec une prise en main facile.Le jeu n’utilise pas d’assets préfaits. L’utilisateur peut donc combiner les textures qu’il veut aux fonctionnalités souhaitées. Cela rend la chose plus compliquée lors de la création mais permet une plus grande liberté pour la réalisation de maps complexes.Il se présente de la façon suivante :
editeur.gif
Éditeur de niveaux
editeur.jpg
Éditeur de niveaux
À droite, le panneau des textures disponibles. En bas les différentes fonctionnalités de gameplay (collisions, inverseur de gravité, etc...) Au centre la vue du niveau avec caméra libre.Un carré d’UI suit la souris avec une image de la texture sélectionnée pour le placement. La molette permet de changer de texture facilement.
Fonctionnalitées avancées
Les blocs peuvent avoir des rôles de détecteurs et receveurs. Le bloc détecteur envoie un signal au runtime du jeu lors du contact avec un joueur pour mettre à jour le bloc receveur dans sa deuxième forme (changement de texture, collisions, capacités). Un bloc détecteur peut mettre à jour plusieurs autres blocs. Ce système est utilisé dans les niveaux officiels pour, par exemple, monter le drapeau lorsque le joueur atteint le checkpoint. Il permet aussi d’ouvrir les portes grâce à des boutons.

### Système de sauvegarde
Conception et implémentation d’un système de sauvegarde complet permettant de gérer les niveaux, les entités et les paramètres du jeu.Les données sont stockées dans des fichiers structurés personnalisés, offrant :- le chargement dynamique des niveaux- la sérialisation des états du jeu- une séparation claire des données (niveaux, entités, options)
Le système s’appuie sur :- un fichier central référençant les niveaux et leurs métadonnées- des fichiers dédiés décrivant la structure des mondes (grille, blocs, propriétés)- un format extensible permettant d’ajouter facilement de nouveaux comportements (gravité, interactions, triggers, etc.)
Chaque bloc de niveau peut intégrer des propriétés spécifiques (collision, effets, événements), permettant de créer des mécaniques dynamiques directement via les données.Exemple :[ 1 , true , ... ] → [ sprite , collision , données ]Ce système m’a permis de travailler sur :- la conception de formats de données- le parsing et la lecture de fichiers- la séparation entre logique moteur et contenu
savedata.jpg
Exemple de fichier de sauvegarde
Gestion complète des niveaux, entités et paramètres via des fichiers structurés personnalisés, avec chargement dynamique et sérialisation des états.
Architecture
Organisation reposant sur un fichier central et des fichiers dédiés aux mondes, avec un format extensible permettant de supporter de nouveaux comportements et des mécaniques dynamiques.

### Problématique et rétrospectives

LINKS:
- https://drive.google.com/

---


## PROJECT: Générateur de Plantes

slug: plantgenerator
date: 2025

DESCRIPTION:
Simulation de plantes génératives développée en JavaScript, basée sur des essences procédurales.
Le projet permet de croiser l’ADN et de tailler les plantes pour faire émerger des variations uniques.

Réalisé avec q5.js, une alternative optimisée à p5.js, afin de garantir de meilleures performances en temps réel.

MAIN CONTENT:

Simulation de croissance procédurale de plantes
Développement d’un jeu expérimental basé sur la génération procédurale, permettant de créer, modifier et faire évoluer des plantes en temps réel. 

 Le système repose sur une structure hiérarchique de nodes (branches, feuilles), permettant une croissance dynamique et des interactions complexes avec le joueur (coupe, suppression, fusion génétique).
Points techniques clés :
- Génération procédurale de structures organiques
- Système de croissance temps réel avec mise à jour contrôlée
- Implémentation d’un système de fusion de paramètres
- Gestion d’un inventaire interactif (drag & drop)
- Sauvegarde et reconstruction d’un état complexe
Défis techniques :
- Optimisation du chargement (reconstruction progressive des données)
- Gestion des performances avec de nombreux objets dynamiques
- Synchronisation entre logique de simulation et rendu graphique
Ce que j'ai appris
Ce projet m’a permis de renforcer mes compétences en architecture de code, en optimisation et en gestion de systèmes interactifs complexes.

PAGES:

### Utilisation des outils
Les outils
Différents outils permettent d'interagir avec les plantes et de modifier leur structure et leurs caractéristiques.
Fusionneur de plante
Le fusionneur de plante combine les génomes de deux plantes pour créer un nouvel individu. Il analyse les attributs de chaque plante (forme des feuilles, couleur, taille du tronc, densité des branches, etc.) et sélectionne aléatoirement des gènes pour produire une progéniture unique. Le processus repose sur une approche procédurale garantissant la cohérence morphologique.
plant_generator_fusion.gif
Fusionneur de plante
Sécateur
Le sécateur permet de supprimer des branches pour modeler les plantes. Lorsqu'une node est retirée, elle est éliminée de la simulation et toutes ses sous-branches sont également mises à jour, garantissant que la structure de l'arbre reste cohérente et que la croissance future s'adapte à la modification.
Cutter.gif
Sécateur

LINKS:
- 

---


## CATEGORY: À propos de moi

Les planètes de ce système représentent les projets