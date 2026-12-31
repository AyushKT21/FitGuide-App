import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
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
import { useTheme } from '../context/ThemeContext';
import { getMuscleGroupById } from '../data/exercises';
import { getExercisesByMuscle } from '../services/exerciseApi';
import { Radius, Spacing } from '../theme/colors';
import { Exercise, MuscleGroupId } from '../types/fitness';

interface MuscleGroupScreenProps {
  muscleGroupId: MuscleGroupId;
  onBack: () => void;
  onSelectExercise: (exercise: Exercise) => void;
}

export function MuscleGroupScreen({
  muscleGroupId,
  onBack,
  onSelectExercise,
}: MuscleGroupScreenProps) {
  const { colors, isDark } = useTheme();
  const group = getMuscleGroupById(muscleGroupId);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    getExercisesByMuscle(muscleGroupId)
      .then((list) => {
        if (active) setExercises(list);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [muscleGroupId]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Pressable style={styles.headerBtn} onPress={onBack} hitSlop={8}>
          <Ionicons name="chevron-back" size={26} color={colors.textPrimary} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>
          {group.name}
        </Text>
        <Pressable
          style={styles.headerBtn}
          onPress={() => setBookmarked((b) => !b)}
          hitSlop={8}
        >
          <Ionicons
            name={bookmarked ? 'bookmark' : 'bookmark-outline'}
            size={22}
            color={bookmarked ? colors.accent : colors.textPrimary}
          />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Anatomy Visual */}
        <View
          style={[
            styles.anatomyHero,
            !isDark && styles.anatomyHeroLight,
          ]}
        >
          <Image
            source={group.image}
            style={styles.anatomyImage}
            resizeMode="contain"
          />
          {isDark ? (
            <LinearGradient
              colors={['transparent', colors.background]}
              start={{ x: 0.5, y: 0.65 }}
              end={{ x: 0.5, y: 1 }}
              style={styles.heroFade}
            />
          ) : null}
        </View>

        <View style={styles.intro}>
          <Text style={[styles.muscleTitle, { color: colors.textPrimary }]}>
            {group.name}
          </Text>
          <Text style={[styles.muscleDesc, { color: colors.textSecondary }]}>
            {group.description}
          </Text>
        </View>

        <View style={styles.listHeader}>
          <Text style={[styles.listTitle, { color: colors.textPrimary }]}>
            Exercises ({exercises.length})
          </Text>
          <Text style={[styles.listHint, { color: colors.textMuted }]}>
            Tap to view Video, GIF & Anatomy
          </Text>
        </View>

        {loading ? (
          <View style={styles.loader}>
            <ActivityIndicator size="small" color={colors.accent} />
          </View>
        ) : (
          <View style={styles.list}>
            {exercises.map((exercise) => (
              <Pressable
                key={exercise.id}
                style={({ pressed }) => [
                  styles.rowCard,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                  },
                  pressed && { backgroundColor: colors.surfacePressed },
                ]}
                onPress={() => onSelectExercise(exercise)}
              >
                <View style={styles.thumbWrap}>
                  <ExerciseThumb
                    uri={exercise.previewFrames[0]}
                    fallback={group.image}
                    style={styles.thumb}
                  />
                </View>

                <View style={styles.rowText}>
                  <Text
                    style={[styles.rowName, { color: colors.textPrimary }]}
                    numberOfLines={1}
                  >
                    {exercise.name}
                  </Text>
                  <Text
                    style={[styles.rowMeta, { color: colors.textSecondary }]}
                    numberOfLines={1}
                  >
                    {exercise.equipment} · {exercise.level}
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward"
                  size={20}
                  color={colors.textSecondary}
                />
              </Pressable>
            ))}
          </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  headerBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.pill,
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: '700',
  },
  scrollContent: {
    paddingBottom: Spacing.xxl + 12,
  },
  anatomyHero: {
    width: '100%',
    height: 265,
    backgroundColor: '#14161B',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  anatomyHeroLight: {
    marginHorizontal: Spacing.lg,
    width: undefined,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
  },
  anatomyImage: {
    width: '100%',
    height: '100%',
  },
  heroFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 90,
  },
  intro: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.xl,
    gap: 6,
  },
  muscleTitle: {
    fontSize: 30,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  muscleDesc: {
    fontSize: 15,
    lineHeight: 21,
  },
  listHeader: {
    paddingHorizontal: Spacing.lg,
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  listHint: {
    fontSize: 11.5,
  },
  loader: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  list: {
    paddingHorizontal: Spacing.lg,
    gap: 10,
  },
  rowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.lg,
    padding: 10,
    gap: 14,
    borderWidth: 1,
  },
  thumbWrap: {
    width: 78,
    height: 58,
    borderRadius: Radius.md,
    overflow: 'hidden',
    backgroundColor: '#1E222B',
  },
  thumb: {
    width: '100%',
    height: '100%',
  },
  rowText: {
    flex: 1,
    gap: 4,
  },
  rowName: {
    fontSize: 16,
    fontWeight: '700',
  },
  rowMeta: {
    fontSize: 12.5,
  },
});
