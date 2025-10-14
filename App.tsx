import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Platform } from 'react-native';
import './src/i18n';
import { AuthProvider, useAuth } from './src/contexts/AuthContext';
import { AppProvider } from './src/contexts/AppContext';
import { onboardingAPI } from './src/services/api';
import { LoadingSpinner } from './src/components';
import { WebContainer } from './src/components/WebContainer';
import {
  OnboardingScreen,
  LoginScreen,
  SignUpScreen,
  PreferencesScreen,
  ArticleDetailScreen,
  SavedArticlesScreen,
} from './src/screens';
import { BottomTabNavigator } from './src/navigation/BottomTabNavigator';

type AppScreen =
  | 'onboarding'
  | 'login'
  | 'signup'
  | 'preferences'
  | 'main'
  | 'articleDetail'
  | 'savedArticles';

function AppContent() {
  const { user, isLoading } = useAuth();
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('onboarding');
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [checkingOnboarding, setCheckingOnboarding] = useState(true);

  useEffect(() => {
    checkOnboardingStatus();
  }, []);

  useEffect(() => {
    if (!isLoading && !checkingOnboarding) {
      if (user) {
        setCurrentScreen('main');
      } else if (isOnboarded) {
        setCurrentScreen('login');
      } else {
        setCurrentScreen('onboarding');
      }
    }
  }, [user, isLoading, isOnboarded, checkingOnboarding]);

  const checkOnboardingStatus = async () => {
    try {
      const onboarded = await onboardingAPI.isOnboarded();
      setIsOnboarded(onboarded);
    } catch (error) {
      console.error('Error checking onboarding:', error);
    } finally {
      setCheckingOnboarding(false);
    }
  };

  const handleOnboardingComplete = async () => {
    await onboardingAPI.setOnboarded(true);
    setIsOnboarded(true);
    setCurrentScreen('login');
  };

  const handleLoginSuccess = () => {
    setCurrentScreen('preferences');
  };

  const handleSignUpSuccess = () => {
    setCurrentScreen('preferences');
  };

  const handlePreferencesComplete = () => {
    setCurrentScreen('main');
  };

  const handleArticlePress = (articleId: string) => {
    setSelectedArticleId(articleId);
    setCurrentScreen('articleDetail');
  };

  const handleBackToMain = () => {
    setSelectedArticleId(null);
    setCurrentScreen('main');
  };

  const handleNavigate = (screen: string) => {
    if (screen === 'SavedArticles') {
      setCurrentScreen('savedArticles');
    } else if (screen === 'Preferences') {
      setCurrentScreen('preferences');
    }
    // Add more navigation handlers as needed
  };

  if (isLoading || checkingOnboarding) {
    return <LoadingSpinner fullScreen />;
  }

  const content = (
    <>
      <StatusBar style="dark" />
      {currentScreen === 'onboarding' && (
        <OnboardingScreen onComplete={handleOnboardingComplete} />
      )}
      {currentScreen === 'login' && (
        <LoginScreen
          onSuccess={handleLoginSuccess}
          onSignUp={() => setCurrentScreen('signup')}
          onGuestContinue={() => setCurrentScreen('preferences')}
        />
      )}
      {currentScreen === 'signup' && (
        <SignUpScreen
          onSuccess={handleSignUpSuccess}
          onLogin={() => setCurrentScreen('login')}
        />
      )}
      {currentScreen === 'preferences' && (
        <PreferencesScreen onComplete={handlePreferencesComplete} />
      )}
      {currentScreen === 'main' && (
        <BottomTabNavigator
          onArticlePress={handleArticlePress}
          onNavigate={handleNavigate}
        />
      )}
      {currentScreen === 'articleDetail' && selectedArticleId && (
        <ArticleDetailScreen articleId={selectedArticleId} onBack={handleBackToMain} />
      )}
      {currentScreen === 'savedArticles' && (
        <SavedArticlesScreen
          onArticlePress={handleArticlePress}
          onBack={handleBackToMain}
        />
      )}
    </>
  );

  // Wrap in WebContainer for desktop view
  if (Platform.OS === 'web') {
    return <WebContainer>{content}</WebContainer>;
  }

  return content;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AuthProvider>
          <AppProvider>
            <AppContent />
          </AppProvider>
        </AuthProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

