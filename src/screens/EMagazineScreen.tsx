import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { theme } from '../theme';
import { LoadingSpinner } from '../components';
import { magazinesAPI } from '../services/api';
import { Magazine } from '../types';

interface EMagazineScreenProps {
  onMagazinePress?: (magazineId: string) => void;
}

export const EMagazineScreen: React.FC<EMagazineScreenProps> = ({ onMagazinePress }) => {
  const { t } = useTranslation();
  const [magazines, setMagazines] = useState<Magazine[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMagazines();
  }, []);

  const loadMagazines = async () => {
    try {
      const data = await magazinesAPI.getMagazines();
      setMagazines(data);
    } catch (error) {
      console.error('Error loading magazines:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMagazinePress = (magazine: Magazine) => {
    Alert.alert(
      magazine.title,
      'Fonctionnalité de lecture à implémenter',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Télécharger', onPress: () => console.log('Download') },
        { text: 'Lire en ligne', onPress: () => console.log('Read') },
      ]
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      month: 'long',
      year: 'numeric',
    });
  };

  const renderMagazine = ({ item, index }: { item: Magazine; index: number }) => (
    <TouchableOpacity
      style={[styles.magazineCard, index === 0 && styles.featuredMagazine]}
      onPress={() => handleMagazinePress(item)}
      activeOpacity={0.7}
    >
      <Image source={{ uri: item.coverImage }} style={styles.coverImage} />
      <View style={styles.magazineContent}>
        {index === 0 && (
          <View style={styles.latestBadge}>
            <Text style={styles.latestText}>{t('magazine.latestIssue')}</Text>
          </View>
        )}
        <Text style={styles.magazineTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.magazineDescription} numberOfLines={3}>
          {item.description}
        </Text>
        <View style={styles.magazineFooter}>
          <Text style={styles.magazineDate}>{formatDate(item.issueDate)}</Text>
          <Text style={styles.magazinePages}>
            {t('magazine.pages', { count: item.pages })}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.title}>{t('magazine.title')}</Text>
      <Text style={styles.subtitle}>
        Découvrez nos publications exclusives sur l'aéronautique en Afrique
      </Text>
    </View>
  );

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={magazines}
        renderItem={renderMagazine}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.scrollContent}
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
    paddingHorizontal: theme.spacing[6],
    paddingBottom: theme.spacing[8],
  },
  header: {
    paddingTop: theme.spacing[12],
    paddingBottom: theme.spacing[6],
  },
  title: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  subtitle: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.lineHeight.lg,
  },
  magazineCard: {
    backgroundColor: theme.colors.background.primary,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing[6],
    overflow: 'hidden',
    ...theme.shadows.md,
  },
  featuredMagazine: {
    ...theme.shadows.lg,
  },
  coverImage: {
    width: '100%',
    height: 300,
    backgroundColor: theme.colors.neutral.gray200,
  },
  magazineContent: {
    padding: theme.spacing[5],
  },
  latestBadge: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.primary.main,
    paddingHorizontal: theme.spacing[3],
    paddingVertical: theme.spacing[1],
    borderRadius: theme.borderRadius.sm,
    marginBottom: theme.spacing[3],
  },
  latestText: {
    fontSize: theme.typography.fontSize.xs,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.neutral.white,
    textTransform: 'uppercase',
  },
  magazineTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  magazineDescription: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.lineHeight.lg,
    marginBottom: theme.spacing[4],
  },
  magazineFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  magazineDate: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.tertiary,
    fontWeight: theme.typography.fontWeight.medium,
  },
  magazinePages: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.tertiary,
  },
});

