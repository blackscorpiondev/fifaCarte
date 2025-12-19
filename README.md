# FIFA Cards

Une application React qui affiche des cartes de joueurs de football célèbres avec leurs informations.

## Description

FIFA Cards est une application web simple et élégante qui présente des cartes de joueurs de football célèbres. Chaque carte contient une photo du joueur, son nom, son équipe, sa nationalité, son numéro et son âge.

## Fonctionnalités

- Affichage responsive des cartes de joueurs
- Gestion des erreurs de chargement d'images
- Animations subtiles au survol des cartes
- Design moderne avec React Bootstrap

## Technologies utilisées

- React 19.2.3
- React Bootstrap 2.10.10
- Bootstrap 5.3.8

## Installation et démarrage

### Prérequis

- Node.js (version 14 ou supérieure)
- npm ou yarn

### Installation

1. Clonez ce dépôt sur votre machine locale :
```
git clone https://github.com/votre-utilisateur/fifa-cards.git
```

2. Accédez au répertoire du projet :
```
cd fifa-cards
```

3. Installez les dépendances :
```
npm install
```

### Démarrage

Pour démarrer l'application en mode développement :
```
npm start
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur pour voir l'application.

### Build de production

Pour créer une version optimisée pour la production :
```
npm run build
```

## Structure du projet

```
fifa-cards/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── component/
│   │   └── Player.js         # Composant pour une carte de joueur
│   ├── App.css                # Styles spécifiques à l'application
│   ├── App.js                 # Composant principal
│   ├── PlayersList.js         # Liste des joueurs
│   ├── players.js             # Données des joueurs
│   └── index.js               # Point d'entrée
└── package.json
```

## Contribuer

Les contributions sont les bienvenues ! Si vous souhaitez améliorer ce projet :

1. Fork ce dépôt
2. Créez une branche pour votre fonctionnalité (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Committez vos modifications (`git commit -am 'Ajout d'une nouvelle fonctionnalité'`)
4. Pushez vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Créez une Pull Request

## Auteur

[Votre Nom] - [Votre Email] - [Votre Profil GitHub]

## Licence

Ce projet est sous licence MIT - voir le fichier LICENSE pour plus de détails.
