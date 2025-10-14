# 🚀 Quick Start Guide - NEWS AERO

Démarrez avec NEWS AERO en 5 minutes !

## ⚡ Installation Rapide

### Prérequis

- Node.js 18+ ([Télécharger](https://nodejs.org/))
- Git ([Télécharger](https://git-scm.com/))
- Expo Go sur votre téléphone :
  - iOS : [App Store](https://apps.apple.com/app/expo-go/id982107779)
  - Android : [Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

### Étapes

```bash
# 1. Cloner le repository
git clone https://github.com/newsaero/app.git
cd app

# 2. Installer les dépendances
npm install

# 3. Démarrer l'application
npm start
```

**C'est tout !** Scannez le QR code avec votre téléphone.

## 📱 Premier Lancement

### Sur votre téléphone

1. Ouvrez **Expo Go**
2. Scannez le QR code affiché dans le terminal
3. L'app se charge automatiquement

### Navigation

L'application démarre avec 4 slides d'onboarding :

1. **Slide 1** : Bienvenue
2. **Slide 2** : Actualités en temps réel
3. **Slide 3** : Personnalisation
4. **Slide 4** : Magazines

Appuyez sur **"Commencer"** ou **"Passer"**.

## 🎯 Parcours Utilisateur

### Mode Visiteur (Recommandé pour tester)

```
Onboarding → Connexion → "Continuer en tant que visiteur" → Préférences → Accueil
```

1. **Préférences** :
   - Sélectionnez 2-3 catégories (ex: Airlines, Aéroports)
   - Sélectionnez 1-2 régions (ex: Afrique de l'Ouest)
   - Cliquez "Enregistrer mes préférences"

2. **Page d'accueil** :
   - Explorez les actualités
   - Cliquez sur un article pour le lire
   - Utilisez la barre de recherche

### Mode Connecté

```
Onboarding → Connexion → Créer un compte → Préférences → Accueil
```

**Créer un compte** :
- Prénom : Jean
- Nom : Kouassi
- Pays : Côte d'Ivoire
- Email : test@example.com
- Mot de passe : password123 (min 8 caractères)

## 🗂️ Navigation

### Bottom Tabs (5 onglets)

1. **🏠 Actualités** : Page d'accueil avec les dernières news
2. **📡 En ce moment** : Actualités en direct
3. **📚 E-magazine** : Bibliothèque de magazines
4. **🔍 Recherche** : Recherche et filtres
5. **👤 Mon Espace** : Profil et paramètres

### Actions Rapides

- **Lire un article** : Cliquez sur une card
- **Sauvegarder** : ❤️ dans le détail d'un article
- **Partager** : ↗️ dans le détail d'un article
- **Changer de langue** : Mon Espace → Langues
- **Voir articles sauvegardés** : Mon Espace → Articles sauvegardés

## 🎨 Fonctionnalités à Tester

### 1. Recherche

```
Recherche → Taper "Ethiopian" → Voir les résultats
```

### 2. Flash Info

```
Actualités → Section "Flash Info" → Article en plein écran
```

### 3. Préférences

```
Mon Espace → Préférences → Modifier vos catégories → Enregistrer
```

### 4. Magazines

```
E-magazine → Voir les couvertures → Cliquer sur un magazine
```

### 5. Multilingue

```
Mon Espace → Langues (badge FR/EN) → Basculer → Interface change
```

## 🔧 Commandes Utiles

### Développement

```bash
# Démarrer avec cache clear
npm start -- --clear

# Lancer sur iOS simulator (Mac uniquement)
npm run ios

# Lancer sur Android emulator
npm run android

# Mode web
npm run web
```

### Tests

```bash
# Lancer tous les tests
npm test

# Tests en mode watch
npm run test:watch
```

### Debugging

```bash
# Ouvrir le menu développeur
# - iOS : Cmd + D
# - Android : Cmd + M (Mac) ou Ctrl + M (Windows/Linux)

# Reload
# - iOS/Android : Double tap R dans le terminal
```

## 📊 Données de Test

### Articles Mock

L'app contient **8 articles** de test :

- 3 articles Airlines
- 2 articles Aéroports
- 1 article Bizjets
- 1 article Formation
- 1 article Accords aériens

### Régions Couvertes

- Afrique de l'Ouest (3 articles)
- Afrique centrale (1 article)
- Afrique de l'Est (1 article)
- Afrique du Nord (1 article)
- Toute l'Afrique (2 articles)

### Magazines

3 magazines disponibles (Octobre, Septembre, Août 2025)

## 🎯 Scénarios de Test

### Scénario 1 : Lecture d'Article

```
1. Page d'accueil
2. Cliquer sur "Air Côte d'Ivoire reçoit son quatrième Airbus A320neo"
3. Lire l'article
4. Cliquer ❤️ pour sauvegarder
5. Revenir en arrière
6. Mon Espace → Articles sauvegardés
7. Vérifier que l'article est là
```

### Scénario 2 : Recherche

```
1. Onglet Recherche
2. Taper "Lagos"
3. Voir l'article sur l'aéroport de Lagos
4. Cliquer pour lire
```

### Scénario 3 : Filtres par Région

```
1. Page d'accueil
2. Catégories → Sélectionner "Aéroports"
3. Voir uniquement les articles d'aéroports
4. Désélectionner pour tout voir
```

### Scénario 4 : Changement de Langue

```
1. Mon Espace
2. Cliquer sur "Langues" (badge FR)
3. L'interface bascule en anglais
4. Vérifier : "My Space", "News", etc.
5. Re-cliquer pour revenir en français
```

## 🐛 Problèmes Courants

### L'app ne se charge pas

```bash
# Solution 1 : Clear cache
npm start -- --clear

# Solution 2 : Réinstaller les dépendances
rm -rf node_modules
npm install
```

### Erreur "Metro Bundler crashed"

```bash
# Taper 'r' dans le terminal pour recharger
# Ou redémarrer avec npm start
```

### "Unable to resolve module"

```bash
# Redémarrer Metro
npm start -- --reset-cache
```

### Les images ne s'affichent pas

C'est normal ! Les images sont des placeholders.
Pour ajouter de vraies images, remplacez les fichiers dans `assets/`.

## 📱 Compatibilité

### Testé sur

- ✅ iPhone 14 Pro Max (1290×2796)
- ✅ iPhone 13 (1170×2532)
- ✅ Pixel 7 (1080×2400)
- ⚠️ iPad (fonctionne mais non optimisé)

### Versions

- iOS 13+
- Android 6.0+
- Node.js 18+
- Expo SDK 50

## 🎓 Prochaines Étapes

### Pour les Développeurs

1. Lire [DEVELOPMENT.md](./DEVELOPMENT.md)
2. Consulter [API.md](./API.md) pour l'intégration backend
3. Voir [CONTRIBUTING.md](./CONTRIBUTING.md) pour contribuer

### Pour les Designers

1. Consulter `src/theme/` pour les design tokens
2. Modifier les couleurs dans `src/theme/colors.ts`
3. Adapter les composants dans `src/components/`

### Pour les Product Managers

1. Lire le [README.md](./README.md) complet
2. Voir la roadmap dans [CHANGELOG.md](./CHANGELOG.md)
3. Tester tous les scénarios ci-dessus

## 💡 Tips

### Développement Rapide

```bash
# Installer watchman pour de meilleures performances (Mac)
brew install watchman

# Utiliser Expo Dev Client pour un debugging avancé
npx expo install expo-dev-client
```

### Personnalisation

```typescript
// Changer la couleur primaire
// src/theme/colors.ts
primary: {
  main: '#0057B8', // ← Modifier ici
}

// Changer le titre de l'app
// app.json
"name": "NEWS AERO", // ← Modifier ici
```

## 🆘 Support

Besoin d'aide ?

- 📧 Email : support@newsaero.com
- 💬 Discord : [NEWS AERO Community](https://discord.gg/newsaero)
- 📚 Docs : [docs.newsaero.com](https://docs.newsaero.com)
- 🐛 Issues : [GitHub Issues](https://github.com/newsaero/app/issues)

## ✅ Checklist Première Utilisation

- [ ] App installée et lancée
- [ ] Onboarding complété
- [ ] Compte créé ou mode visiteur activé
- [ ] Préférences configurées
- [ ] Article lu
- [ ] Article sauvegardé
- [ ] Recherche testée
- [ ] Langue changée
- [ ] Magazines explorés
- [ ] Mon Espace visité

**Félicitations ! Vous maîtrisez NEWS AERO ! 🎉**

---

**Temps estimé pour ce guide : 5-10 minutes**

Pour aller plus loin, consultez le [README.md](./README.md) complet.

