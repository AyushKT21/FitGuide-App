import React, { useCallback, useEffect, useState } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { BottomTabBar } from './src/components/BottomTabBar';
import { FavoritesProvider, useFavorites } from './src/context/FavoritesContext';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { ExerciseDetailScreen } from './src/screens/ExerciseDetailScreen';
import { ExploreScreen } from './src/screens/ExploreScreen';
import { FavoritesScreen } from './src/screens/FavoritesScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { MuscleGroupScreen } from './src/screens/MuscleGroupScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { Exercise, MuscleGroupId, TabRoute } from './src/types/fitness';

type ScreenEntry =
  | { name: 'tabs' }
  | { name: 'muscle'; muscleGroupId: MuscleGroupId }
  | { name: 'exercise'; exercise: Exercise };

function AppContent() {
  const { colors, isDark } = useTheme();
  const [activeTab, setActiveTab] = useState<TabRoute>('home');
  const [stack, setStack] = useState<ScreenEntry[]>([{ name: 'tabs' }]);
  const { favoriteIds } = useFavorites();

  const current = stack[stack.length - 1];

  const pop = useCallback(() => {
    setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  }, []);

  const pushMuscle = useCallback((muscleGroupId: MuscleGroupId) => {
    setStack((prev) => [...prev, { name: 'muscle', muscleGroupId }]);
  }, []);

  const pushExercise = useCallback((exercise: Exercise) => {
    setStack((prev) => [...prev, { name: 'exercise', exercise }]);
  }, []);

  const handleSelectTab = useCallback((tab: TabRoute) => {
    setActiveTab(tab);
    setStack([{ name: 'tabs' }]);
  }, []);

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (stack.length > 1) {
        pop();
        return true;
      }
      if (activeTab !== 'home') {
        setActiveTab('home');
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [stack.length, activeTab, pop]);

  const renderScreen = () => {
    if (current.name === 'exercise') {
      return (
        <ExerciseDetailScreen exercise={current.exercise} onBack={pop} />
      );
    }

    if (current.name === 'muscle') {
      return (
        <MuscleGroupScreen
          muscleGroupId={current.muscleGroupId}
          onBack={pop}
          onSelectExercise={pushExercise}
        />
      );
    }

    switch (activeTab) {
      case 'explore':
        return <ExploreScreen onSelectExercise={pushExercise} />;
      case 'favorites':
        return (
          <FavoritesScreen
            onSelectExercise={pushExercise}
            onBrowse={() => handleSelectTab('home')}
          />
        );
      case 'profile':
        return <ProfileScreen />;
      case 'home':
      default:
        return (
          <HomeScreen
            onSelectMuscle={pushMuscle}
            onSelectExercise={pushExercise}
            onOpenSearch={() => handleSelectTab('explore')}
          />
        );
    }
  };

  return (
    <SafeAreaView
      style={[styles.safe, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <View style={styles.screenWrap}>{renderScreen()}</View>
      {current.name === 'tabs' ? (
        <BottomTabBar
          activeTab={activeTab}
          onSelect={handleSelectTab}
          favoritesCount={favoriteIds.length}
        />
      ) : null}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <FavoritesProvider>
          <AppContent />
        </FavoritesProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  screenWrap: {
    flex: 1,
  },
});
