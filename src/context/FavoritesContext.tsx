import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = '@fitguide/favorites_v1';

interface FavoritesContextValue {
  favoriteIds: string[];
  isFavorite: (exerciseId: string) => boolean;
  toggleFavorite: (exerciseId: string) => void;
  clearFavorites: () => void;
  loaded: boolean;
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(
  undefined
);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(FAVORITES_KEY)
      .then((raw) => {
        if (!active) return;
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setFavoriteIds(parsed.filter((x) => typeof x === 'string'));
          }
        }
      })
      .catch(() => {
        // Ignore storage read errors in fresh sessions
      })
      .finally(() => {
        if (active) setLoaded(true);
      });

    return () => {
      active = false;
    };
  }, []);

  const persist = useCallback((next: string[]) => {
    AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(next)).catch(() => {
      // Ignore storage write errors
    });
  }, []);

  const toggleFavorite = useCallback(
    (exerciseId: string) => {
      setFavoriteIds((prev) => {
        const exists = prev.includes(exerciseId);
        const next = exists
          ? prev.filter((id) => id !== exerciseId)
          : [exerciseId, ...prev];
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const clearFavorites = useCallback(() => {
    setFavoriteIds([]);
    persist([]);
  }, [persist]);

  const isFavorite = useCallback(
    (exerciseId: string) => favoriteIds.includes(exerciseId),
    [favoriteIds]
  );

  const value = useMemo(
    () => ({
      favoriteIds,
      isFavorite,
      toggleFavorite,
      clearFavorites,
      loaded,
    }),
    [favoriteIds, isFavorite, toggleFavorite, clearFavorites, loaded]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites(): FavoritesContextValue {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error('useFavorites must be used inside FavoritesProvider');
  }
  return ctx;
}
