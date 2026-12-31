import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export function FitGuideLogo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const { colors } = useTheme();
  const iconSize = size === 'sm' ? 22 : 26;
  const fontSize = size === 'sm' ? 18 : 21;

  return (
    <View style={styles.container}>
      <MaterialCommunityIcons
        name="dumbbell"
        size={iconSize}
        color={colors.accent}
      />
      <Text style={[styles.text, { fontSize, color: colors.textPrimary }]}>
        FitGuide
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  text: {
    fontWeight: '800',
    letterSpacing: -0.3,
  },
});
