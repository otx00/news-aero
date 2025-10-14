# Guide de Développement - NEWS AERO

## 🛠️ Configuration de l'Environnement de Développement

### Prérequis Détaillés

#### macOS (pour développement iOS + Android)
```bash
# Installer Homebrew
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Installer Node.js avec nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18

# Installer Watchman
brew install watchman

# Installer Xcode (depuis App Store)
# Installer Xcode Command Line Tools
xcode-select --install

# Installer CocoaPods
sudo gem install cocoapods
```

#### Windows (pour développement Android)
```bash
# Installer Node.js depuis nodejs.org

# Installer Chocolatey (gestionnaire de paquets)
# Puis installer les outils nécessaires
choco install -y nodejs.install python2 jdk8

# Télécharger Android Studio
# https://developer.android.com/studio
```

### Configuration Expo

```bash
# Installer Expo CLI globalement
npm install -g expo-cli

# Se connecter à Expo (optionnel mais recommandé)
expo login

# Installer EAS CLI pour les builds
npm install -g eas-cli
```

## 📁 Structure du Code

### Conventions de Nommage

- **Fichiers** : PascalCase pour composants (`Button.tsx`), camelCase pour utilitaires (`api.ts`)
- **Composants React** : PascalCase (`ArticleCard`)
- **Hooks** : camelCase avec préfixe `use` (`useAuth`)
- **Constants** : UPPER_SNAKE_CASE (`API_BASE_URL`)
- **Types/Interfaces** : PascalCase (`User`, `Article`)

### Organisation des Imports

```typescript
// 1. Imports React et bibliothèques externes
import React, { useState, useEffect } from 'react';
import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';

// 2. Imports relatifs au projet
import { theme } from '../theme';
import { Button, Input } from '../components';
import { useAuth } from '../contexts/AuthContext';
import { Article } from '../types';

// 3. Imports de styles
import { styles } from './styles';
```

## 🎨 Guide des Design Tokens

### Utilisation des Couleurs

```typescript
import { theme } from '../theme';

// ✅ Bon
backgroundColor: theme.colors.primary.main

// ❌ Mauvais
backgroundColor: '#0057B8'
```

### Spacing

```typescript
// ✅ Bon - utiliser les tokens
padding: theme.spacing[4]        // 16px
marginBottom: theme.spacing[6]   // 24px

// ❌ Mauvais - valeurs en dur
padding: 16
marginBottom: 24
```

### Typographie

```typescript
// ✅ Bon
fontSize: theme.typography.fontSize.xl
fontWeight: theme.typography.fontWeight.bold

// ❌ Mauvais
fontSize: 20
fontWeight: '700'
```

## 🧩 Création de Composants

### Template de Composant

```typescript
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';

interface MyComponentProps {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
}

export const MyComponent: React.FC<MyComponentProps> = ({
  title,
  onPress,
  disabled = false,
}) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: theme.spacing[4],
    backgroundColor: theme.colors.background.primary,
  },
  title: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
  },
});
```

### Composants Réutilisables

Tous les composants réutilisables doivent :
1. Avoir une interface TypeScript claire
2. Utiliser les design tokens
3. Accepter des props de style optionnelles
4. Être documentés avec JSDoc
5. Avoir des tests unitaires

## 🔄 Gestion d'État

### Context API

```typescript
// Création d'un Context
import React, { createContext, useContext, useState } from 'react';

interface MyContextType {
  value: string;
  setValue: (value: string) => void;
}

const MyContext = createContext<MyContextType | undefined>(undefined);

export const MyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [value, setValue] = useState('');

  return (
    <MyContext.Provider value={{ value, setValue }}>
      {children}
    </MyContext.Provider>
  );
};

export const useMyContext = () => {
  const context = useContext(MyContext);
  if (context === undefined) {
    throw new Error('useMyContext must be used within MyProvider');
  }
  return context;
};
```

### AsyncStorage

```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

// Sauvegarder
await AsyncStorage.setItem('@key', JSON.stringify(data));

// Récupérer
const value = await AsyncStorage.getItem('@key');
const data = value ? JSON.parse(value) : null;

// Supprimer
await AsyncStorage.removeItem('@key');

// Supprimer multiple
await AsyncStorage.multiRemove(['@key1', '@key2']);
```

## 🌐 Internationalisation

### Ajouter une Nouvelle Clé

1. Ajouter dans `src/i18n/locales/fr.json` :
```json
{
  "myFeature": {
    "title": "Mon Titre",
    "description": "Ma description"
  }
}
```

2. Ajouter la traduction anglaise dans `en.json`

3. Utiliser dans le code :
```typescript
const { t } = useTranslation();
<Text>{t('myFeature.title')}</Text>
```

### Interpolation

```json
{
  "welcome": "Bienvenue {{name}}"
}
```

```typescript
t('welcome', { name: 'Jean' })
// → "Bienvenue Jean"
```

## 🔌 Intégration API

### Créer un Nouveau Service

```typescript
// src/services/myApi.ts
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const myAPI = {
  getData: async (): Promise<MyData[]> => {
    await delay(500); // Simulate network
    
    // En développement : retourner mock data
    if (__DEV__) {
      return mockData;
    }
    
    // En production : appel API réel
    const response = await fetch(`${API_URL}/endpoint`);
    return response.json();
  },
};
```

## 🧪 Tests

### Tester un Composant

