# 🚀 Guide de Mise en Ligne sur GitHub - NEWS AERO

Guide complet pour publier NEWS AERO sur GitHub.

## 📋 Prérequis

- [ ] Git installé sur votre machine
- [ ] Compte GitHub créé
- [ ] Terminal/Command Prompt ouvert dans le dossier du projet

## 🎯 Option 1 : Via GitHub CLI (Recommandé)

### Installation GitHub CLI

```bash
# Windows (avec winget)
winget install GitHub.cli

# macOS
brew install gh

# Vérifier l'installation
gh --version
```

### Création et Push du Repo

```bash
# 1. Se connecter à GitHub
gh auth login

# 2. Initialiser Git (si pas déjà fait)
git init

# 3. Créer le repo sur GitHub et pusher
gh repo create news-aero --public --source=. --remote=origin --push

# 4. Ajouter tous les fichiers
git add .

# 5. Premier commit
git commit -m "🎉 Initial commit: NEWS AERO - Application mobile d'actualités aéronautiques"

# 6. Pusher vers GitHub
git push -u origin main
```

**✅ C'est fait ! Votre repo est en ligne !**

## 🎯 Option 2 : Via GitHub Web (Manuel)

### Étape 1 : Créer le Repo sur GitHub.com

1. Aller sur https://github.com
2. Cliquer sur **"New repository"** (bouton vert)
3. Remplir :
   - **Repository name** : `news-aero`
   - **Description** : `📱 Application mobile d'actualités sur l'aéronautique en Afrique - React Native + TypeScript + Expo`
   - **Visibility** : Public ✅ (ou Private si vous préférez)
   - **NE PAS** initialiser avec README, .gitignore ou license (on les a déjà)
4. Cliquer **"Create repository"**

### Étape 2 : Initialiser Git Localement

```bash
# 1. Initialiser le repo Git
git init

# 2. Ajouter tous les fichiers
git add .

# 3. Premier commit
git commit -m "🎉 Initial commit: NEWS AERO - Application mobile d'actualités aéronautiques"

# 4. Renommer la branche en 'main'
git branch -M main

# 5. Ajouter l'origine (remplacer YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/news-aero.git

# 6. Pusher vers GitHub
git push -u origin main
```

### Étape 3 : Vérifier

Allez sur `https://github.com/YOUR_USERNAME/news-aero` 

✅ Vous devriez voir tous vos fichiers !

## 📂 Structure du Repo GitHub

Votre repo contiendra :

```
news-aero/
├── .github/
│   ├── workflows/          # CI/CD automatique
│   ├── ISSUE_TEMPLATE/     # Templates d'issues
│   ├── CODEOWNERS          # Code owners
│   ├── FUNDING.yml         # Sponsorship
│   └── pull_request_template.md
├── src/                    # Code source
├── assets/                 # Images et ressources
├── web/                    # Configuration web
├── __tests__/              # Tests
├── README.md               # Documentation principale
├── LICENSE                 # Licence MIT
└── ... (tous les autres fichiers)
```

## 🔧 Configuration Post-Création

### 1. Configurer les Secrets (pour CI/CD)

Aller sur le repo → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**

Ajouter (optionnel) :

| Secret | Description |
|--------|-------------|
| `EXPO_TOKEN` | Token Expo pour builds automatiques |
| `VERCEL_TOKEN` | Token Vercel pour déploiement web |
| `VERCEL_ORG_ID` | Organization ID Vercel |
| `VERCEL_PROJECT_ID` | Project ID Vercel |

### 2. Activer GitHub Actions

- Aller dans **Actions**
- Cliquer **"I understand my workflows, go ahead and enable them"**

Les workflows sont déjà configurés dans `.github/workflows/` :
- ✅ **CI** : Tests et lint automatiques sur chaque PR
- ✅ **Deploy Web** : Déploiement automatique vers Vercel

### 3. Configurer GitHub Pages (optionnel)

Pour héberger la documentation :

1. **Settings** → **Pages**
2. **Source** : Deploy from a branch
3. **Branch** : main → /docs (si vous avez un dossier docs)
4. **Save**

### 4. Personnaliser le README

Le README contient déjà tout, mais vous pouvez ajouter :

- **Badges** (build status, version, license)
- **Screenshot** de l'app
- **Demo link** (après déploiement)
- **Votre nom/organisation**

### 5. Ajouter des Topics

Sur la page du repo, cliquer sur ⚙️ à côté de "About"

Ajouter des topics :
```
react-native, typescript, expo, mobile-app, aviation, 
africa, news, pwa, ios, android, web
```

## 📊 Badges pour README

Ajoutez ces badges en haut du README.md :

```markdown
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![React Native](https://img.shields.io/badge/React%20Native-0.73-blue.svg)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-~50.0-000020.svg)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![CI](https://github.com/YOUR_USERNAME/news-aero/actions/workflows/ci.yml/badge.svg)](https://github.com/YOUR_USERNAME/news-aero/actions/workflows/ci.yml)
```

## 🌿 Stratégie de Branches

### Workflow Git Flow

```
main (production)
  ↑
develop (développement)
  ↑
feature/* (nouvelles features)
bugfix/* (corrections)
hotfix/* (corrections urgentes)
```

### Créer la Branche Develop

```bash
# Créer develop depuis main
git checkout -b develop
git push -u origin develop

# Protéger les branches
# Aller sur GitHub → Settings → Branches → Add rule
# Branch name pattern: main
# ✓ Require pull request reviews before merging
# ✓ Require status checks to pass before merging
```

