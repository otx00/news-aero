import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { theme } from '../theme';
import { Button, CategoryChip, LoadingSpinner } from '../components';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { preferencesAPI, categoriesAPI, regionsAPI } from '../services/api';
import { Category, Region } from '../types';

interface PreferencesScreenProps {
  onComplete: () => void;
  isFirstTime?: boolean;
}

export const PreferencesScreen: React.FC<PreferencesScreenProps> = ({
  onComplete,
  isFirstTime = true,
}) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { savePreferences } = useApp();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [regions, setRegions] = useState<Region[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [categoriesData, regionsData, existingPrefs] = await Promise.all([
        categoriesAPI.getCategories(),
        regionsAPI.getRegions(),
        preferencesAPI.getPreferences(),
      ]);

      setCategories(categoriesData);
      setRegions(regionsData);

      if (existingPrefs) {
        setSelectedCategories(existingPrefs.categories);
        setSelectedRegions(existingPrefs.regions);
      }
    } catch (error) {
      console.error('Error loading preferences data:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleCategory = (categoryId: string) => {
    setSelectedCategories((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const toggleRegion = (regionId: string) => {
    setSelectedRegions((prev) =>
      prev.includes(regionId)
        ? prev.filter((id) => id !== regionId)
        : [...prev, regionId]
    );
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await savePreferences({
        categories: selectedCategories,
        regions: selectedRegions,
        language: 'fr',
        notifications: true,
      });
      onComplete();
    } catch (error) {
      console.error('Error saving preferences:', error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  const welcomeMessage = user?.isGuest
    ? t('preferences.welcomeGuest')
    : t('preferences.welcome', { name: user?.firstName || '' });

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.welcome}>{welcomeMessage}</Text>
          <Text style={styles.subtitle}>{t('preferences.subtitle')}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('preferences.categories')}</Text>
          <Text style={styles.sectionSubtitle}>{t('preferences.selectCategories')}</Text>
          <View style={styles.chipContainer}>
            {categories.map((category) => (
              <CategoryChip
                key={category.id}
                label={category.name}
                icon={category.icon}
                selected={selectedCategories.includes(category.id)}
                onPress={() => toggleCategory(category.id)}
              />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>{t('preferences.regions')}</Text>
          <Text style={styles.sectionSubtitle}>{t('preferences.selectRegions')}</Text>
          <View style={styles.chipContainer}>
            {regions.map((region) => (
              <CategoryChip
                key={region.id}
                label={region.name}
                selected={selectedRegions.includes(region.id)}
                onPress={() => toggleRegion(region.id)}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title={t('preferences.savePreferences')}
          onPress={handleSave}
          loading={saving}
          fullWidth
          disabled={selectedCategories.length === 0 || selectedRegions.length === 0}
        />
      </View>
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
    paddingTop: theme.spacing[12],
    paddingBottom: theme.spacing[24],
  },
  header: {
    marginBottom: theme.spacing[8],
  },
  welcome: {
    fontSize: theme.typography.fontSize['3xl'],
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[3],
  },
  subtitle: {
    fontSize: theme.typography.fontSize.lg,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.lineHeight['2xl'],
  },
  section: {
    marginBottom: theme.spacing[8],
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  sectionSubtitle: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.tertiary,
    marginBottom: theme.spacing[4],
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: theme.spacing[6],
    backgroundColor: theme.colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
    ...theme.shadows.lg,
  },
});

