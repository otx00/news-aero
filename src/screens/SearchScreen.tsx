import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { theme } from '../theme';
import { Input, ArticleCard, LoadingSpinner, CategoryChip } from '../components';
import { articlesAPI, categoriesAPI, regionsAPI } from '../services/api';
import { Article, Category, Region } from '../types';

interface SearchScreenProps {
  onArticlePress: (articleId: string) => void;
}

export const SearchScreen: React.FC<SearchScreenProps> = ({ onArticlePress }) => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  const handleSearch = async (term: string) => {
    setSearchTerm(term);
    if (term.length < 2) {
      setResults([]);
      return;
    }

    setLoading(true);
    try {
      const articles = await articlesAPI.searchArticles(term);
      setResults(articles);
    } catch (error) {
      console.error('Search error:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderArticle = ({ item }: { item: Article }) => (
    <ArticleCard
      article={item}
      onPress={() => onArticlePress(item.id)}
      variant="compact"
    />
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.title}>{t('search.title')}</Text>
      <Input
        placeholder={t('search.placeholder')}
        value={searchTerm}
        onChangeText={handleSearch}
        leftIcon={<Text style={styles.searchIcon}>🔍</Text>}
        style={styles.searchInput}
      />
      
      <TouchableOpacity
        style={styles.filterButton}
        onPress={() => setShowFilters(!showFilters)}
      >
        <Text style={styles.filterIcon}>⚙️</Text>
        <Text style={styles.filterText}>{t('home.filters.title')}</Text>
      </TouchableOpacity>

      {searchTerm && (
        <Text style={styles.resultsCount}>
          {results.length} {t('search.results')}
        </Text>
      )}
    </View>
  );

  const renderEmpty = () => {
    if (loading) return null;
    
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyIcon}>🔍</Text>
        <Text style={styles.emptyText}>
          {searchTerm ? t('search.noResults') : t('search.placeholder')}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={results}
        renderItem={renderArticle}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      />
      {loading && <LoadingSpinner />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.primary,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: theme.spacing[6],
    paddingBottom: theme.spacing[8],
  },
  header: {
    paddingTop: theme.spacing[12],
    marginBottom: theme.spacing[6],
  },
  title: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[6],
  },
  searchInput: {
    marginBottom: theme.spacing[4],
  },
  searchIcon: {
    fontSize: 20,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing[3],
    backgroundColor: theme.colors.background.secondary,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing[4],
  },
  filterIcon: {
    fontSize: 20,
    marginRight: theme.spacing[2],
  },
  filterText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    fontWeight: theme.typography.fontWeight.medium,
  },
  resultsCount: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.tertiary,
    marginBottom: theme.spacing[4],
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: theme.spacing[20],
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: theme.spacing[4],
  },
  emptyText: {
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.text.tertiary,
    textAlign: 'center',
  },
});

