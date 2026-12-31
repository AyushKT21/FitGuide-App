import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';
import { Radius, Spacing } from '../theme/colors';

const PRESETS = [60, 90] as const;

export function RestTimerPill({ recommendedSets }: { recommendedSets: string }) {
  const { colors } = useTheme();
  const [duration, setDuration] = useState<60 | 90>(60);
  const [remaining, setRemaining] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const handleToggle = () => {
    if (running) {
      setRunning(false);
      setRemaining(0);
    } else {
      setRemaining(duration);
      setRunning(true);
    }
  };

  const cyclePreset = () => {
    const next = duration === 60 ? 90 : 60;
    setDuration(next);
    if (running) setRemaining(next);
  };

  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const formatted = `${mins}:${secs < 10 ? '0' : ''}${secs}`;

  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={styles.left}>
        <Ionicons name="repeat" size={16} color={colors.accent} />
        <Text style={[styles.setsText, { color: colors.textPrimary }]}>
          {recommendedSets}
        </Text>
      </View>

      <View style={styles.controls}>
        <Pressable
          style={[
            styles.presetBtn,
            { backgroundColor: colors.surfaceElevated, borderColor: colors.border },
          ]}
          onPress={cyclePreset}
        >
          <Text style={[styles.presetText, { color: colors.textSecondary }]}>
            {duration}s
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.timerBtn,
            {
              backgroundColor: running ? colors.accentSoft : colors.accent,
              borderColor: colors.accent,
              borderWidth: running ? 1 : 0,
            },
          ]}
          onPress={handleToggle}
        >
          <Ionicons
            name={running ? 'stop' : 'timer-outline'}
            size={15}
            color={running ? colors.accent : colors.textOnAccent}
          />
          <Text
            style={[
              styles.timerText,
              { color: running ? colors.accent : colors.textOnAccent },
            ]}
          >
            {running ? formatted : 'Rest'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    borderWidth: 1,
    gap: 10,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  setsText: {
    fontSize: 13.5,
    fontWeight: '700',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  presetBtn: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: Radius.pill,
    borderWidth: 1,
  },
  presetText: {
    fontSize: 12,
    fontWeight: '700',
  },
  timerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.pill,
  },
  timerText: {
    fontSize: 12.5,
    fontWeight: '800',
  },
});
