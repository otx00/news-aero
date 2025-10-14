import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { theme } from '../theme';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';

interface MySpaceScreenProps {
  onNavigate: (screen: string) => void;
}

interface MenuItem {
  id: string;
  icon: string;
  label: string;
  action: () => void;
  badge?: string;
}

export const MySpaceScreen: React.FC<MySpaceScreenProps> = ({ onNavigate }) => {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuth();
  const { savedArticles, preferences } = useApp();

  const handleLogout = () => {
    Alert.alert(
      t('mySpace.logout'),
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: t('mySpace.logout'),
          style: 'destructive',
          onPress: async () => {
            await logout();
            // Navigation will be handled by App.tsx
          },
        },
      ]
    );
  };

  const toggleLanguage = () => {
    const newLang = i18n.language === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(newLang);
  };

  const handleEmail = (type: 'support' | 'editorial') => {
    const email = type === 'support' ? 'support@newsaero.com' : 'redaction@newsaero.com';
    Linking.openURL(`mailto:${email}`);
  };

  const handleShare = () => {
    Alert.alert(t('mySpace.shareApp'), 'Fonctionnalité à implémenter');
  };

  const handleRate = () => {
    Alert.alert(t('mySpace.rateApp'), 'Fonctionnalité à implémenter');
  };

  const menuSections = [
    {
      title: t('mySpace.title'),
      items: [
        {
          id: 'saved',
          icon: '❤️',
          label: t('mySpace.savedArticles'),
          action: () => onNavigate('SavedArticles'),
          badge: savedArticles.length > 0 ? savedArticles.length.toString() : undefined,
        },
        {
          id: 'history',
          icon: '🕐',
          label: t('mySpace.history'),
          action: () => onNavigate('History'),
        },
        {
          id: 'library',
          icon: '📚',
          label: t('mySpace.library'),
          action: () => onNavigate('Library'),
        },
        {
          id: 'calendar',
          icon: '📅',
          label: t('mySpace.calendar'),
          action: () => onNavigate('Calendar'),
        },
      ] as MenuItem[],
    },
    {
      title: 'Paramètres',
      items: [
        {
          id: 'language',
          icon: '🌐',
          label: t('mySpace.languages'),
          action: toggleLanguage,
          badge: i18n.language.toUpperCase(),
        },
        {
          id: 'notifications',
          icon: '🔔',
          label: t('mySpace.notifications'),
          action: () => onNavigate('Settings'),
          badge: preferences?.notifications ? 'ON' : 'OFF',
        },
        {
          id: 'preferences',
          icon: '⚙️',
          label: t('mySpace.preferences'),
          action: () => onNavigate('Preferences'),
        },
      ] as MenuItem[],
    },
    {
      title: 'Support & Contact',
      items: [
        {
          id: 'support',
          icon: '💬',
          label: t('mySpace.support'),
          action: () => handleEmail('support'),
        },
        {
          id: 'editorial',
          icon: '✍️',
          label: t('mySpace.editorial'),
          action: () => handleEmail('editorial'),
        },
        {
          id: 'newsletter',
          icon: '📧',
          label: t('mySpace.newsletter'),
          action: () => onNavigate('Newsletter'),
        },
      ] as MenuItem[],
    },
    {
      title: 'Plus',
      items: [
        {
          id: 'jobs',
          icon: '💼',
          label: t('mySpace.jobs'),
          action: () => onNavigate('Jobs'),
        },
        {
          id: 'share',
          icon: '↗️',
          label: t('mySpace.shareApp'),
          action: handleShare,
        },
        {
          id: 'rate',
          icon: '⭐',
          label: t('mySpace.rateApp'),
          action: handleRate,
        },
        {
          id: 'followUs',
          icon: '👥',
          label: t('mySpace.followUs'),
          action: () => onNavigate('Social'),
        },
      ] as MenuItem[],
    },
    {
      title: 'Informations',
      items: [
        {
          id: 'terms',
          icon: '📄',
          label: t('mySpace.terms'),
          action: () => onNavigate('Terms'),
        },
        {
          id: 'privacy',
          icon: '🔒',
          label: t('mySpace.privacy'),
          action: () => onNavigate('Privacy'),
        },
        {
          id: 'contact',
          icon: '📞',
          label: t('mySpace.contact'),
          action: () => onNavigate('Contact'),
        },
        {
          id: 'about',
          icon: 'ℹ️',
          label: t('mySpace.about'),
          action: () => onNavigate('About'),
        },
      ] as MenuItem[],
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.firstName?.[0]?.toUpperCase() || '👤'}
          </Text>
        </View>
        <Text style={styles.userName}>
          {user?.firstName} {user?.lastName}
        </Text>
        <Text style={styles.userEmail}>{user?.email}</Text>
        {user?.subscription && (
          <View style={styles.subscriptionBadge}>
            <Text style={styles.subscriptionText}>
              {user.subscription.type.toUpperCase()}
            </Text>
          </View>
        )}
      </View>

      {/* Menu Sections */}
      {menuSections.map((section, index) => (
        <View key={index} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          {section.items.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={item.action}
              activeOpacity={0.7}
            >
              <View style={styles.menuItemLeft}>
                <Text style={styles.menuIcon}>{item.icon}</Text>
                <Text style={styles.menuLabel}>{item.label}</Text>
              </View>
              <View style={styles.menuItemRight}>
                {item.badge && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{item.badge}</Text>
                  </View>
                )}
                <Text style={styles.chevron}>›</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      ))}

      {/* Logout Button */}
      {!user?.isGuest && (
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>{t('mySpace.logout')}</Text>
        </TouchableOpacity>
      )}

      {/* Version */}
      <Text style={styles.version}>Version 1.0.0</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background.secondary,
  },
  scrollContent: {
    paddingBottom: theme.spacing[8],
  },
  profileHeader: {
    backgroundColor: theme.colors.background.primary,
    alignItems: 'center',
    paddingVertical: theme.spacing[10],
    paddingHorizontal: theme.spacing[6],
    marginBottom: theme.spacing[4],
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing[4],
  },
  avatarText: {
    fontSize: 32,
    color: theme.colors.neutral.white,
    fontWeight: theme.typography.fontWeight.bold,
  },
  userName: {
    fontSize: theme.typography.fontSize.xl,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[1],
  },
  userEmail: {
    fontSize: theme.typography.fontSize.sm,
    color: theme.colors.text.tertiary,
    marginBottom: theme.spacing[3],
  },
  subscriptionBadge: {
    backgroundColor: theme.colors.primary.light,
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[2],
    borderRadius: theme.borderRadius.full,
  },
  subscriptionText: {
    fontSize: theme.typography.fontSize.xs,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.neutral.white,
  },
  section: {
    backgroundColor: theme.colors.background.primary,
    marginBottom: theme.spacing[4],
    paddingVertical: theme.spacing[2],
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.sm,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.text.tertiary,
    textTransform: 'uppercase',
    paddingHorizontal: theme.spacing[6],
    paddingVertical: theme.spacing[3],
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing[6],
    paddingVertical: theme.spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuIcon: {
    fontSize: 24,
    marginRight: theme.spacing[4],
  },
  menuLabel: {
    fontSize: theme.typography.fontSize.base,
    color: theme.colors.text.primary,
  },
  menuItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: theme.colors.primary.light,
    paddingHorizontal: theme.spacing[2],
    paddingVertical: theme.spacing[1],
    borderRadius: theme.borderRadius.sm,
    marginRight: theme.spacing[2],
  },
  badgeText: {
    fontSize: theme.typography.fontSize.xs,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.neutral.white,
  },
  chevron: {
    fontSize: 24,
    color: theme.colors.text.tertiary,
  },
  logoutButton: {
    marginHorizontal: theme.spacing[6],
    marginTop: theme.spacing[4],
    padding: theme.spacing[4],
    backgroundColor: theme.colors.background.primary,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
  },
  logoutText: {
    fontSize: theme.typography.fontSize.base,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.error,
  },
  version: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.text.tertiary,
    textAlign: 'center',
    marginTop: theme.spacing[6],
  },
});