```typescript
import { render, fireEvent } from '@testing-library/react-native';
import { MyComponent } from '../MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    const { getByText } = render(<MyComponent title="Test" />);
    expect(getByText('Test')).toBeTruthy();
  });

  it('handles press events', () => {
    const onPress = jest.fn();
    const { getByText } = render(
      <MyComponent title="Press Me" onPress={onPress} />
    );
    
    fireEvent.press(getByText('Press Me'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
```

### Tester avec Context

```typescript
import { AuthProvider } from '../contexts/AuthContext';

const Wrapper = ({ children }) => (
  <AuthProvider>{children}</AuthProvider>
);

render(<MyComponent />, { wrapper: Wrapper });
```

## 🐛 Debugging

### React Native Debugger

```bash
# Installer
brew install --cask react-native-debugger

# Lancer
open "rndebugger://set-debugger-loc?host=localhost&port=19000"
```

### Flipper

Flipper est intégré avec React Native pour le debugging avancé :
- Network inspector
- Layout inspector
- Redux/Context inspector
- Logs

### Console Logs

```typescript
// ✅ Bon - utiliser des logs informatifs
console.log('[HomeScreen] Loading articles...', { count: articles.length });

// ❌ Mauvais - logs non informatifs
console.log('test');
```

## 📱 Tests sur Appareils

### iOS Simulator

```bash
# Lister les simulateurs disponibles
xcrun simctl list devices

# Lancer un simulateur spécifique
expo start --ios
```

### Android Emulator

```bash
# Lister les AVD disponibles
emulator -list-avds

# Lancer un émulateur
emulator -avd Pixel_5_API_31

# Ou avec Expo
expo start --android
```

### Device Testing

```bash
# Installer Expo Go sur votre appareil
# iOS: App Store
# Android: Play Store

# Scanner le QR code affiché par 'expo start'
```

## 🔧 Performance

### Optimisation des Re-renders

```typescript
// Utiliser React.memo pour les composants purs
export const ArticleCard = React.memo<ArticleCardProps>(({ article }) => {
  // ...
});

// Utiliser useCallback pour les fonctions passées en props
const handlePress = useCallback(() => {
  onArticlePress(article.id);
}, [article.id, onArticlePress]);

// Utiliser useMemo pour les calculs coûteux
const sortedArticles = useMemo(() => {
  return articles.sort((a, b) => b.popularityScore - a.popularityScore);
}, [articles]);
```

### Images

```typescript
// ✅ Bon - spécifier les dimensions
<Image
  source={{ uri: imageUrl }}
  style={{ width: 300, height: 200 }}
  resizeMode="cover"
/>

// Utiliser FastImage pour de meilleures performances (optionnel)
```

## 🎯 Best Practices

### 1. TypeScript Strict Mode

```typescript
// Toujours typer les props et le state
interface Props {
  title: string;
  count?: number; // optionnel
}

// Éviter 'any'
// ❌ Mauvais
const data: any = fetchData();

// ✅ Bon
const data: Article[] = await fetchData();
```

### 2. Error Handling

```typescript
try {
  const data = await api.getData();
  setData(data);
} catch (error) {
  console.error('[MyScreen] Error loading data:', error);
  // Afficher un message d'erreur à l'utilisateur
  Alert.alert('Erreur', 'Impossible de charger les données');
}
```

### 3. Loading States

```typescript
const [loading, setLoading] = useState(true);

useEffect(() => {
  loadData();
}, []);

const loadData = async () => {
  setLoading(true);
  try {
    const data = await api.getData();
    setData(data);
  } finally {
    setLoading(false);
  }
};

if (loading) {
  return <LoadingSpinner />;
}
```

### 4. Accessibility

```typescript
<TouchableOpacity
  accessible={true}
  accessibilityLabel="Sauvegarder l'article"
  accessibilityRole="button"
  accessibilityState={{ disabled: isSaving }}
>
  <Text>Sauvegarder</Text>
</TouchableOpacity>
```

## 📦 Build & Release

### Version Bump

```bash
# Incrémenter la version dans app.json et package.json
# Suivre Semantic Versioning: MAJOR.MINOR.PATCH
```

### EAS Build

```bash
# Configuration initiale
eas build:configure

# Build iOS
eas build --platform ios --profile production

# Build Android
eas build --platform android --profile production

# Build les deux
eas build --platform all --profile production
```

### Over-the-Air Updates

```bash
# Publier une mise à jour OTA
eas update --branch production --message "Fix bug XYZ"
```

## 🔍 Code Review Checklist

- [ ] Code TypeScript strict sans 'any'
- [ ] Utilisation des design tokens (pas de valeurs en dur)
- [ ] Tests unitaires pour nouvelles features
- [ ] Traductions FR + EN
- [ ] Pas de console.log en production
- [ ] Error handling approprié
- [ ] Loading states
- [ ] Accessibilité
- [ ] Performance (React.memo, useCallback si nécessaire)
- [ ] Documentation des fonctions complexes

## 🆘 Résolution de Problèmes

### "Module not found"

```bash
# Nettoyer le cache
expo start -c

# Ou
rm -rf node_modules
npm install
```

### "Metro bundler crashed"

```bash
# Redémarrer Metro
r # dans le terminal Expo
```

### "iOS build failed"

```bash
# Nettoyer le build iOS
cd ios && pod install && cd ..
expo start -c
```

### "Android build failed"

```bash
# Nettoyer Gradle
cd android && ./gradlew clean && cd ..
```

---

Pour plus d'informations, consulter :
- [Documentation React Native](https://reactnative.dev/)
- [Documentation Expo](https://docs.expo.dev/)
- [Documentation TypeScript](https://www.typescriptlang.org/docs/)

