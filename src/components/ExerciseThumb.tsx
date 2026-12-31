import React, { useState } from 'react';
import { Image, ImageSourcePropType, ImageStyle, StyleProp } from 'react-native';

interface ExerciseThumbProps {
  uri: string;
  fallback: ImageSourcePropType;
  style?: StyleProp<ImageStyle>;
}

export function ExerciseThumb({ uri, fallback, style }: ExerciseThumbProps) {
  const [failed, setFailed] = useState(false);

  return (
    <Image
      source={failed ? fallback : { uri }}
      style={style}
      resizeMode="cover"
      onError={() => setFailed(true)}
    />
  );
}
