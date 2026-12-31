import { EXERCISES, MUSCLE_GROUPS } from '../data/exercises';
import { Exercise, MuscleGroup, MuscleGroupId } from '../types/fitness';

/**
 * Optional External API Config
 * ------------------------------------------------------------------
 * The app works 100% out of the box with ZERO API keys using the
 * curated local dataset + reliable open-source images from
 * `yuhonas/free-exercise-db`.
 *
 * When you're ready for the next level (1,300+ exercises & native GIFs),
 * add a `.env` file with:
 *   EXPO_PUBLIC_EXERCISEDB_API_KEY=your_rapidapi_key
 *   EXPO_PUBLIC_EXERCISEDB_HOST=exercisedb.p.rapidapi.com
 *
 * Or switch to the free keyless wger.de REST API for community exercises.
 */
const EXERCISEDB_KEY = process.env.EXPO_PUBLIC_EXERCISEDB_API_KEY ?? '';
const EXERCISEDB_HOST =
  process.env.EXPO_PUBLIC_EXERCISEDB_HOST ?? 'exercisedb.p.rapidapi.com';

const MUSCLE_TO_BODYPART: Record<MuscleGroupId, string> = {
  chest: 'chest',
  back: 'back',
  shoulders: 'shoulders',
  biceps: 'upper arms',
  triceps: 'upper arms',
  forearms: 'lower arms',
  abs: 'waist',
  quads: 'upper legs',
  hamstrings: 'upper legs',
  glutes: 'upper legs',
  calves: 'lower legs',
  traps: 'back',
};

export function isExternalApiConfigured(): boolean {
  return EXERCISEDB_KEY.trim().length > 0;
}

export async function getMuscleGroups(): Promise<MuscleGroup[]> {
  return MUSCLE_GROUPS;
}

export async function getExercisesByMuscle(
  muscleGroupId: MuscleGroupId
): Promise<Exercise[]> {
  // If the user configures ExerciseDB later, fetch live GIF-backed exercises.
  if (isExternalApiConfigured()) {
    try {
      const bodyPart = encodeURIComponent(MUSCLE_TO_BODYPART[muscleGroupId]);
      const res = await fetch(
        `https://${EXERCISEDB_HOST}/exercises/bodyPart/${bodyPart}?limit=15`,
        {
          headers: {
            'x-rapidapi-key': EXERCISEDB_KEY,
            'x-rapidapi-host': EXERCISEDB_HOST,
          },
        }
      );
      if (res.ok) {
        const raw = (await res.json()) as Array<{
          id: string;
          name: string;
          bodyPart: string;
          equipment: string;
          target: string;
          secondaryMuscles: string[];
          gifUrl: string;
          instructions: string[];
        }>;
        const fallback = EXERCISES.filter(
          (e) => e.muscleGroupId === muscleGroupId
        );
        return raw.map((item, idx) => {
          const ref = fallback[idx % fallback.length];
          return {
            id: `edb-${item.id}`,
            name: item.name.replace(/\b\w/g, (c) => c.toUpperCase()),
            muscleGroupId,
            level: ref?.level ?? 'Intermediate',
            equipment: item.equipment.replace(/\b\w/g, (c) => c.toUpperCase()),
            about: `Targets your ${item.target} using ${item.equipment}.`,
            primaryMuscles: [
              item.target.replace(/\b\w/g, (c) => c.toUpperCase()),
            ],
            secondaryMuscles: item.secondaryMuscles.map((m) =>
              m.replace(/\b\w/g, (c) => c.toUpperCase())
            ),
            primaryParts: ref?.primaryParts ?? ['chest'],
            secondaryParts: ref?.secondaryParts ?? [],
            anatomyView: ref?.anatomyView ?? 'front',
            youtubeId: ref?.youtubeId ?? 'ysUTNll8JQ8',
            gifUrl: item.gifUrl,
            previewFrames: [item.gifUrl, item.gifUrl],
            instructions:
              item.instructions?.length > 0
                ? item.instructions
                : ref?.instructions ?? [],
            commonMistakes: ref?.commonMistakes ?? [
              'Using momentum instead of controlled reps.',
              'Cutting the range of motion short.',
            ],
            recommendedSets: ref?.recommendedSets ?? '3 sets × 10–12 reps',
          };
        });
      }
    } catch {
      // Gracefully fall back to bundled curated dataset
    }
  }

  return EXERCISES.filter((e) => e.muscleGroupId === muscleGroupId);
}

export async function getAllExercises(): Promise<Exercise[]> {
  return EXERCISES;
}

export function searchExercisesLocal(query: string): Exercise[] {
  const q = query.trim().toLowerCase();
  if (!q) return EXERCISES;
  return EXERCISES.filter(
    (ex) =>
      ex.name.toLowerCase().includes(q) ||
      ex.muscleGroupId.toLowerCase().includes(q) ||
      ex.equipment.toLowerCase().includes(q) ||
      ex.primaryMuscles.some((m) => m.toLowerCase().includes(q)) ||
      ex.secondaryMuscles.some((m) => m.toLowerCase().includes(q))
  );
}
