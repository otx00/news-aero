import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { theme } from '../theme';
import { ArticleCard, CategoryChip, LoadingSpinner } from '../components';
import { useAuth } from '../contexts/AuthContext';
import { articlesAPI, categoriesAPI, magazinesAPI } from '../services/api';
import { Article, Category, Magazine } from '../types';

interface HomeScreenProps {
  onArticlePress: (articleId: string) => void;
  onSearchPress: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onArticlePress,
  onSearchPress,
}) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [flashNews, setFlashNews] = useState<Article[]>([]);
  const [recentArticles, setRecentArticles] = useState<Article[]>([]);
  const [popularArticles, setPopularArticles] = useState<Article[]>([]);
  const [magazines, setMagazines] = useState<Magazine[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [categoriesData, recentData, popularData, magazinesData] = await Promise.all([
        categoriesAPI.getCategories(),
        articlesAPI.getRecentArticles(10),
        articlesAPI.getPopularArticles(5),
        magazinesAPI.getMagazines(),
      ]);

      setCategories(categoriesData);
      setRecentArticles(recentData);
      setPopularArticles(popularData);
      setFlashNews(recentData.slice(0, 3));
      setMagazines(magazinesData);
    } catch (error) {
      console.error('Error loading home data:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderCategoryItem = ({ item }: { item: Category }) => (
    <CategoryChip
      key={item.id}
      label={item.name}
      icon={item.icon}
      selected={selectedCategory === item.id}
      onPress={() => setSelectedCategory(item.id === selectedCategory ? null : item.id)}
      style={styles.categoryChip}
    />
  );

  const renderHeader = () => (
    <View>
      {/* Header with profile and subscription */}
      <View style={styles.topHeader}>
        <View>
          <Text style={styles.greeting}>
            {t('home.title')} {user?.firstName ? `, ${user.firstName}` : ''}
          </Text>
          {user?.subscription && (
            <Text style={styles.subscription}>
              {user.subscription.type.toUpperCase()}
            </Text>
          )}
        </View>
        <TouchableOpacity style={styles.profileButton}>
          <Text style={styles.profileIcon}>👤</Text>
        </TouchableOpacity>
      </View>

      {/* Search bar */}
      <TouchableOpacity style={styles.searchBar} onPress={onSearchPress}>
        <Text style={styles.searchIcon}>🔍</Text>
        <Text style={styles.searchPlaceholder}>{t('home.search')}</Text>
      </TouchableOpacity>

      {/* Categories */}
      <View style={styles.categoriesSection}>
        <Text style={styles.sectionTitle}>{t('home.categories')}</Text>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={categories}
          renderItem={renderCategoryItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      {/* Flash News */}
      {flashNews.length > 0 && (
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('home.flashNews')}</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>{t('home.seeAll')}</Text>
            </TouchableOpacity>
          </View>
          {flashNews[0] && (
            <ArticleCard
              article={flashNews[0]}
              onPress={() => onArticlePress(flashNews[0].id)}
              variant="featured"
            />
          )}
        </View>
      )}

      {/* Popular Articles */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{t('home.popularNews')}</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>{t('home.seeAll')}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderArticle = ({ item }: { item: Article }) => (
    <ArticleCard
      article={item}
      onPress={() => onArticlePress(item.id)}
      variant="default"
    />
  );

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={popularArticles}
        renderItem={renderArticle}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  scrollContent: {
    paddingBottom: theme.spacing[8],
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing[6],
    paddingTop: theme.spacing[12],
    paddingBottom: theme.spacing[6],
  },
  greeting: {
    fontSize: theme.typography.fontSize['2xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
  },
  subscription: {
    fontSize: theme.typography.fontSize.xs,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.primary.main,
    marginTop: theme.spacing[1],
  },
  profileButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primary.light,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileIcon: {
    fontSize: 24,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: theme.spacing[6],
    marginBottom: theme.spacing[6],
    padding: theme.spacing[4],
    backgroundColor: theme.colors.background.secondary,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border.light,
  },
  searchIcon: {
    fontSize: 20,
    marginRight: theme.spacing[3],
  },
  searchPlaceholder: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.tertiary,
  },
  categoriesSection: {
    marginBottom: theme.spacing[6],
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    paddingHorizontal: theme.spacing[6],
    marginBottom: theme.spacing[4],
  },
  categoriesList: {
    paddingHorizontal: theme.spacing[6],
  },
  categoryChip: {
    marginRight: theme.spacing[2],
  },
  section: {
    marginBottom: theme.spacing[6],
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing[6],
    marginBottom: theme.spacing[4],
  },
  seeAll: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.primary.main,
    fontWeight: theme.typography.fontWeight.semibold,
  },
});

