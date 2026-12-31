import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ExerciseThumb } from '../components/ExerciseThumb';
import { useFavorites } from '../context/FavoritesContext';
import { useTheme } from '../context/ThemeContext';
import { getExerciseById, getMuscleGroupById } from '../data/exercises';
import { Radius, Spacing } from '../theme/colors';
import { Exercise } from '../types/fitness';

interface FavoritesScreenProps {
  onSelectExercise: (exercise: Exercise) => void;
  onBrowse: () => void;
}

export function FavoritesScreen({
  onSelectExercise,
  onBrowse,
}: FavoritesScreenProps) {
  const { colors } = useTheme();
  const { favoriteIds, toggleFavorite } = useFavorites();

  const savedExercises = favoriteIds
    .map((id) => getExerciseById(id))
    .filter((ex): ex is Exercise => Boolean(ex));

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>
          Favorites
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {savedExercises.length} saved{' '}
          {savedExercises.length === 1 ? 'exercise' : 'exercises'}
        </Text>
      </View>

      {savedExercises.length === 0 ? (
        <View style={styles.empty}>
          <View
            style={[
              styles.emptyIconCircle,
              { backgroundColor: colors.accentSoft },
            ]}
          >
            <Ionicons name="heart-outline" size={38} color={colors.accent} />
          </View>
          <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
            No favorites yet
          </Text>
          <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
            Bookmark exercises from any muscle group to build your quick-access
            workout list.
          </Text>
          <Pressable
            style={[styles.cta, { backgroundColor: colors.accent }]}
            onPress={onBrowse}
          >
            <Text style={[styles.ctaText, { color: colors.textOnAccent }]}>
              Browse Muscle Groups
            </Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        >
          {savedExercises.map((exercise) => {
            const group = getMuscleGroupById(exercise.muscleGroupId);
            return (
              <Pressable
                key={exercise.id}
                style={({ pressed }) => [
                  styles.card,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                  },
                  pressed && { backgroundColor: colors.surfacePressed },
                ]}
                onPress={() => onSelectExercise(exercise)}
              >
                <ExerciseThumb
                  uri={exercise.previewFrames[0]}
                  fallback={group.image}
                  style={styles.thumb}
                />
                <View style={styles.cardBody}>
                  <Text
                    style={[styles.cardTitle, { color: colors.textPrimary }]}
                    numberOfLines={1}
                  >
                    {exercise.name}
                  </Text>
                  <Text
                    style={[styles.cardMeta, { color: colors.textSecondary }]}
                    numberOfLines={1}
                  >
                    {group.name} · {exercise.equipment}
                  </Text>
                </View>
                <Pressable
                  onPress={() => toggleFavorite(exercise.id)}
                  hitSlop={10}
                  style={styles.heartBtn}
                >
                  <Ionicons
                    name="heart"
                    size={21}
                    color={colors.musclePrimary}
                  />
                </Pressable>
              </Pressable>
            );
          })}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.md,
    gap: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 13.5,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xxl,
    gap: 12,
  },
  emptyIconCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '800',
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
  },
  cta: {
    marginTop: 8,
    paddingHorizontal: 22,
    paddingVertical: 13,
    borderRadius: Radius.pill,
  },
  ctaText: {
    fontSize: 14.5,
    fontWeight: '800',
  },
  list: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
    gap: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: Radius.lg,
    padding: 10,
    borderWidth: 1,
  },
  thumb: {
    width: 74,
    height: 56,
    borderRadius: Radius.md,
    backgroundColor: '#1E222B',
  },
  cardBody: {
    flex: 1,
    gap: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  cardMeta: {
    fontSize: 12.5,
  },
  heartBtn: {
    padding: 6,
  },
});
