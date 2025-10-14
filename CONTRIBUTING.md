# Contributing to NEWS AERO

Merci de votre intérêt pour contribuer à NEWS AERO ! 🎉

## 📋 Table des Matières

- [Code de Conduite](#code-de-conduite)
- [Comment Contribuer](#comment-contribuer)
- [Processus de Pull Request](#processus-de-pull-request)
- [Standards de Code](#standards-de-code)
- [Conventions de Commit](#conventions-de-commit)
- [Structure des Branches](#structure-des-branches)

## 📜 Code de Conduite

En participant à ce projet, vous acceptez de respecter notre code de conduite :

- Être respectueux et inclusif
- Accepter les critiques constructives
- Se concentrer sur ce qui est le mieux pour la communauté
- Faire preuve d'empathie envers les autres membres

## 🤝 Comment Contribuer

### Signaler des Bugs

Si vous trouvez un bug, créez une issue avec :

1. **Titre clair** : Résumé du problème
2. **Description** : Explication détaillée
3. **Étapes de reproduction** :
   ```
   1. Aller sur '...'
   2. Cliquer sur '...'
   3. Faire défiler jusqu'à '...'
   4. Observer l'erreur
   ```
4. **Comportement attendu** : Ce qui devrait se passer
5. **Comportement actuel** : Ce qui se passe réellement
6. **Screenshots** : Si applicable
7. **Environnement** :
   - OS : [e.g. iOS 17.0, Android 13]
   - Device : [e.g. iPhone 14 Pro Max, Pixel 7]
   - App Version : [e.g. 1.0.0]

### Suggérer des Fonctionnalités

Pour suggérer une nouvelle fonctionnalité :

1. **Vérifier** qu'elle n'existe pas déjà dans les issues
2. **Créer une issue** avec le label `enhancement`
3. **Décrire** :
   - Le problème que ça résout
   - La solution proposée
   - Les alternatives considérées
   - Des maquettes si possible

### Proposer du Code

1. **Fork** le repository
2. **Créer** une branche depuis `develop`
3. **Coder** en suivant les standards
4. **Tester** votre code
5. **Commiter** avec des messages clairs
6. **Pusher** vers votre fork
7. **Créer** une Pull Request

## 🔄 Processus de Pull Request

### Avant de Soumettre

- [ ] Le code compile sans erreurs
- [ ] Tous les tests passent
- [ ] Le code suit les standards du projet
- [ ] La documentation est à jour
- [ ] Les traductions FR et EN sont complètes
- [ ] Pas de console.log en production

### Template de PR

```markdown
## Description
[Description claire des changements]

## Type de changement
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Comment tester
[Étapes pour tester les changements]

## Screenshots
[Si applicable]

## Checklist
- [ ] Code testé localement
- [ ] Tests unitaires ajoutés/mis à jour
- [ ] Documentation mise à jour
- [ ] Pas de conflits avec develop
- [ ] Traductions complètes (FR + EN)
```

### Review Process

1. Au moins 1 review d'un mainteneur requis
2. Tous les commentaires doivent être résolus
3. CI/CD doit passer (tests, lint)
4. Squash and merge dans develop

## 💻 Standards de Code

### TypeScript

```typescript
// ✅ Bon
interface UserProfile {
  id: string;
  name: string;
  email: string;
}

const getUserProfile = async (userId: string): Promise<UserProfile> => {
  // ...
};

// ❌ Mauvais
const getUserProfile = async (userId: any): Promise<any> => {
  // ...
};
```

### Components

```typescript
// ✅ Bon - Props typées, exported, documented
interface ButtonProps {
  /** Button text */
  title: string;
  /** Click handler */
  onPress: () => void;
  /** Button style variant */
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ title, onPress, variant = 'primary' }) => {
  // ...
};

// ❌ Mauvais - Pas de types, pas exported
const Button = ({ title, onPress }) => {
  // ...
};
```

### Styles

```typescript
// ✅ Bon - Utiliser les design tokens
const styles = StyleSheet.create({
  container: {
    padding: theme.spacing[4],
    backgroundColor: theme.colors.background.primary,
  },
});

// ❌ Mauvais - Valeurs en dur
const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
});
```

### Naming Conventions

- **Files**: PascalCase pour composants, camelCase pour utils
- **Components**: PascalCase (`ArticleCard`)
- **Functions**: camelCase (`getUserData`)
- **Constants**: UPPER_SNAKE_CASE (`API_BASE_URL`)
- **Private functions**: underscore prefix (`_handleInternalLogic`)

### Imports Order

```typescript
// 1. React & libraries
import React, { useState } from 'react';
import { View, Text } from 'react-native';

// 2. Third-party
import { useTranslation } from 'react-i18next';

// 3. Internal
import { theme } from '../theme';
import { Button } from '../components';

// 4. Types
import { Article } from '../types';

// 5. Styles (if separate file)
import { styles } from './styles';
```

## 📝 Conventions de Commit

Nous suivons [Conventional Commits](https://www.conventionalcommits.org/) :

### Format

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

### Types

- `feat`: Nouvelle fonctionnalité
- `fix`: Correction de bug
- `docs`: Documentation uniquement
- `style`: Changements de style (formatage)
- `refactor`: Refactoring sans changement de fonctionnalité
- `perf`: Amélioration de performance
- `test`: Ajout/modification de tests
- `chore`: Tâches de maintenance

### Exemples

```bash
feat(auth): add login with Google

fix(article): resolve image loading issue

docs(readme): update installation instructions

style(button): improve formatting

refactor(api): simplify error handling

perf(home): optimize article list rendering

test(input): add validation tests

chore(deps): update expo to 50.0.1
```

### Scope

Scopes principaux :
- `auth`: Authentification
- `article`: Gestion des articles
- `home`: Page d'accueil
- `search`: Recherche
- `profile`: Profil utilisateur
- `ui`: Composants UI
- `api`: Services API
- `i18n`: Internationalisation
- `nav`: Navigation

## 🌿 Structure des Branches

### Branches Principales

- `main`: Code en production
- `develop`: Développement en cours

### Branches de Fonctionnalité

```bash
feature/nom-de-la-fonctionnalite
bugfix/nom-du-bug
hotfix/nom-du-hotfix
refactor/nom-du-refactor
```

### Workflow

```bash
# Créer une branche depuis develop
git checkout develop
git pull origin develop
git checkout -b feature/my-new-feature

# Développer et commiter
git add .
git commit -m "feat(scope): description"

# Pusher
git push origin feature/my-new-feature

# Créer une PR vers develop
```

## 🧪 Tests

### Écrire des Tests

```typescript
import { render, fireEvent } from '@testing-library/react-native';
import { MyComponent } from '../MyComponent';

describe('MyComponent', () => {
  it('should render correctly', () => {
    const { getByText } = render(<MyComponent title="Test" />);
    expect(getByText('Test')).toBeTruthy();
  });

  it('should handle press', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <MyComponent title="Press" onPress={onPress} />
    );
    fireEvent.press(getByText('Press'));
    expect(onPress).toHaveBeenCalled();
  });
});
```

### Coverage

Minimum requis : **80%**

```bash
npm test -- --coverage
```

## 📚 Documentation

### JSDoc

```typescript
/**
 * Fetches user profile data
 * @param userId - The unique user identifier
 * @returns Promise resolving to UserProfile
 * @throws {Error} If user not found
 * @example
 * const profile = await getUserProfile('123');
 */
export const getUserProfile = async (userId: string): Promise<UserProfile> => {
  // ...
};
```

### README Updates

Si vous ajoutez une fonctionnalité majeure, mettez à jour :
- README.md
- DEVELOPMENT.md (si applicable)
- API.md (si changes API)

## 🎨 Design

### Ajouter des Couleurs

```typescript
// src/theme/colors.ts
export const colors = {
  // ...existing colors
  myNewColor: {
    main: '#FF6B6B',
    light: '#FF8787',
    dark: '#E85555',
  },
};
```

### Ajouter des Composants UI

1. Créer dans `src/components/`
2. Suivre le pattern existant
3. Exporter depuis `src/components/index.ts`
4. Ajouter des tests
5. Documenter l'usage

## 🌍 Traductions

### Ajouter une Clé

```json
// src/i18n/locales/fr.json
{
  "myFeature": {
    "title": "Mon Titre",
    "description": "Ma description"
  }
}

// src/i18n/locales/en.json
{
  "myFeature": {
    "title": "My Title",
    "description": "My description"
  }
}
```

## 📞 Contact

Questions ? Contactez :
- Email: dev@newsaero.com
- Discord: [NEWS AERO Dev](https://discord.gg/newsaero)

## 🙏 Remerciements

Merci à tous nos contributeurs ! 🎉

---

**Happy Coding!** ✨

