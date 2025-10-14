import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  mockArticles,
  mockMagazines,
  mockCategories,
  mockRegions,
  mockPreferenceOptions,
  filterArticles,
  getPopularArticles,
  getRecentArticles,
} from './mockData';
import { Article, Magazine, User, UserPreferences } from '../types';

/**
 * Mock API Service
 * Simulates API calls with local data and AsyncStorage
 */

const STORAGE_KEYS = {
  USER: '@newsaero:user',
  SAVED_ARTICLES: '@newsaero:saved_articles',
  READ_ARTICLES: '@newsaero:read_articles',
  PREFERENCES: '@newsaero:preferences',
  IS_ONBOARDED: '@newsaero:is_onboarded',
};

// Simulate network delay
const delay = (ms: number = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// Auth API
export const authAPI = {
  login: async (email: string, password: string): Promise<User> => {
    await delay();
    // Simulate login (in real app, this would call backend)
    const user: User = {
      id: '1',
      firstName: 'Jean',
      lastName: 'Kouassi',
      email,
      country: 'Côte d\'Ivoire',
      subscription: {
        type: 'premium',
        expiresAt: '2025-12-31',
      },
    };
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    return user;
  },

  signup: async (userData: Partial<User>): Promise<User> => {
    await delay();
    const user: User = {
      id: Date.now().toString(),
      ...userData,
    } as User;
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    return user;
  },

  loginAsGuest: async (): Promise<User> => {
    await delay();
    const guestUser: User = {
      id: 'guest',
      firstName: 'Visiteur',
      lastName: '',
      email: '',
      country: '',
      isGuest: true,
    };
    await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(guestUser));
    return guestUser;
  },

  logout: async (): Promise<void> => {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.USER,
      STORAGE_KEYS.SAVED_ARTICLES,
      STORAGE_KEYS.READ_ARTICLES,
    ]);
  },

  getCurrentUser: async (): Promise<User | null> => {
    const userData = await AsyncStorage.getItem(STORAGE_KEYS.USER);
    return userData ? JSON.parse(userData) : null;
  },
};

// Onboarding API
export const onboardingAPI = {
  setOnboarded: async (value: boolean): Promise<void> => {
    await AsyncStorage.setItem(STORAGE_KEYS.IS_ONBOARDED, JSON.stringify(value));
  },

  isOnboarded: async (): Promise<boolean> => {
    const value = await AsyncStorage.getItem(STORAGE_KEYS.IS_ONBOARDED);
    return value ? JSON.parse(value) : false;
  },
};

// Preferences API
export const preferencesAPI = {
  savePreferences: async (preferences: UserPreferences): Promise<void> => {
    await delay(300);
    await AsyncStorage.setItem(STORAGE_KEYS.PREFERENCES, JSON.stringify(preferences));
  },

  getPreferences: async (): Promise<UserPreferences | null> => {
    const prefs = await AsyncStorage.getItem(STORAGE_KEYS.PREFERENCES);
    return prefs ? JSON.parse(prefs) : null;
  },

  getPreferenceOptions: async () => {
    await delay(200);
    return mockPreferenceOptions;
  },
};

// Articles API
export const articlesAPI = {
  getArticles: async (filters?: any): Promise<Article[]> => {
    await delay();
    if (filters) {
      return filterArticles(mockArticles, filters);
    }
    return mockArticles;
  },

  getArticleById: async (id: string): Promise<Article | undefined> => {
    await delay();
    return mockArticles.find((article) => article.id === id);
  },

  getPopularArticles: async (limit: number = 5): Promise<Article[]> => {
    await delay();
    return getPopularArticles(mockArticles, limit);
  },

  getRecentArticles: async (limit: number = 5): Promise<Article[]> => {
    await delay();
    return getRecentArticles(mockArticles, limit);
  },

  searchArticles: async (searchTerm: string): Promise<Article[]> => {
    await delay();
    return filterArticles(mockArticles, { searchTerm });
  },

  saveArticle: async (articleId: string): Promise<void> => {
    const saved = await AsyncStorage.getItem(STORAGE_KEYS.SAVED_ARTICLES);
    const savedIds: string[] = saved ? JSON.parse(saved) : [];
    if (!savedIds.includes(articleId)) {
      savedIds.push(articleId);
      await AsyncStorage.setItem(STORAGE_KEYS.SAVED_ARTICLES, JSON.stringify(savedIds));
    }
  },

  unsaveArticle: async (articleId: string): Promise<void> => {
    const saved = await AsyncStorage.getItem(STORAGE_KEYS.SAVED_ARTICLES);
    const savedIds: string[] = saved ? JSON.parse(saved) : [];
    const filtered = savedIds.filter((id) => id !== articleId);
    await AsyncStorage.setItem(STORAGE_KEYS.SAVED_ARTICLES, JSON.stringify(filtered));
  },

  getSavedArticles: async (): Promise<Article[]> => {
    const saved = await AsyncStorage.getItem(STORAGE_KEYS.SAVED_ARTICLES);
    const savedIds: string[] = saved ? JSON.parse(saved) : [];
    return mockArticles.filter((article) => savedIds.includes(article.id));
  },

  markAsRead: async (articleId: string): Promise<void> => {
    const read = await AsyncStorage.getItem(STORAGE_KEYS.READ_ARTICLES);
    const readIds: string[] = read ? JSON.parse(read) : [];
    if (!readIds.includes(articleId)) {
      readIds.push(articleId);
      await AsyncStorage.setItem(STORAGE_KEYS.READ_ARTICLES, JSON.stringify(readIds));
    }
  },

  getReadArticles: async (): Promise<Article[]> => {
    const read = await AsyncStorage.getItem(STORAGE_KEYS.READ_ARTICLES);
    const readIds: string[] = read ? JSON.parse(read) : [];
    return mockArticles.filter((article) => readIds.includes(article.id));
  },
};

// Magazines API
export const magazinesAPI = {
  getMagazines: async (): Promise<Magazine[]> => {
    await delay();
    return mockMagazines;
  },

  getMagazineById: async (id: string): Promise<Magazine | undefined> => {
    await delay();
    return mockMagazines.find((mag) => mag.id === id);
  },

  getLatestMagazine: async (): Promise<Magazine | undefined> => {
    await delay();
    return mockMagazines[0];
  },
};

// Categories API
export const categoriesAPI = {
  getCategories: async () => {
    await delay(200);
    return mockCategories;
  },
};

// Regions API
export const regionsAPI = {
  getRegions: async () => {
    await delay(200);
    return mockRegions;
  },
};

