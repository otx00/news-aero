import { authAPI, articlesAPI, preferencesAPI } from '../../src/services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  setItem: jest.fn(() => Promise.resolve()),
  getItem: jest.fn(() => Promise.resolve(null)),
  removeItem: jest.fn(() => Promise.resolve()),
  multiRemove: jest.fn(() => Promise.resolve()),
}));

describe('Auth API', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should login user successfully', async () => {
    const user = await authAPI.login('test@example.com', 'password123');
    
    expect(user).toBeDefined();
    expect(user.email).toBe('test@example.com');
    expect(AsyncStorage.setItem).toHaveBeenCalled();
  });

  it('should create guest user', async () => {
    const guestUser = await authAPI.loginAsGuest();
    
    expect(guestUser).toBeDefined();
    expect(guestUser.isGuest).toBe(true);
    expect(AsyncStorage.setItem).toHaveBeenCalled();
  });

  it('should logout user', async () => {
    await authAPI.logout();
    
    expect(AsyncStorage.multiRemove).toHaveBeenCalled();
  });
});

describe('Articles API', () => {
  it('should fetch articles', async () => {
    const articles = await articlesAPI.getArticles();
    
    expect(articles).toBeDefined();
    expect(Array.isArray(articles)).toBe(true);
    expect(articles.length).toBeGreaterThan(0);
  });

  it('should fetch article by ID', async () => {
    const article = await articlesAPI.getArticleById('1');
    
    expect(article).toBeDefined();
    expect(article?.id).toBe('1');
  });

  it('should fetch popular articles', async () => {
    const articles = await articlesAPI.getPopularArticles(5);
    
    expect(articles).toBeDefined();
    expect(articles.length).toBeLessThanOrEqual(5);
  });

  it('should search articles', async () => {
    const articles = await articlesAPI.searchArticles('Ethiopian');
    
    expect(articles).toBeDefined();
    expect(Array.isArray(articles)).toBe(true);
  });
});

describe('Preferences API', () => {
  it('should save preferences', async () => {
    const preferences = {
      categories: ['airlines', 'airports'],
      regions: ['west', 'central'],
      language: 'fr' as const,
      notifications: true,
    };

    await preferencesAPI.savePreferences(preferences);
    
    expect(AsyncStorage.setItem).toHaveBeenCalled();
  });
});

