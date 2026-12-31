import { ImageSourcePropType } from 'react-native';

export type MuscleGroupId =
  | 'chest'
  | 'back'
  | 'shoulders'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'abs'
  | 'quads'
  | 'hamstrings'
  | 'glutes'
  | 'calves'
  | 'traps';

export type AnatomyPartId =
  | 'chest'
  | 'upper_chest'
  | 'lats'
  | 'upper_back'
  | 'lower_back'
  | 'traps'
  | 'front_delts'
  | 'side_delts'
  | 'rear_delts'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'abs'
  | 'obliques'
  | 'quads'
  | 'hamstrings'
  | 'glutes'
  | 'calves';

export interface MuscleGroup {
  id: MuscleGroupId;
  name: string;
  description: string;
  image: ImageSourcePropType;
  visualMode: 'image' | 'svg';
  anatomyView: 'front' | 'back';
  highlightParts: AnatomyPartId[];
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroupId: MuscleGroupId;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  equipment: string;
  about: string;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  primaryParts: AnatomyPartId[];
  secondaryParts: AnatomyPartId[];
  anatomyView: 'front' | 'back';
  youtubeId: string;
  gifUrl?: string;
  previewFrames: [string, string];
  instructions: string[];
  commonMistakes: string[];
  recommendedSets: string;
}

export type TabRoute = 'home' | 'explore' | 'favorites' | 'profile';

export type DetailMediaTab = 'video' | 'gif' | 'muscle';
