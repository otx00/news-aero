import React, { createContext, useContext, useState, useEffect } from 'react';
import { Article, UserPreferences } from '../types';
import { articlesAPI, preferencesAPI } from '../services/api';

interface AppContextType {
  savedArticles: Article[];
  readArticles: Article[];
  preferences: UserPreferences | null;
  saveArticle: (articleId: string) => Promise<void>;
  unsaveArticle: (articleId: string) => Promise<void>;
  markAsRead: (articleId: string) => Promise<void>;
  savePreferences: (prefs: UserPreferences) => Promise<void>;
  isArticleSaved: (articleId: string) => boolean;
  isArticleRead: (articleId: string) => boolean;
  refreshSavedArticles: () => Promise<void>;
  refreshReadArticles: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [savedArticles, setSavedArticles] = useState<Article[]>([]);
  const [readArticles, setReadArticles] = useState<Article[]>([]);
  const [preferences, setPreferences] = useState<UserPreferences | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [saved, read, prefs] = await Promise.all([
        articlesAPI.getSavedArticles(),
        articlesAPI.getReadArticles(),
        preferencesAPI.getPreferences(),
      ]);
      setSavedArticles(saved);
      setReadArticles(read);
      setPreferences(prefs);
    } catch (error) {
      console.error('Error loading app data:', error);
    }
  };

  const saveArticle = async (articleId: string) => {
    try {
      await articlesAPI.saveArticle(articleId);
      await refreshSavedArticles();
    } catch (error) {
      console.error('Error saving article:', error);
      throw error;
    }
  };

  const unsaveArticle = async (articleId: string) => {
    try {
      await articlesAPI.unsaveArticle(articleId);
      await refreshSavedArticles();
    } catch (error) {
      console.error('Error unsaving article:', error);
      throw error;
    }
  };

  const markAsRead = async (articleId: string) => {
    try {
      await articlesAPI.markAsRead(articleId);
      await refreshReadArticles();
    } catch (error) {
      console.error('Error marking article as read:', error);
      throw error;
    }
  };

  const savePreferences = async (prefs: UserPreferences) => {
    try {
      await preferencesAPI.savePreferences(prefs);
      setPreferences(prefs);
    } catch (error) {
      console.error('Error saving preferences:', error);
      throw error;
    }
  };

  const isArticleSaved = (articleId: string): boolean => {
    return savedArticles.some((article) => article.id === articleId);
  };

  const isArticleRead = (articleId: string): boolean => {
    return readArticles.some((article) => article.id === articleId);
  };

  const refreshSavedArticles = async () => {
    const saved = await articlesAPI.getSavedArticles();
    setSavedArticles(saved);
  };

  const refreshReadArticles = async () => {
    const read = await articlesAPI.getReadArticles();
    setReadArticles(read);
  };

  const value = {
    savedArticles,
    readArticles,
    preferences,
    saveArticle,
    unsaveArticle,
    markAsRead,
    savePreferences,
    isArticleSaved,
    isArticleRead,
    refreshSavedArticles,
    refreshReadArticles,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

