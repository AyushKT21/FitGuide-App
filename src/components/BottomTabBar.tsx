import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../context/ThemeContext';
import { TabRoute } from '../types/fitness';

interface TabItem {
  id: TabRoute;
  label: string;
  activeIcon: keyof typeof Ionicons.glyphMap;
  inactiveIcon: keyof typeof Ionicons.glyphMap;
}

const TABS: TabItem[] = [
  { id: 'home', label: 'Home', activeIcon: 'home', inactiveIcon: 'home-outline' },
  {
    id: 'explore',
    label: 'Explore',
    activeIcon: 'compass',
    inactiveIcon: 'compass-outline',
  },
  {
    id: 'favorites',
    label: 'Favorites',
    activeIcon: 'heart',
    inactiveIcon: 'heart-outline',
  },
  {
    id: 'profile',
    label: 'Profile',
    activeIcon: 'person',
    inactiveIcon: 'person-outline',
  },
];

interface BottomTabBarProps {
  activeTab: TabRoute;
  onSelect: (tab: TabRoute) => void;
  favoritesCount?: number;
}

export function BottomTabBar({
  activeTab,
  onSelect,
  favoritesCount = 0,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: colors.tabBarBg,
          borderTopColor: colors.border,
          paddingBottom: Math.max(insets.bottom, 10),
        },
      ]}
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        const color = isActive ? colors.accent : colors.textSecondary;

        return (
          <Pressable
            key={tab.id}
            style={styles.tab}
            onPress={() => onSelect(tab.id)}
            android_ripple={{ color: colors.surfaceElevated, borderless: true }}
          >
            <View style={styles.iconWrap}>
              <Ionicons
                name={isActive ? tab.activeIcon : tab.inactiveIcon}
                size={23}
                color={color}
              />
              {tab.id === 'favorites' && favoritesCount > 0 ? (
                <View
                  style={[styles.badge, { backgroundColor: colors.musclePrimary }]}
                >
                  <Text style={styles.badgeText}>
                    {favoritesCount > 9 ? '9+' : favoritesCount}
                  </Text>
                </View>
              ) : null}
            </View>
            <Text
              style={[
                styles.label,
                { color, fontWeight: isActive ? '700' : '500' },
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingTop: 10,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  iconWrap: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 11,
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -10,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '800',
  },
});