### Workflow de Développement

```bash
# 1. Créer une feature
git checkout develop
git checkout -b feature/my-new-feature

# 2. Développer et commiter
git add .
git commit -m "feat: add my new feature"

# 3. Pusher
git push -u origin feature/my-new-feature

# 4. Créer une Pull Request sur GitHub
# develop ← feature/my-new-feature

# 5. Après merge, supprimer la branche
git checkout develop
git pull
git branch -d feature/my-new-feature
```

## 🤝 Inviter des Collaborateurs

1. **Settings** → **Collaborators**
2. Cliquer **"Add people"**
3. Entrer le username GitHub
4. Choisir le rôle (Read, Write, Admin)

## 📝 Issues et Projects

### Créer des Issues

Templates déjà configurés dans `.github/ISSUE_TEMPLATE/` :
- 🐛 Bug Report
- ✨ Feature Request

### GitHub Projects (optionnel)

1. **Projects** → **New project**
2. Choisir template : **"Team backlog"**
3. Organiser vos issues en colonnes :
   - 📋 To Do
   - 🚧 In Progress
   - 👀 In Review
   - ✅ Done

## 🔐 Sécurité

### Activer Dependabot

Le repo va automatiquement suggérer d'activer Dependabot pour :
- Alertes de sécurité
- Mises à jour automatiques des dépendances

Cliquer **"Enable"** sur les suggestions.

### Activer Code Scanning

1. **Security** → **Code scanning**
2. **Set up** → **CodeQL Analysis**
3. Commit le workflow suggéré

## 📊 Analytics (optionnel)

### Activer GitHub Insights

Automatiquement disponible dans :
- **Insights** → **Traffic** : Vues et clones
- **Insights** → **Community** : Contributeurs
- **Insights** → **Network** : Graphe de commits

## 🌟 Rendre le Repo Populaire

### 1. README Attractif ✅ (déjà fait)
- Description claire
- Screenshots
- Badges
- Documentation complète

### 2. Ajouter une LICENSE ✅ (MIT déjà ajoutée)

### 3. Topics Pertinents
```
react-native, mobile-app, typescript, aviation, africa, 
news-app, pwa, expo, ios, android, web-app
```

### 4. Release Tags

```bash
# Créer une release
git tag -a v1.0.0 -m "🎉 Release v1.0.0 - Initial Release"
git push origin v1.0.0

# Sur GitHub
Releases → Create a new release → Tag: v1.0.0
Title: "v1.0.0 - Initial Release"
Description: (copier depuis CHANGELOG.md)
```

### 5. Partager

- LinkedIn
- Twitter
- Reddit (r/reactnative, r/expo)
- Dev.to
- Hacker News

## 📦 Commandes Git Utiles

```bash
# Vérifier le status
git status

# Voir l'historique
git log --oneline --graph

# Créer une branche
git checkout -b feature/nom

# Changer de branche
git checkout main

# Mettre à jour depuis origin
git pull origin main

# Voir les branches
git branch -a

# Supprimer une branche locale
git branch -d nom-branche

# Supprimer une branche remote
git push origin --delete nom-branche

# Annuler le dernier commit (garder les changements)
git reset --soft HEAD~1

# Voir les remotes
git remote -v

# Ajouter un remote
git remote add upstream https://github.com/original/repo.git
```

## 🔄 Workflow Complet d'une Feature

```bash
# 1. Mettre à jour develop
git checkout develop
git pull origin develop

# 2. Créer feature branch
git checkout -b feature/add-notifications

# 3. Développer...
# ... code, code, code ...

# 4. Commiter
git add .
git commit -m "feat(notifications): add push notifications"

# 5. Pusher
git push -u origin feature/add-notifications

# 6. Créer PR sur GitHub
# Aller sur GitHub → Pull Requests → New PR
# Base: develop ← Compare: feature/add-notifications

# 7. Review et merge
# Après approbation, merge sur GitHub

# 8. Cleanup local
git checkout develop
git pull origin develop
git branch -d feature/add-notifications
```

## ✅ Checklist Post-Upload

- [ ] Repo créé et code pushé
- [ ] README.md visible et formaté
- [ ] License ajoutée (MIT)
- [ ] Topics ajoutés
- [ ] Description du repo configurée
- [ ] GitHub Actions activées
- [ ] Branches protégées (main)
- [ ] Issues templates visibles
- [ ] PR template visible
- [ ] Dependabot activé
- [ ] Premier release tag créé
- [ ] Partagé sur les réseaux

## 🎉 Votre Repo est Prêt !

### URLs Importantes

```
Repository : https://github.com/YOUR_USERNAME/news-aero
Clone      : git clone https://github.com/YOUR_USERNAME/news-aero.git
Issues     : https://github.com/YOUR_USERNAME/news-aero/issues
Releases   : https://github.com/YOUR_USERNAME/news-aero/releases
Actions    : https://github.com/YOUR_USERNAME/news-aero/actions
```

### Prochaines Étapes

1. ⭐ **Star votre propre repo** (oui oui !)
2. 📝 **Créer votre première issue** pour tester
3. 🌿 **Créer la branche develop**
4. 🏷️ **Créer le tag v1.0.0**
5. 🚀 **Partager sur les réseaux**

---

**🎊 Félicitations ! NEWS AERO est maintenant sur GitHub !**

Pour toute question : consultez la [documentation Git](https://git-scm.com/doc) ou [GitHub Docs](https://docs.github.com)

