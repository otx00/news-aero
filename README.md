# NEWS AERO - Application Mobile d'Information Aéronautique en Afrique

[![React Native](https://img.shields.io/badge/React%20Native-0.73-blue.svg)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-~50.0-000020.svg)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Application mobile professionnelle d'actualités sur l'aéronautique en Afrique, inspirée des grandes plateformes d'information internationales (Euronews, France 24, CNN, BBC, RFI).

## 📱 Aperçu

NEWS AERO est une application mobile complète développée avec React Native et TypeScript, offrant une expérience utilisateur moderne et fluide pour suivre l'actualité aéronautique africaine.

### ✨ Fonctionnalités Principales

- **🎨 Interface Moderne** : Design professionnel optimisé pour la résolution iPhone 14 Pro Max (1290×2796 px)
- **🌍 Multilingue** : Support complet français/anglais avec i18next
- **📰 Actualités en Temps Réel** : Flux d'actualités avec catégorisation intelligente
- **🔍 Recherche Avancée** : Filtres par catégorie, région, pays et période
- **❤️ Sauvegarde Hors-ligne** : Articles enregistrés disponibles sans connexion
- **📚 E-Magazines** : Accès à la bibliothèque de magazines numériques
- **👤 Mon Espace** : Profil personnalisé avec préférences et historique
- **🔔 Notifications** : Alertes personnalisables selon les préférences

## 🏗️ Architecture

### Stack Technique

```
Frontend:
- React Native 0.73 + Expo SDK 50
- TypeScript 5.3
- React Navigation (Stack + Bottom Tabs)
- React Context API (Gestion d'état)
- AsyncStorage (Persistance locale)
- i18next (Internationalisation)

Design:
- Design Tokens personnalisés
- Thème responsive (référence: 1290×2796 px)
- StyleSheet avec tokens (couleurs, typographie, spacing)
- Safe Area Context pour les notches

Tests:
- Jest + React Native Testing Library
- Tests unitaires des composants
- Tests d'intégration API
```

### Structure du Projet

```
news-aero/
├── assets/                  # Images et ressources statiques
│   ├── onboarding-*.png
│   ├── icon.png
│   └── splash.png
├── src/
│   ├── components/         # Composants UI réutilisables
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── ArticleCard.tsx
│   │   ├── CategoryChip.tsx
│   │   └── LoadingSpinner.tsx
│   ├── contexts/          # Context API (State Management)
│   │   ├── AuthContext.tsx
│   │   └── AppContext.tsx
│   ├── i18n/              # Internationalisation
│   │   ├── index.ts
│   │   └── locales/
│   │       ├── fr.json
│   │       └── en.json
│   ├── navigation/        # Configuration navigation
│   │   └── BottomTabNavigator.tsx
│   ├── screens/           # Écrans de l'application
│   │   ├── OnboardingScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── SignUpScreen.tsx
│   │   ├── PreferencesScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── ArticleDetailScreen.tsx
│   │   ├── SearchScreen.tsx
│   │   ├── SavedArticlesScreen.tsx
│   │   ├── LiveNewsScreen.tsx
│   │   ├── EMagazineScreen.tsx
│   │   └── MySpaceScreen.tsx
│   ├── services/          # API et données mock
│   │   ├── api.ts
│   │   └── mockData.ts
│   ├── theme/             # Design Tokens
│   │   ├── colors.ts
│   │   ├── typography.ts
│   │   ├── spacing.ts
│   │   └── index.ts
│   └── types/             # Types TypeScript
│       └── index.ts
├── __tests__/             # Tests unitaires
├── App.tsx                # Point d'entrée principal
├── app.json               # Configuration Expo
├── package.json
├── tsconfig.json
└── babel.config.js
```

## 🚀 Installation et Démarrage

### Prérequis

- Node.js 18+ et npm/yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) ou Android Emulator
- Compte Expo (optionnel)

### Installation

```bash
# Cloner le repository
git clone https://github.com/votre-repo/news-aero.git
cd news-aero

# Installer les dépendances
npm install
# ou
yarn install
```

### Démarrage

```bash
# Démarrer le serveur de développement
npm start
# ou
yarn start

# Lancer sur iOS
npm run ios

# Lancer sur Android
npm run android

# 🌐 Lancer sur le web (navigateur)
npm run web
# L'app s'ouvre à http://localhost:19006
```

### Tests

```bash
# Lancer tous les tests
npm test

# Tests en mode watch
npm run test:watch

# Coverage
npm test -- --coverage
```

## 📱 Modules de l'Application

### 1. Onboarding
- 4 slides d'introduction
- Navigation fluide (Suivant/Précédent/Passer)
- Animations de transition

### 2. Authentification
- **Connexion** : Email/mot de passe
- **Inscription** : Formulaire complet avec sélection du pays
- **Mode Visiteur** : Accès sans compte
- Validation des formulaires
- Gestion des erreurs

### 3. Préférences
- Sélection des catégories d'intérêt :
  - Airlines, Aéroports, Bizjets, Institutions, Formations, Accords aériens
- Zones géographiques :
  - Afrique centrale, Ouest, Est, Sud, Nord, Toute l'Afrique
- Interface multi-sélection avec chips

### 4. Page d'Accueil
- Header avec profil et abonnement
- Barre de recherche
- Catégories horizontales avec icônes
- Sections dynamiques :
  - **Flash Info** : Dernières nouvelles urgentes
  - **Actualités populaires** : Articles les plus lus
  - **Actualités récentes** : Dernières publications
  - **E-Magazines** : Aperçu des magazines disponibles

### 5. Détail d'Article
- Image en pleine largeur
- Titre et métadonnées (auteur, date, temps de lecture)
- Contenu formaté
- Tags cliquables
- Actions : Sauvegarder, Partager
- Articles liés (à venir)

### 6. Navigation Bottom Tab
5 onglets principaux :
- **Actualités** 🏠 : Page d'accueil
- **En ce moment** 📡 : News en direct
- **E-magazine** 📚 : Bibliothèque de magazines
- **Recherche** 🔍 : Recherche et filtres avancés
- **Mon Espace** 👤 : Profil et paramètres

### 7. Mon Espace
- **Profil utilisateur** : Avatar, nom, email, abonnement
- **Contenu** :
  - Articles sauvegardés
  - Historique de lecture
  - Docuthèque
  - Agenda des événements
- **Paramètres** :
  - Changement de langue (FR/EN)
  - Notifications
  - Préférences
- **Support** :
  - Contact support
  - Rédaction
  - Newsletter
- **Plus** :
  - Espace Jobs
  - Partager l'app
  - Noter l'app
  - Réseaux sociaux
- **Informations légales** :
  - Conditions d'utilisation
  - Confidentialité
  - Contact
  - À propos

## 🎨 Design System

### Couleurs

```typescript
Primary: #0057B8    // Bleu aérien
Background: #FFFFFF // Blanc
Text: #1A1A1A      // Noir texte
Success: #10B981
Warning: #F59E0B
Error: #EF4444
```

### Typographie

```typescript
Font: System (Inter/Roboto sur production)
Sizes: 12px (xs) → 48px (6xl)
Weights: 300 (light) → 800 (extrabold)
```

### Spacing

Système basé sur 8px :
- Base unit: 8px
- Spacing: 0, 4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 64, 80, 96, 128

### Components

- **Buttons** : Primary, Secondary, Outline, Text
- **Inputs** : Label, placeholder, validation, icons
- **Cards** : Default, Elevated, Outlined
- **Chips** : Sélectionnables, avec icônes

## 🔧 Configuration

### Environnement

Créer un fichier `.env` à la racine :

```env
EXPO_PUBLIC_API_URL=https://api.newsaero.com
EXPO_PUBLIC_ENV=development
```

### Personnalisation du Thème

Modifier `src/theme/index.ts` pour personnaliser :
- Couleurs
- Typographie
- Espacements
- Ombres
- Dimensions

## 📊 Données Mock

L'application utilise des données mock pour le développement :

- **8 articles** couvrant différentes régions et catégories
- **3 magazines** avec couvertures et descriptions
- **6 régions** africaines
- **8 catégories** d'actualités

Pour connecter une vraie API, modifier `src/services/api.ts`.

## 🧪 Tests

### Tests Unitaires

```bash
# Tester les composants
npm test -- Button.test.tsx

# Tester les services
npm test -- api.test.ts

# Tester les utilitaires
npm test -- filters.test.ts
```

### Coverage

```bash
npm test -- --coverage
```

Target: 80%+ de couverture

## 📱 Plateformes Supportées

### Mobile
- **iPhone 14 Pro Max** : 1290×2796 px (référence)
- **iPhone 13** : 1170×2532 px
- **Pixel 7** : 1080×2400 px
- **iPad** : Support tablette (à optimiser)

### 🌐 Web (Nouveau !)
- **Desktop** : 1920×1080 px et plus
- **Tablet** : 768×1024 px
- **Mobile Web** : Responsive adaptatif
- **PWA** : Installable comme une app native
- **Navigateurs** : Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

## 🌐 Internationalisation

### Ajouter une Langue

1. Créer `src/i18n/locales/xx.json`
2. Copier la structure de `fr.json`
3. Traduire tous les champs
4. Importer dans `src/i18n/index.ts`

### Utilisation

```typescript
import { useTranslation } from 'react-i18next';

const { t } = useTranslation();
const text = t('home.title'); // "Actualités"
```

## 🔐 Sécurité

- Validation des formulaires côté client
- Stockage sécurisé avec AsyncStorage
- Pas de données sensibles en clair
- HTTPS obligatoire pour l'API

## 🚢 Déploiement

### Build de Production

```bash
# iOS
expo build:ios

# Android
expo build:android

# EAS Build (recommandé)
eas build --platform ios
eas build --platform android
```

### Publication

```bash
# Expo Go
expo publish

# EAS Update
eas update
```

## 📈 Roadmap

- [ ] Intégration API réelle
- [ ] Push Notifications
- [ ] Mode hors-ligne complet
- [ ] Lecteur PDF pour magazines
- [ ] Partage sur réseaux sociaux
- [ ] Commentaires et likes
- [ ] Mode sombre
- [ ] Analytics
- [ ] Support tablette optimisé
- [ ] Version web progressive (PWA)

## 🤝 Contribution

Les contributions sont bienvenues !

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit (`git commit -m 'Add AmazingFeature'`)
4. Push (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 License

Ce projet est sous licence MIT. Voir `LICENSE` pour plus d'informations.

## 📞 Contact

- **Email** : contact@newsaero.com
- **Website** : https://www.newsaero.com
- **Support** : support@newsaero.com

## 🙏 Remerciements

- Design inspiré par Euronews, France 24, CNN, BBC, RFI
- Communauté React Native et Expo
- Contributeurs open source

---

**Développé avec ❤️ pour l'aéronautique africaine**

✈️ NEWS AERO - Votre source d'information aéronautique en Afrique

