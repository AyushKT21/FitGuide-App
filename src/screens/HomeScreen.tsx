import React from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ExerciseThumb } from '../components/ExerciseThumb';
import { FitGuideLogo } from '../components/FitGuideLogo';
import { useTheme } from '../context/ThemeContext';
import {
  EXERCISES,
  getExercisesForMuscle,
  getMuscleGroupById,
  HERO_ATHLETE_IMAGE,
  MUSCLE_GROUPS,
} from '../data/exercises';
import { Radius, Spacing } from '../theme/colors';
import { Exercise, MuscleGroupId } from '../types/fitness';

const POPULAR_IDS = [
  'bench-press',
  'barbell-squat',
  'pull-ups',
  'overhead-press',
  'plank',
];

interface HomeScreenProps {
  onSelectMuscle: (muscleId: MuscleGroupId) => void;
  onSelectExercise: (exercise: Exercise) => void;
  onOpenSearch: () => void;
}

export function HomeScreen({
  onSelectMuscle,
  onSelectExercise,
  onOpenSearch,
}: HomeScreenProps) {
  const { colors, isDark, toggleTheme } = useTheme();
  const popularExercises = POPULAR_IDS.map((id) =>
    EXERCISES.find((e) => e.id === id)
  ).filter((e): e is Exercise => Boolean(e));

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Bar */}
      <View style={styles.topBar}>
        <FitGuideLogo />
        <View style={styles.topActions}>
          <Pressable
            style={[
              styles.iconBtn,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
            onPress={toggleTheme}
            hitSlop={8}
            accessibilityLabel="Toggle light or dark mode"
          >
            <Ionicons
              name={isDark ? 'sunny-outline' : 'moon-outline'}
              size={20}
              color={isDark ? colors.accent : colors.textPrimary}
            />
          </Pressable>
          <Pressable
            style={[
              styles.iconBtn,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
            onPress={onOpenSearch}
            hitSlop={8}
            accessibilityLabel="Search exercises"
          >
            <Ionicons name="search" size={20} color={colors.textPrimary} />
          </Pressable>
        </View>
      </View>

      {/* Hero Banner (dark moody photography with high-contrast text in both modes) */}
      <View style={styles.heroCard}>
        <Image
          source={HERO_ATHLETE_IMAGE}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <LinearGradient
          colors={[
            'rgba(11,13,16,0.96)',
            'rgba(11,13,16,0.72)',
            'rgba(11,13,16,0.08)',
          ]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={StyleSheet.absoluteFill}
        />
        <LinearGradient
          colors={['transparent', 'rgba(11,13,16,0.9)']}
          start={{ x: 0.5, y: 0.6 }}
          end={{ x: 0.5, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.heroTextWrap}>
          <Text style={styles.heroTitle}>
            Build a{'\n'}
            <Text style={{ color: '#7CFF4F' }}>Stronger </Text>
            You
          </Text>
          <Text style={styles.heroSubtitle}>
            Explore exercises, learn proper form and target every muscle group.
          </Text>
        </View>
      </View>

      {/* Search Bar */}
      <Pressable
        style={[
          styles.searchBar,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
        onPress={onOpenSearch}
      >
        <Ionicons name="search" size={19} color={colors.textSecondary} />
        <Text style={[styles.searchPlaceholder, { color: colors.textSecondary }]}>
          Search for exercises...
        </Text>
      </Pressable>

      {/* Muscle Groups Header */}
      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Muscle Groups
        </Text>
        <Pressable style={styles.seeAllBtn} onPress={onOpenSearch}>
          <Text style={[styles.seeAllText, { color: colors.accent }]}>
            See all
          </Text>
          <Ionicons name="arrow-forward" size={16} color={colors.accent} />
        </Pressable>
      </View>

      {/* 3x2 Muscle Group Grid */}
      <View style={styles.grid}>
        {MUSCLE_GROUPS.map((group) => {
          const count = getExercisesForMuscle(group.id).length;
          return (
            <Pressable
              key={group.id}
              style={({ pressed }) => [
                styles.muscleCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
                pressed && {
                  backgroundColor: colors.surfacePressed,
                  transform: [{ scale: 0.97 }],
                },
              ]}
              onPress={() => onSelectMuscle(group.id)}
            >
              <View style={styles.muscleImgWrap}>
                <Image
                  source={group.image}
                  style={styles.muscleImg}
                  resizeMode="cover"
                />
                <LinearGradient
                  colors={['transparent', 'rgba(20,23,29,0.85)']}
                  start={{ x: 0.5, y: 0.6 }}
                  end={{ x: 0.5, y: 1 }}
                  style={StyleSheet.absoluteFill}
                />
              </View>
              <View style={styles.muscleFooter}>
                <Text style={[styles.muscleName, { color: colors.textPrimary }]}>
                  {group.name}
                </Text>
                <Text style={[styles.muscleCount, { color: colors.textMuted }]}>
                  {count} exercises
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>

      {/* Quick-Start Popular Exercises */}
      <View style={[styles.sectionHeader, { marginTop: Spacing.xxl }]}>
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Popular Exercises
        </Text>
        <Text style={[styles.quickHint, { color: colors.textMuted }]}>
          Quick start
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.popularRow}
      >
        {popularExercises.map((ex) => {
          const group = getMuscleGroupById(ex.muscleGroupId);
          return (
            <Pressable
              key={ex.id}
              style={({ pressed }) => [
                styles.popularCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
                pressed && { backgroundColor: colors.surfacePressed },
              ]}
              onPress={() => onSelectExercise(ex)}
            >
              <ExerciseThumb
                uri={ex.previewFrames[0]}
                fallback={group.image}
                style={styles.popularImg}
              />
              <View style={styles.popularMeta}>
                <Text
                  style={[styles.popularName, { color: colors.textPrimary }]}
                  numberOfLines={1}
                >
                  {ex.name}
                </Text>
                <Text
                  style={[styles.popularGroup, { color: colors.accent }]}
                  numberOfLines={1}
                >
                  {group.name} · {ex.level}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xxl + 8,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: Radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  heroCard: {
    height: 225,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    backgroundColor: '#14171D',
    marginTop: Spacing.xs,
    marginBottom: Spacing.lg,
  },
  heroImage: {
    position: 'absolute',
    right: -12,
    top: -6,
    width: '72%',
    height: '115%',
  },
  heroTextWrap: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
    maxWidth: '68%',
    gap: 10,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  heroSubtitle: {
    color: '#C2C8D4',
    fontSize: 13.5,
    lineHeight: 19,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.lg,
    paddingVertical: 14,
    borderWidth: 1,
    marginBottom: Spacing.xl,
  },
  searchPlaceholder: {
    fontSize: 15,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
  },
  seeAllText: {
    fontSize: 14,
    fontWeight: '700',
  },
  quickHint: {
    fontSize: 12.5,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: Spacing.md,
  },
  muscleCard: {
    width: '31.3%',
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
  },
  muscleImgWrap: {
    width: '100%',
    aspectRatio: 0.96,
    backgroundColor: '#14161B',
  },
  muscleImg: {
    width: '100%',
    height: '100%',
  },
  svgThumbCenter: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 6,
  },
  muscleFooter: {
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 4,
    gap: 2,
  },
  muscleName: {
    fontSize: 14,
    fontWeight: '700',
  },
  muscleCount: {
    fontSize: 10.5,
    fontWeight: '500',
  },
  popularRow: {
    gap: 12,
    paddingRight: 8,
  },
  popularCard: {
    width: 175,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
  },
  popularImg: {
    width: '100%',
    height: 105,
    backgroundColor: '#1E222B',
  },
  popularMeta: {
    padding: 10,
    gap: 3,
  },
  popularName: {
    fontSize: 14,
    fontWeight: '700',
  },
  popularGroup: {
    fontSize: 11.5,
    fontWeight: '600',
  },
});
