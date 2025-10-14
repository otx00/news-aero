import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useTranslation } from 'react-i18next';
import { View, Text, StyleSheet } from 'react-native';
import { theme } from '../theme';
import {
  HomeScreen,
  LiveNewsScreen,
  EMagazineScreen,
  SearchScreen,
  MySpaceScreen,
} from '../screens';

const Tab = createBottomTabNavigator();

interface TabIconProps {
  icon: string;
  focused: boolean;
  label: string;
}

const TabIcon: React.FC<TabIconProps> = ({ icon, focused, label }) => (
  <View style={styles.tabIcon}>
    <Text style={[styles.icon, focused && styles.iconFocused]}>{icon}</Text>
    <Text style={[styles.label, focused && styles.labelFocused]}>{label}</Text>
  </View>
);

interface BottomTabNavigatorProps {
  onArticlePress: (articleId: string) => void;
  onNavigate: (screen: string) => void;
}

export const BottomTabNavigator: React.FC<BottomTabNavigatorProps> = ({
  onArticlePress,
  onNavigate,
}) => {
  const { t } = useTranslation();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="🏠" focused={focused} label={t('tabs.home')} />
          ),
        }}
      >
        {() => <HomeScreen onArticlePress={onArticlePress} onSearchPress={() => {}} />}
      </Tab.Screen>

      <Tab.Screen
        name="LiveNewsTab"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="📡" focused={focused} label={t('tabs.liveNews')} />
          ),
        }}
      >
        {() => <LiveNewsScreen onArticlePress={onArticlePress} />}
      </Tab.Screen>

      <Tab.Screen
        name="EMagazineTab"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="📚" focused={focused} label={t('tabs.eMagazine')} />
          ),
        }}
        component={EMagazineScreen}
      />

      <Tab.Screen
        name="SearchTab"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="🔍" focused={focused} label={t('tabs.search')} />
          ),
        }}
      >
        {() => <SearchScreen onArticlePress={onArticlePress} />}
      </Tab.Screen>

      <Tab.Screen
        name="MySpaceTab"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon icon="👤" focused={focused} label={t('tabs.mySpace')} />
          ),
        }}
      >
        {() => <MySpaceScreen onNavigate={onNavigate} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    height: theme.layout.tabBarHeight,
    paddingBottom: theme.spacing[3],
    paddingTop: theme.spacing[3],
    backgroundColor: theme.colors.background.primary,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
    ...theme.shadows.lg,
  },
  tabIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 24,
    marginBottom: theme.spacing[1],
  },
  iconFocused: {
    transform: [{ scale: 1.1 }],
  },
  label: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.text.tertiary,
    fontWeight: theme.typography.fontWeight.medium,
  },
  labelFocused: {
    color: theme.colors.primary.main,
    fontWeight: theme.typography.fontWeight.bold,
  },
});

