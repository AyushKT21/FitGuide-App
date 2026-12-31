import React, { useState } from 'react';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { ExerciseGifPlayer } from '../components/ExerciseGifPlayer';
import { MuscleAnatomyDiagram } from '../components/MuscleAnatomyDiagram';
import { RestTimerPill } from '../components/RestTimerPill';
import { YouTubePlayer } from '../components/YouTubePlayer';
import { useFavorites } from '../context/FavoritesContext';
import { useTheme } from '../context/ThemeContext';
import { getMuscleGroupById } from '../data/exercises';
import { Radius, Spacing } from '../theme/colors';
import { DetailMediaTab, Exercise } from '../types/fitness';

interface ExerciseDetailScreenProps {
  exercise: Exercise;
  onBack: () => void;
}

const TABS: Array<{
  id: DetailMediaTab;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
}> = [
  { id: 'video', label: 'Video', icon: 'play-circle-outline' },
  { id: 'gif', label: 'GIF', icon: 'images-outline' },
  { id: 'muscle', label: 'Muscle', icon: 'body-outline' },
];

export function ExerciseDetailScreen({
  exercise,
  onBack,
}: ExerciseDetailScreenProps) {
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState<DetailMediaTab>('video');
  const [anatomyView, setAnatomyView] = useState<'front' | 'back'>(
    exercise.anatomyView
  );
  const [heroError, setHeroError] = useState(false);

  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(exercise.id);
  const muscleGroup = getMuscleGroupById(exercise.muscleGroupId);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Top Bar */}
      <View style={styles.header}>
        <Pressable style={styles.headerBtn} onPress={onBack} hitSlop={8}>
          <Ionicons name="chevron-back" size={26} color={colors.textPrimary} />
        </Pressable>
        <Text
          style={[styles.headerTitle, { color: colors.textPrimary }]}
          numberOfLines={1}
        >
          {exercise.name}
        </Text>
        <Pressable
          style={styles.headerBtn}
          onPress={() => toggleFavorite(exercise.id)}
          hitSlop={8}
        >
          <Ionicons
            name={saved ? 'bookmark' : 'bookmark-outline'}
            size={22}
            color={saved ? colors.accent : colors.textPrimary}
          />
        </Pressable>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Exercise Preview Photo (Video tab) */}
        {activeTab === 'video' ? (
          <View
            style={[
              styles.heroPreviewWrap,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            {heroError ? (
              <Image
                source={muscleGroup.image}
                style={styles.heroPreview}
                resizeMode="cover"
              />
            ) : (
              <Image
                source={{ uri: exercise.previewFrames[1] }}
                style={styles.heroPreview}
                resizeMode="cover"
                onError={() => setHeroError(true)}
              />
            )}
            <View style={styles.levelBadge}>
              <Text style={styles.levelBadgeText}>{exercise.level}</Text>
            </View>
            <View style={styles.setsBadge}>
              <Text style={styles.setsBadgeText}>{exercise.recommendedSets}</Text>
            </View>
          </View>
        ) : null}

        {/* Segmented Media Toggle: Video | GIF | Muscle */}
        <View
          style={[
            styles.segmentedRow,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <Pressable
                key={tab.id}
                style={[
                  styles.segBtn,
                  isActive && { backgroundColor: colors.accent },
                ]}
                onPress={() => setActiveTab(tab.id)}
              >
                <Ionicons
                  name={tab.icon}
                  size={18}
                  color={isActive ? colors.textOnAccent : colors.textPrimary}
                />
                <Text
                  style={[
                    styles.segLabel,
                    { color: isActive ? colors.textOnAccent : colors.textPrimary },
                  ]}
                >
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Active Tab Content */}
        {activeTab === 'video' ? (
          <View style={styles.sectionBlock}>
            <YouTubePlayer
              videoId={exercise.youtubeId}
              title={exercise.name}
              fallbackThumbnail={exercise.previewFrames[0]}
            />

            <View
              style={[
                styles.muscleSummary,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <View style={styles.muscleGroupLine}>
                <Text style={[styles.cardHeading, { color: colors.textPrimary }]}>
                  Primary Muscles
                </Text>
                <View style={styles.dotRow}>
                  <View
                    style={[
                      styles.dot,
                      { backgroundColor: colors.musclePrimary },
                    ]}
                  />
                  <Text
                    style={[styles.dotText, { color: colors.textSecondary }]}
                  >
                    {exercise.primaryMuscles.join(', ')}
                  </Text>
                </View>
              </View>

              {exercise.secondaryMuscles.length > 0 ? (
                <View style={styles.muscleGroupLine}>
                  <Text
                    style={[styles.cardHeading, { color: colors.textPrimary }]}
                  >
                    Secondary Muscles
                  </Text>
                  <View style={styles.dotRow}>
                    <View
                      style={[
                        styles.dot,
                        { backgroundColor: colors.muscleSecondary },
                      ]}
                    />
                    <Text
                      style={[styles.dotText, { color: colors.textSecondary }]}
                    >
                      {exercise.secondaryMuscles.join(', ')}
                    </Text>
                  </View>
                </View>
              ) : null}
            </View>
          </View>
        ) : null}

        {activeTab === 'gif' ? (
          <View style={styles.sectionBlock}>
            <ExerciseGifPlayer
              gifUrl={exercise.gifUrl}
              frames={exercise.previewFrames}
              fallbackImage={muscleGroup.image}
              exerciseName={exercise.name}
            />
            <Text style={[styles.gifTip, { color: colors.textMuted }]}>
              Tap the GIF card anytime to pause or resume the motion preview.
            </Text>
          </View>
        ) : null}

        {activeTab === 'muscle' ? (
          <View style={styles.sectionBlock}>
            <View
              style={[
                styles.anatomyCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <View
                style={[
                  styles.viewToggle,
                  { backgroundColor: colors.surfaceElevated },
                ]}
              >
                {(['front', 'back'] as const).map((v) => (
                  <Pressable
                    key={v}
                    style={[
                      styles.viewChip,
                      anatomyView === v && {
                        backgroundColor: colors.surface,
                        borderWidth: 1,
                        borderColor: colors.borderLight,
                      },
                    ]}
                    onPress={() => setAnatomyView(v)}
                  >
                    <Text
                      style={[
                        styles.viewChipText,
                        {
                          color:
                            anatomyView === v
                              ? colors.textPrimary
                              : colors.textSecondary,
                        },
                      ]}
                    >
                      {v === 'front' ? 'Front View' : 'Back View'}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <View style={styles.anatomyRow}>
                <MuscleAnatomyDiagram
                  view={anatomyView}
                  primaryParts={exercise.primaryParts}
                  secondaryParts={exercise.secondaryParts}
                  size={205}
                />

                <View style={styles.legend}>
                  <View style={styles.legendItem}>
                    <View
                      style={[
                        styles.legendDot,
                        { backgroundColor: colors.musclePrimary },
                      ]}
                    />
                    <View style={styles.legendTextWrap}>
                      <Text
                        style={[styles.legendTitle, { color: colors.textMuted }]}
                      >
                        Primary
                      </Text>
                      <Text
                        style={[
                          styles.legendValue,
                          { color: colors.textPrimary },
                        ]}
                      >
                        {exercise.primaryMuscles.join(', ')}
                      </Text>
                    </View>
                  </View>

                  {exercise.secondaryMuscles.length > 0 ? (
                    <View style={styles.legendItem}>
                      <View
                        style={[
                          styles.legendDot,
                          { backgroundColor: colors.muscleSecondary },
                        ]}
                      />
                      <View style={styles.legendTextWrap}>
                        <Text
                          style={[
                            styles.legendTitle,
                            { color: colors.textMuted },
                          ]}
                        >
                          Secondary
                        </Text>
                        <Text
                          style={[
                            styles.legendValue,
                            { color: colors.textPrimary },
                          ]}
                        >
                          {exercise.secondaryMuscles.join(', ')}
                        </Text>
                      </View>
                    </View>
                  ) : null}
                </View>
              </View>
            </View>

            <View
              style={[
                styles.infoCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <Text style={[styles.cardHeading, { color: colors.textPrimary }]}>
                About This Exercise
              </Text>
              <Text style={[styles.aboutText, { color: colors.textSecondary }]}>
                {exercise.about}
              </Text>
            </View>
          </View>
        ) : null}

        {/* Built-in Rest Timer & Sets Pill */}
        <RestTimerPill recommendedSets={exercise.recommendedSets} />

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        {/* Instructions */}
        <View style={styles.sectionBlock}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Instructions
          </Text>
          <View style={styles.stepsList}>
            {exercise.instructions.map((step, index) => (
              <View key={step} style={styles.stepRow}>
                <View
                  style={[styles.stepCircle, { backgroundColor: colors.accent }]}
                >
                  <Text
                    style={[styles.stepNum, { color: colors.textOnAccent }]}
                  >
                    {index + 1}
                  </Text>
                </View>
                <Text
                  style={[styles.stepText, { color: colors.textSecondary }]}
                >
                  {step}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Common Mistakes */}
        <View style={styles.sectionBlock}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Common Mistakes
          </Text>
          <View style={styles.stepsList}>
            {exercise.commonMistakes.map((mistake) => (
              <View key={mistake} style={styles.mistakeRow}>
                <View
                  style={[
                    styles.mistakeIcon,
                    { backgroundColor: colors.musclePrimary },
                  ]}
                >
                  <Ionicons name="close" size={14} color="#FFFFFF" />
                </View>
                <Text
                  style={[styles.stepText, { color: colors.textSecondary }]}
                >
                  {mistake}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Equipment Required */}
        <View style={styles.sectionBlock}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Equipment Required
          </Text>
          <View
            style={[
              styles.equipmentCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View
              style={[
                styles.equipmentIconWrap,
                { backgroundColor: colors.surfaceElevated },
              ]}
            >
              <MaterialCommunityIcons
                name="weight-lifter"
                size={22}
                color={colors.textPrimary}
              />
            </View>
            <Text
              style={[styles.equipmentText, { color: colors.textPrimary }]}
            >
              {exercise.equipment}
            </Text>
          </View>
        </View>

        {/* Add to Favorites CTA */}
        <Pressable
          style={({ pressed }) => [
            styles.favButton,
            {
              backgroundColor: saved ? colors.accentSoft : colors.accent,
              borderColor: colors.accent,
              borderWidth: saved ? 1.5 : 0,
            },
            pressed && { opacity: 0.88 },
          ]}
          onPress={() => toggleFavorite(exercise.id)}
        >
          <Ionicons
            name={saved ? 'heart' : 'heart-outline'}
            size={20}
            color={saved ? colors.accent : colors.textOnAccent}
          />
          <Text
            style={[
              styles.favButtonText,
              { color: saved ? colors.accent : colors.textOnAccent },
            ]}
          >
            {saved ? 'Saved in Favorites' : 'Add to Favorites'}
          </Text>
        </Pressable>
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
    flex: 1,
    textAlign: 'center',
    fontSize: 19,
    fontWeight: '700',
    paddingHorizontal: 8,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl + 20,
    gap: Spacing.lg,
  },
  heroPreviewWrap: {
    width: '100%',
    height: 195,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
  },
  heroPreview: {
    width: '100%',
    height: '100%',
  },
  levelBadge: {
    position: 'absolute',
    left: 12,
    top: 12,
    backgroundColor: 'rgba(11,13,16,0.78)',
    borderRadius: Radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  levelBadgeText: {
    color: '#7CFF4F',
    fontSize: 11,
    fontWeight: '700',
  },
  setsBadge: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    backgroundColor: 'rgba(11,13,16,0.78)',
    borderRadius: Radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  setsBadgeText: {
    color: '#FFFFFF',
    fontSize: 11.5,
    fontWeight: '600',
  },
  segmentedRow: {
    flexDirection: 'row',
    borderRadius: Radius.pill,
    padding: 5,
    gap: 6,
    borderWidth: 1,
  },
  segBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 11,
    borderRadius: Radius.pill,
  },
  segLabel: {
    fontSize: 14,
    fontWeight: '700',
  },
  sectionBlock: {
    gap: Spacing.md,
  },
  muscleSummary: {
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    gap: Spacing.md,
    borderWidth: 1,
  },
  muscleGroupLine: {
    gap: 6,
  },
  cardHeading: {
    fontSize: 16,
    fontWeight: '700',
  },
  dotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  dotText: {
    fontSize: 14.5,
    fontWeight: '500',
    flex: 1,
  },
  gifTip: {
    fontSize: 12,
    textAlign: 'center',
  },
  anatomyCard: {
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    borderWidth: 1,
    gap: Spacing.md,
  },
  viewToggle: {
    flexDirection: 'row',
    alignSelf: 'center',
    borderRadius: Radius.pill,
    padding: 3,
    gap: 4,
  },
  viewChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: Radius.pill,
  },
  viewChipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  anatomyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    gap: Spacing.md,
  },
  legend: {
    flex: 1,
    gap: Spacing.lg,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 4,
  },
  legendTextWrap: {
    flex: 1,
    gap: 2,
  },
  legendTitle: {
    fontSize: 11.5,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  legendValue: {
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 20,
  },
  infoCard: {
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    gap: 8,
    borderWidth: 1,
  },
  aboutText: {
    fontSize: 14.5,
    lineHeight: 21,
  },
  divider: {
    height: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  stepsList: {
    gap: 12,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  stepCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  stepNum: {
    fontSize: 13,
    fontWeight: '800',
  },
  stepText: {
    flex: 1,
    fontSize: 14.5,
    lineHeight: 21,
  },
  mistakeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  mistakeIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  equipmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    borderWidth: 1,
  },
  equipmentIconWrap: {
    width: 42,
    height: 42,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  equipmentText: {
    fontSize: 15.5,
    fontWeight: '600',
  },
  favButton: {
    marginTop: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderRadius: Radius.lg,
    paddingVertical: 16,
  },
  favButtonText: {
    fontSize: 16,
    fontWeight: '800',
  },
});
