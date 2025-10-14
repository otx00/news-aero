import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Share,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { theme } from '../theme';
import { Button, LoadingSpinner, CategoryChip } from '../components';
import { useApp } from '../contexts/AppContext';
import { articlesAPI } from '../services/api';
import { Article } from '../types';

interface ArticleDetailScreenProps {
  articleId: string;
  onBack: () => void;
}

export const ArticleDetailScreen: React.FC<ArticleDetailScreenProps> = ({
  articleId,
  onBack,
}) => {
  const { t } = useTranslation();
  const { saveArticle, unsaveArticle, markAsRead, isArticleSaved } = useApp();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    loadArticle();
  }, [articleId]);

  const loadArticle = async () => {
    try {
      const data = await articlesAPI.getArticleById(articleId);
      if (data) {
        setArticle(data);
        setIsSaved(isArticleSaved(articleId));
        await markAsRead(articleId);
      }
    } catch (error) {
      console.error('Error loading article:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!article) return;

    try {
      if (isSaved) {
        await unsaveArticle(article.id);
        setIsSaved(false);
      } else {
        await saveArticle(article.id);
        setIsSaved(true);
      }
    } catch (error) {
      console.error('Error toggling save:', error);
    }
  };

  const handleShare = async () => {
    if (!article) return;

    try {
      await Share.share({
        message: `${article.title}\n\n${article.summary}\n\nLire sur NEWS AERO`,
        title: article.title,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const calculateReadTime = (content: string): number => {
    const wordsPerMinute = 200;
    const words = content.split(/\s+/).length;
    return Math.ceil(words / wordsPerMinute);
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  if (!article) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Article non trouvé</Text>
        <Button title="Retour" onPress={onBack} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header with back button */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.actionButton} onPress={handleSave}>
              <Text style={styles.actionIcon}>{isSaved ? '❤️' : '🤍'}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
              <Text style={styles.actionIcon}>↗️</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Featured Image */}
        {article.images[0] && (
          <Image source={{ uri: article.images[0] }} style={styles.featuredImage} />
        )}

        {/* Article Content */}
        <View style={styles.content}>
          {/* Category and Region */}
          <View style={styles.meta}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{article.category.toUpperCase()}</Text>
            </View>
            <Text style={styles.region}>{article.region}</Text>
          </View>

          {/* Title */}
          <Text style={styles.title}>{article.title}</Text>

          {/* Metadata */}
          <View style={styles.metadata}>
            <Text style={styles.metaText}>
              {t('article.publishedOn')} {formatDate(article.publishedAt)}
            </Text>
            <Text style={styles.metaText}>
              {t('article.by')} {article.author}
            </Text>
            <Text style={styles.metaText}>
              {t('article.readTime', { minutes: calculateReadTime(article.content) })}
            </Text>
          </View>

          {/* Summary */}
          <Text style={styles.summary}>{article.summary}</Text>

          {/* Content */}
          <Text style={styles.bodyText}>{article.content}</Text>

          {/* Tags */}
          {article.tags.length > 0 && (
            <View style={styles.tagsSection}>
              <Text style={styles.tagsTitle}>{t('article.tags')}</Text>
              <View style={styles.tags}>
                {article.tags.map((tag, index) => (
                  <View key={index} style={styles.tag}>
                    <Text style={styles.tagText}>#{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Related Articles */}
          <View style={styles.relatedSection}>
            <Text style={styles.relatedTitle}>{t('article.relatedArticles')}</Text>
            <Text style={styles.relatedPlaceholder}>Section à venir...</Text>
          </View>
        </View>
      </ScrollView>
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing[6],
    paddingTop: theme.spacing[12],
    paddingBottom: theme.spacing[4],
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.background.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: theme.colors.text.primary,
  },
  headerActions: {
    flexDirection: 'row',
    gap: theme.spacing[2],
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.background.secondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 20,
  },
  featuredImage: {
    width: '100%',
    height: 300,
    backgroundColor: theme.colors.neutral.gray200,
  },
  content: {
    paddingHorizontal: theme.spacing[6],
    paddingTop: theme.spacing[6],
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing[4],
  },
  categoryBadge: {
    backgroundColor: theme.colors.primary.main,
    paddingHorizontal: theme.spacing[3],
    paddingVertical: theme.spacing[1],
    borderRadius: theme.borderRadius.sm,
  },
  categoryText: {
    color: theme.colors.neutral.white,
    fontSize: theme.typography.fontSize.xs,
    fontWeight: theme.typography.fontWeight.bold,
  },
  region: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.tertiary,
  },
  title: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[4],
    lineHeight: theme.typography.lineHeight['4xl'],
  },
  metadata: {
    marginBottom: theme.spacing[5],
  },
  metaText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.tertiary,
    marginBottom: theme.spacing[1],
  },
  summary: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.lineHeight['2xl'],
    marginBottom: theme.spacing[6],
  },
  bodyText: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
    lineHeight: theme.typography.lineHeight['2xl'],
    marginBottom: theme.spacing[8],
  },
  tagsSection: {
    marginBottom: theme.spacing[8],
  },
  tagsTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[3],
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: theme.colors.background.secondary,
    paddingHorizontal: theme.spacing[3],
    paddingVertical: theme.spacing[2],
    borderRadius: theme.borderRadius.md,
    marginRight: theme.spacing[2],
    marginBottom: theme.spacing[2],
  },
  tagText: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.primary.main,
    fontWeight: theme.typography.fontWeight.medium,
  },
  relatedSection: {
    marginTop: theme.spacing[6],
    paddingTop: theme.spacing[6],
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
  },
  relatedTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[4],
  },
  relatedPlaceholder: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.tertiary,
    fontStyle: 'italic',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing[6],
  },
  errorText: {
    fontSize: theme.typography.fontSize.xl,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[6],
  },
});

