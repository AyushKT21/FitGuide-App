import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ExerciseThumb } from '../components/ExerciseThumb';
import { useTheme } from '../context/ThemeContext';
import { getMuscleGroupById, MUSCLE_GROUPS } from '../data/exercises';
import { searchExercisesLocal } from '../services/exerciseApi';
import { Radius, Spacing } from '../theme/colors';
import { Exercise, MuscleGroupId } from '../types/fitness';

interface ExploreScreenProps {
  onSelectExercise: (exercise: Exercise) => void;
}

export function ExploreScreen({ onSelectExercise }: ExploreScreenProps) {
  const { colors } = useTheme();
  const [query, setQuery] = useState('');
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroupId | 'all'>(
    'all'
  );

  const results = useMemo(() => {
    const byQuery = searchExercisesLocal(query);
    if (selectedMuscle === 'all') return byQuery;
    return byQuery.filter((e) => e.muscleGroupId === selectedMuscle);
  }, [query, selectedMuscle]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.textPrimary }]}>
          Explore
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Search all exercises by name, muscle, or equipment
        </Text>
      </View>

      <View
        style={[
          styles.searchWrap,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Ionicons name="search" size={19} color={colors.textSecondary} />
        <TextInput
          style={[styles.input, { color: colors.textPrimary }]}
          placeholder="Search Bench Press, Squats, Dumbbell..."
          placeholderTextColor={colors.textMuted}
          value={query}
          onChangeText={setQuery}
          returnKeyType="search"
          autoCorrect={false}
        />
        {query.length > 0 ? (
          <Pressable onPress={() => setQuery('')} hitSlop={8}>
            <Ionicons name="close-circle" size={18} color={colors.textMuted} />
          </Pressable>
        ) : null}
      </View>

      <View style={styles.chipsContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
        >
          <Pressable
            style={[
              styles.chip,
              {
                backgroundColor:
                  selectedMuscle === 'all' ? colors.accent : colors.surface,
                borderColor:
                  selectedMuscle === 'all' ? colors.accent : colors.border,
              },
            ]}
            onPress={() => setSelectedMuscle('all')}
          >
            <Text
              numberOfLines={1}
              style={[
                styles.chipText,
                {
                  color:
                    selectedMuscle === 'all'
                      ? colors.textOnAccent
                      : colors.textSecondary,
                },
              ]}
            >
              All
            </Text>
          </Pressable>

          {MUSCLE_GROUPS.map((g) => {
            const active = selectedMuscle === g.id;
            return (
              <Pressable
                key={g.id}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? colors.accent : colors.surface,
                    borderColor: active ? colors.accent : colors.border,
                  },
                ]}
                onPress={() => setSelectedMuscle(g.id)}
              >
                <Text
                  numberOfLines={1}
                  style={[
                    styles.chipText,
                    {
                      color: active
                        ? colors.textOnAccent
                        : colors.textSecondary,
                    },
                  ]}
                >
                  {g.name}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <Text style={[styles.countLabel, { color: colors.textMuted }]}>
        {results.length} {results.length === 1 ? 'exercise' : 'exercises'}
      </Text>

      <ScrollView
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      >
        {results.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons
              name="search-outline"
              size={40}
              color={colors.textMuted}
            />
            <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>
              No exercises found
            </Text>
            <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
              Try another keyword or clear the muscle filter.
            </Text>
          </View>
        ) : (
          results.map((exercise) => {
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
                <Ionicons
                  name="chevron-forward"
                  size={19}
                  color={colors.textSecondary}
                />
              </Pressable>
            );
          })
        )}
      </ScrollView>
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
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginHorizontal: Spacing.lg,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    borderWidth: 1,
  },
  input: {
    flex: 1,
    fontSize: 15,
    padding: 0,
  },
  chipsContainer: {
    height: 44,
    marginTop: Spacing.md,
    justifyContent: 'center',
  },
  chipsRow: {
    paddingHorizontal: Spacing.lg,
    alignItems: 'center',
    gap: 8,
  },
  chip: {
    height: 36,
    paddingHorizontal: 18,
    borderRadius: Radius.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipText: {
    fontSize: 13.5,
    fontWeight: '700',
    includeFontPadding: false,
  },
  countLabel: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
    fontSize: 12.5,
    fontWeight: '600',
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
    width: 70,
    height: 54,
    borderRadius: Radius.md,
    backgroundColor: '#1E222B',
  },
  cardBody: {
    flex: 1,
    gap: 3,
  },
  cardTitle: {
    fontSize: 15.5,
    fontWeight: '700',
  },
  cardMeta: {
    fontSize: 12.5,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 72,
    gap: 8,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  emptySub: {
    fontSize: 13.5,
    textAlign: 'center',
  },
});
