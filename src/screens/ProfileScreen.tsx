import React from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '../context/FavoritesContext';
import { useTheme } from '../context/ThemeContext';
import { EXERCISES, MUSCLE_GROUPS } from '../data/exercises';
import { isExternalApiConfigured } from '../services/exerciseApi';
import { Radius, Spacing } from '../theme/colors';

export function ProfileScreen() {
  const { colors, mode, setTheme } = useTheme();
  const { favoriteIds, clearFavorites } = useFavorites();
  const apiActive = isExternalApiConfigured();

  const handleReset = () => {
    Alert.alert(
      'Clear Favorites?',
      'This removes all saved exercises from this device.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: clearFavorites,
        },
      ]
    );
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={[styles.title, { color: colors.textPrimary }]}>Profile</Text>

      {/* Athlete Card */}
      <View
        style={[
          styles.userCard,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <View style={[styles.avatar, { backgroundColor: colors.accent }]}>
          <Ionicons name="barbell" size={28} color={colors.textOnAccent} />
        </View>
        <View style={styles.userMeta}>
          <Text style={[styles.userName, { color: colors.textPrimary }]}>
            FitGuide Athlete
          </Text>
          <Text style={[styles.userSub, { color: colors.textSecondary }]}>
            MVP v1.0 · {mode === 'dark' ? 'Dark' : 'Light'} Mode
          </Text>
        </View>
      </View>

      {/* Stats Grid */}
      <View style={styles.statsRow}>
        <View
          style={[
            styles.statCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.statValue, { color: colors.textPrimary }]}>
            {MUSCLE_GROUPS.length}
          </Text>
          <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
            Muscles
          </Text>
        </View>
        <View
          style={[
            styles.statCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.statValue, { color: colors.textPrimary }]}>
            {EXERCISES.length}
          </Text>
          <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
            Exercises
          </Text>
        </View>
        <View
          style={[
            styles.statCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.statValue, { color: colors.accent }]}>
            {favoriteIds.length}
          </Text>
          <Text style={[styles.statLabel, { color: colors.textSecondary }]}>
            Saved
          </Text>
        </View>
      </View>

      {/* Appearance Switch (Dark / Light Mode) */}
      <View
        style={[
          styles.infoCard,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <View style={styles.infoHeader}>
          <Ionicons
            name="contrast-outline"
            size={20}
            color={colors.textPrimary}
          />
          <Text style={[styles.infoTitle, { color: colors.textPrimary }]}>
            Appearance
          </Text>
        </View>
        <View
          style={[
            styles.themeSwitch,
            { backgroundColor: colors.surfaceElevated },
          ]}
        >
          {(
            [
              { id: 'dark', label: 'Dark Mode', icon: 'moon' },
              { id: 'light', label: 'Light Mode', icon: 'sunny' },
            ] as const
          ).map((item) => {
            const active = mode === item.id;
            return (
              <Pressable
                key={item.id}
                style={[
                  styles.themeOption,
                  active && { backgroundColor: colors.accent },
                ]}
                onPress={() => setTheme(item.id)}
              >
                <Ionicons
                  name={item.icon}
                  size={16}
                  color={active ? colors.textOnAccent : colors.textSecondary}
                />
                <Text
                  style={[
                    styles.themeLabel,
                    {
                      color: active
                        ? colors.textOnAccent
                        : colors.textSecondary,
                    },
                  ]}
                >
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Data Source / Optional API Guide */}
      <View
        style={[
          styles.infoCard,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <View style={styles.infoHeader}>
          <Ionicons
            name="cloud-outline"
            size={20}
            color={apiActive ? colors.accent : colors.textSecondary}
          />
          <Text style={[styles.infoTitle, { color: colors.textPrimary }]}>
            Exercise Data Source
          </Text>
        </View>

        <View style={styles.statusRow}>
          <View
            style={[
              styles.statusDot,
              {
                backgroundColor: apiActive
                  ? colors.accent
                  : colors.muscleSecondary,
              },
            ]}
          />
          <Text style={[styles.statusText, { color: colors.textPrimary }]}>
            {apiActive
              ? 'ExerciseDB API Connected'
              : 'Built-in Curated Dataset (No API key needed)'}
          </Text>
        </View>

        <Text style={[styles.infoBody, { color: colors.textSecondary }]}>
          Ready for the next level? Add{' '}
          <Text style={{ color: colors.accent, fontWeight: '700' }}>
            EXPO_PUBLIC_EXERCISEDB_API_KEY
          </Text>{' '}
          in a{' '}
          <Text style={{ color: colors.accent, fontWeight: '700' }}>.env</Text>{' '}
          file to unlock 1,300+ live exercises and native animated GIFs.
        </Text>
      </View>

      {/* Clear Favorites */}
      <Pressable
        style={({ pressed }) => [
          styles.actionRow,
          { backgroundColor: colors.surface, borderColor: colors.border },
          pressed && { backgroundColor: colors.surfacePressed },
        ]}
        onPress={handleReset}
        disabled={favoriteIds.length === 0}
      >
        <View style={styles.actionLeft}>
          <Ionicons
            name="trash-outline"
            size={20}
            color={favoriteIds.length > 0 ? colors.danger : colors.textMuted}
          />
          <Text
            style={[
              styles.actionText,
              {
                color:
                  favoriteIds.length > 0 ? colors.danger : colors.textMuted,
              },
            ]}
          >
            Clear Saved Favorites
          </Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
    gap: Spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    borderWidth: 1,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userMeta: {
    gap: 3,
  },
  userName: {
    fontSize: 18,
    fontWeight: '800',
  },
  userSub: {
    fontSize: 13,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    borderRadius: Radius.lg,
    paddingVertical: Spacing.lg,
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  infoCard: {
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    gap: 12,
    borderWidth: 1,
  },
  infoHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  themeSwitch: {
    flexDirection: 'row',
    borderRadius: Radius.pill,
    padding: 4,
    gap: 4,
  },
  themeOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: Radius.pill,
  },
  themeLabel: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusText: {
    fontSize: 13.5,
    fontWeight: '600',
  },
  infoBody: {
    fontSize: 13,
    lineHeight: 19,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
  },
  actionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  actionText: {
    fontSize: 15,
    fontWeight: '600',
  },
});
