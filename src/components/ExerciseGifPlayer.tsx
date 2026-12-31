import React, { useEffect, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { Radius } from '../theme/colors';

interface ExerciseGifPlayerProps {
  gifUrl?: string;
  frames: [string, string];
  fallbackImage: ImageSourcePropType;
  exerciseName: string;
}

export function ExerciseGifPlayer({
  gifUrl,
  frames,
  fallbackImage,
  exerciseName,
}: ExerciseGifPlayerProps) {
  const { colors } = useTheme();
  const [frameIndex, setFrameIndex] = useState<0 | 1>(0);
  const [playing, setPlaying] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    setFrameIndex(0);
    setPlaying(true);
  }, [gifUrl, frames[0], frames[1]]);

  useEffect(() => {
    if (gifUrl || !playing || failed) return;

    const timer = setInterval(() => {
      setFrameIndex((prev) => (prev === 0 ? 1 : 0));
    }, 850);

    return () => clearInterval(timer);
  }, [gifUrl, playing, failed]);

  const activeUri = gifUrl ?? frames[frameIndex];

  return (
    <View style={styles.container}>
      <Pressable
        style={[
          styles.stage,
          {
            backgroundColor: colors.surfaceElevated,
            borderColor: colors.border,
          },
        ]}
        onPress={() => !gifUrl && setPlaying((p) => !p)}
      >
        {failed ? (
          <View style={styles.fallbackWrap}>
            <Image
              source={fallbackImage}
              style={styles.fallbackImg}
              resizeMode="contain"
            />
            <Text style={[styles.fallbackText, { color: colors.textSecondary }]}>
              Offline preview for {exerciseName}
            </Text>
          </View>
        ) : (
          <Image
            source={{ uri: activeUri }}
            style={styles.media}
            resizeMode="cover"
            onError={() => setFailed(true)}
          />
        )}

        {!gifUrl && !failed ? (
          <View style={styles.statusPill}>
            <Ionicons
              name={playing ? 'pause' : 'play'}
              size={12}
              color="#FFFFFF"
            />
            <Text style={styles.statusText}>
              {playing ? 'Looping' : 'Paused'}
            </Text>
          </View>
        ) : null}

        <View style={styles.gifBadge}>
          <Text style={styles.gifBadgeText}>GIF</Text>
        </View>

        {!gifUrl && !failed ? (
          <View style={styles.phasePill}>
            <View
              style={[
                styles.phaseDot,
                frameIndex === 0 && { backgroundColor: colors.accent },
              ]}
            />
            <View
              style={[
                styles.phaseDot,
                frameIndex === 1 && { backgroundColor: colors.accent },
              ]}
            />
            <Text style={styles.phaseText}>
              {frameIndex === 0 ? 'Start' : 'Peak'}
            </Text>
          </View>
        ) : null}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  stage: {
    width: '100%',
    aspectRatio: 16 / 10,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  media: {
    width: '100%',
    height: '100%',
  },
  fallbackWrap: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    gap: 8,
  },
  fallbackImg: {
    width: '70%',
    height: '72%',
  },
  fallbackText: {
    fontSize: 12,
  },
  gifBadge: {
    position: 'absolute',
    left: 12,
    bottom: 12,
    backgroundColor: 'rgba(11,13,16,0.78)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
  },
  gifBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  statusPill: {
    position: 'absolute',
    right: 12,
    top: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(11,13,16,0.72)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
  },
  phasePill: {
    position: 'absolute',
    right: 12,
    bottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(11,13,16,0.75)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  phaseDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#9EA5B4',
  },
  phaseText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '600',
    marginLeft: 2,
  },
});
