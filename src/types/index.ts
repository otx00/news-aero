// User Types
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  country: string;
  phone?: string;
  avatar?: string;
  subscription?: Subscription;
  isGuest?: boolean;
  preferences?: UserPreferences;
}

export interface Subscription {
  type: 'free' | 'premium' | 'pro';
  expiresAt: string;
}

export interface UserPreferences {
  categories: string[];
  regions: string[];
  language: 'fr' | 'en';
  notifications: boolean;
}

// Article Types
export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  images: string[];
  tags: string[];
  category: string;
  region: string;
  country: string;
  publishedAt: string;
  author: string;
  popularityScore: number;
  isSaved?: boolean;
  isRead?: boolean;
}

// Magazine Types
export interface Magazine {
  id: string;
  title: string;
  description: string;
  issueDate: string;
  coverImage: string;
  pdfUrl: string;
  pages: number;
}

// Onboarding Types
export interface OnboardingSlide {
  id: string;
  title: string;
  subtitle: string;
  image: any;
}

// Category Types
export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

// Region Types
export interface Region {
  id: string;
  name: string;
  countries: string[];
}

// Preference Option Types
export interface PreferenceOption {
  id: string;
  label: string;
  icon?: string;
}

// Filter Types
export interface SearchFilters {
  category?: string;
  region?: string;
  country?: string;
  startDate?: string;
  endDate?: string;
  searchTerm?: string;
}

// Navigation Types
export type RootStackParamList = {
  Onboarding: undefined;
  Login: undefined;
  SignUp: undefined;
  Preferences: { isFirstTime?: boolean };
  Main: undefined;
  ArticleDetail: { articleId: string };
};

export type MainTabParamList = {
  Home: undefined;
  LiveNews: undefined;
  EMagazine: undefined;
  Search: undefined;
  MySpace: undefined;
};

export type MySpaceStackParamList = {
  MySpaceHome: undefined;
  SavedArticles: undefined;
  History: undefined;
  Library: undefined;
  Calendar: undefined;
  Settings: undefined;
  Support: undefined;
  Jobs: undefined;
  About: undefined;
};

