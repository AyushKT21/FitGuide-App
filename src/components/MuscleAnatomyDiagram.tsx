import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { useTheme } from '../context/ThemeContext';
import { AnatomyPartId } from '../types/fitness';

interface MuscleAnatomyDiagramProps {
  view: 'front' | 'back';
  primaryParts: AnatomyPartId[];
  secondaryParts?: AnatomyPartId[];
  size?: number;
}

export function MuscleAnatomyDiagram({
  view,
  primaryParts,
  secondaryParts = [],
  size = 240,
}: MuscleAnatomyDiagramProps) {
  const { colors } = useTheme();
  const BASE_BODY = colors.anatomyBase;
  const MUSCLE_IDLE = colors.anatomyIdle;
  const STROKE_DARK = colors.anatomyStroke;

  const fillFor = (part: AnatomyPartId): string => {
    if (primaryParts.includes(part)) return colors.musclePrimary;
    if (secondaryParts.includes(part)) return colors.muscleSecondary;
    return MUSCLE_IDLE;
  };

  const opacityFor = (part: AnatomyPartId): number => {
    if (primaryParts.includes(part)) return 0.98;
    if (secondaryParts.includes(part)) return 0.92;
    return 0.78;
  };

  const height = size * 1.48;

  return (
    <View style={[styles.wrap, { width: size, height }]}>
      <Svg width={size} height={height} viewBox="0 0 220 330">
        <Circle
          cx={110}
          cy={30}
          r={20}
          fill={BASE_BODY}
          stroke={STROKE_DARK}
          strokeWidth={2}
        />
        <Rect x={100} y={48} width={20} height={18} rx={6} fill={BASE_BODY} />

        {view === 'front' ? (
          <G>
            <Path
              d="M72 68 Q110 60 148 68 L142 158 Q110 170 78 158 Z"
              fill={BASE_BODY}
              stroke={STROKE_DARK}
              strokeWidth={2}
            />
            <Path
              d="M90 60 L101 56 L101 68 L80 71 Z"
              fill={fillFor('traps')}
              opacity={opacityFor('traps')}
            />
            <Path
              d="M130 60 L119 56 L119 68 L140 71 Z"
              fill={fillFor('traps')}
              opacity={opacityFor('traps')}
            />
            <Path
              d="M80 74 Q94 69 108 75 L108 86 L79 86 Z"
              fill={
                primaryParts.includes('upper_chest') || primaryParts.includes('chest')
                  ? colors.musclePrimary
                  : secondaryParts.includes('upper_chest') ||
                    secondaryParts.includes('chest')
                  ? colors.muscleSecondary
                  : MUSCLE_IDLE
              }
              opacity={opacityFor('chest')}
            />
            <Path
              d="M140 74 Q126 69 112 75 L112 86 L141 86 Z"
              fill={
                primaryParts.includes('upper_chest') || primaryParts.includes('chest')
                  ? colors.musclePrimary
                  : secondaryParts.includes('upper_chest') ||
                    secondaryParts.includes('chest')
                  ? colors.muscleSecondary
                  : MUSCLE_IDLE
              }
              opacity={opacityFor('chest')}
            />
            <Path
              d="M78 86 L108 86 L108 106 Q93 111 79 103 Z"
              fill={fillFor('chest')}
              opacity={opacityFor('chest')}
              stroke={STROKE_DARK}
              strokeWidth={1.2}
            />
            <Path
              d="M142 86 L112 86 L112 106 Q127 111 141 103 Z"
              fill={fillFor('chest')}
              opacity={opacityFor('chest')}
              stroke={STROKE_DARK}
              strokeWidth={1.2}
            />
            <Ellipse
              cx={67}
              cy={82}
              rx={13}
              ry={16}
              transform="rotate(14 67 82)"
              fill={
                primaryParts.includes('front_delts') ||
                primaryParts.includes('side_delts')
                  ? colors.musclePrimary
                  : secondaryParts.includes('front_delts') ||
                    secondaryParts.includes('side_delts')
                  ? colors.muscleSecondary
                  : MUSCLE_IDLE
              }
              stroke={STROKE_DARK}
              strokeWidth={1.2}
            />
            <Ellipse
              cx={153}
              cy={82}
              rx={13}
              ry={16}
              transform="rotate(-14 153 82)"
              fill={
                primaryParts.includes('front_delts') ||
                primaryParts.includes('side_delts')
                  ? colors.musclePrimary
                  : secondaryParts.includes('front_delts') ||
                    secondaryParts.includes('side_delts')
                  ? colors.muscleSecondary
                  : MUSCLE_IDLE
              }
              stroke={STROKE_DARK}
              strokeWidth={1.2}
            />
            {[112, 128, 144].map((y) => (
              <G key={y}>
                <Rect
                  x={95}
                  y={y}
                  width={13}
                  height={13}
                  rx={3.5}
                  fill={fillFor('abs')}
                  opacity={opacityFor('abs')}
                />
                <Rect
                  x={112}
                  y={y}
                  width={13}
                  height={13}
                  rx={3.5}
                  fill={fillFor('abs')}
                  opacity={opacityFor('abs')}
                />
              </G>
            ))}
            <Path
              d="M80 112 L92 114 L92 154 L81 150 Z"
              fill={fillFor('obliques')}
              opacity={opacityFor('obliques')}
            />
            <Path
              d="M140 112 L128 114 L128 154 L139 150 Z"
              fill={fillFor('obliques')}
              opacity={opacityFor('obliques')}
            />
            <Path
              d="M52 96 L70 98 L65 138 L47 134 Z"
              fill={fillFor('biceps')}
              opacity={opacityFor('biceps')}
              stroke={STROKE_DARK}
              strokeWidth={1.4}
            />
            <Path
              d="M168 96 L150 98 L155 138 L173 134 Z"
              fill={fillFor('biceps')}
              opacity={opacityFor('biceps')}
              stroke={STROKE_DARK}
              strokeWidth={1.4}
            />
            <Path
              d="M46 138 L63 141 L55 182 L41 178 Z"
              fill={fillFor('forearms')}
              opacity={opacityFor('forearms')}
              stroke={STROKE_DARK}
              strokeWidth={1.2}
            />
            <Path
              d="M174 138 L157 141 L165 182 L179 178 Z"
              fill={fillFor('forearms')}
              opacity={opacityFor('forearms')}
              stroke={STROKE_DARK}
              strokeWidth={1.2}
            />
            <Ellipse cx={46} cy={190} rx={8} ry={10} fill={BASE_BODY} />
            <Ellipse cx={174} cy={190} rx={8} ry={10} fill={BASE_BODY} />
            <Path
              d="M78 160 L142 160 L132 186 Q110 194 88 186 Z"
              fill={BASE_BODY}
              stroke={STROKE_DARK}
              strokeWidth={1.5}
            />
            <Path
              d="M78 176 Q92 174 106 184 L104 244 Q90 250 77 242 Z"
              fill={fillFor('quads')}
              opacity={opacityFor('quads')}
              stroke={STROKE_DARK}
              strokeWidth={1.5}
            />
            <Path
              d="M142 176 Q128 174 114 184 L116 244 Q130 250 143 242 Z"
              fill={fillFor('quads')}
              opacity={opacityFor('quads')}
              stroke={STROKE_DARK}
              strokeWidth={1.5}
            />
            <Ellipse cx={91} cy={250} rx={10} ry={7} fill={BASE_BODY} />
            <Ellipse cx={129} cy={250} rx={10} ry={7} fill={BASE_BODY} />
            <Path
              d="M81 258 L101 258 L98 308 L84 308 Z"
              fill={fillFor('calves')}
              opacity={opacityFor('calves')}
              stroke={STROKE_DARK}
              strokeWidth={1.2}
            />
            <Path
              d="M139 258 L119 258 L122 308 L136 308 Z"
              fill={fillFor('calves')}
              opacity={opacityFor('calves')}
              stroke={STROKE_DARK}
              strokeWidth={1.2}
            />
            <Ellipse cx={89} cy={314} rx={12} ry={6} fill={BASE_BODY} />
            <Ellipse cx={131} cy={314} rx={12} ry={6} fill={BASE_BODY} />
          </G>
        ) : (
          <G>
            <Path
              d="M72 68 Q110 60 148 68 L142 160 Q110 172 78 160 Z"
              fill={BASE_BODY}
              stroke={STROKE_DARK}
              strokeWidth={2}
            />
            <Path
              d="M96 58 L124 58 L136 82 L110 108 L84 82 Z"
              fill={fillFor('traps')}
              opacity={opacityFor('traps')}
              stroke={STROKE_DARK}
              strokeWidth={1.2}
            />
            <Path
              d="M85 84 L108 86 L108 118 L86 112 Z"
              fill={fillFor('upper_back')}
              opacity={opacityFor('upper_back')}
              stroke={STROKE_DARK}
              strokeWidth={1.2}
            />
            <Path
              d="M135 84 L112 86 L112 118 L134 112 Z"
              fill={fillFor('upper_back')}
              opacity={opacityFor('upper_back')}
              stroke={STROKE_DARK}
              strokeWidth={1.2}
            />
            <Path
              d="M76 92 L92 108 L96 144 L82 146 Z"
              fill={fillFor('lats')}
              opacity={opacityFor('lats')}
              stroke={STROKE_DARK}
              strokeWidth={1.2}
            />
            <Path
              d="M144 92 L128 108 L124 144 L138 146 Z"
              fill={fillFor('lats')}
              opacity={opacityFor('lats')}
              stroke={STROKE_DARK}
              strokeWidth={1.2}
            />
            <Path
              d="M96 122 L124 122 L122 158 L98 158 Z"
              fill={fillFor('lower_back')}
              opacity={opacityFor('lower_back')}
              stroke={STROKE_DARK}
              strokeWidth={1.2}
            />
            <Ellipse
              cx={67}
              cy={82}
              rx={13}
              ry={16}
              transform="rotate(14 67 82)"
              fill={
                primaryParts.includes('rear_delts') ||
                primaryParts.includes('side_delts')
                  ? colors.musclePrimary
                  : secondaryParts.includes('rear_delts') ||
                    secondaryParts.includes('side_delts')
                  ? colors.muscleSecondary
                  : MUSCLE_IDLE
              }
              stroke={STROKE_DARK}
              strokeWidth={1.2}
            />
            <Ellipse
              cx={153}
              cy={82}
              rx={13}
              ry={16}
              transform="rotate(-14 153 82)"
              fill={
                primaryParts.includes('rear_delts') ||
                primaryParts.includes('side_delts')
                  ? colors.musclePrimary
                  : secondaryParts.includes('rear_delts') ||
                    secondaryParts.includes('side_delts')
                  ? colors.muscleSecondary
                  : MUSCLE_IDLE
              }
              stroke={STROKE_DARK}
              strokeWidth={1.2}
            />
            <Path
              d="M52 96 L70 98 L65 138 L47 134 Z"
              fill={fillFor('triceps')}
              opacity={opacityFor('triceps')}
              stroke={STROKE_DARK}
              strokeWidth={1.4}
            />
            <Path
              d="M168 96 L150 98 L155 138 L173 134 Z"
              fill={fillFor('triceps')}
              opacity={opacityFor('triceps')}
              stroke={STROKE_DARK}
              strokeWidth={1.4}
            />
            <Path
              d="M46 138 L63 141 L55 182 L41 178 Z"
              fill={fillFor('forearms')}
              opacity={opacityFor('forearms')}
              stroke={STROKE_DARK}
              strokeWidth={1.2}
            />
            <Path
              d="M174 138 L157 141 L165 182 L179 178 Z"
              fill={fillFor('forearms')}
              opacity={opacityFor('forearms')}
              stroke={STROKE_DARK}
              strokeWidth={1.2}
            />
            <Ellipse cx={46} cy={190} rx={8} ry={10} fill={BASE_BODY} />
            <Ellipse cx={174} cy={190} rx={8} ry={10} fill={BASE_BODY} />
            <Path
              d="M78 160 L108 162 L108 192 Q90 198 78 186 Z"
              fill={fillFor('glutes')}
              opacity={opacityFor('glutes')}
              stroke={STROKE_DARK}
              strokeWidth={1.4}
            />
            <Path
              d="M142 160 L112 162 L112 192 Q130 198 142 186 Z"
              fill={fillFor('glutes')}
              opacity={opacityFor('glutes')}
              stroke={STROKE_DARK}
              strokeWidth={1.4}
            />
            <Path
              d="M78 192 L106 194 L104 244 Q90 250 77 242 Z"
              fill={fillFor('hamstrings')}
              opacity={opacityFor('hamstrings')}
              stroke={STROKE_DARK}
              strokeWidth={1.4}
            />
            <Path
              d="M142 192 L114 194 L116 244 Q130 250 143 242 Z"
              fill={fillFor('hamstrings')}
              opacity={opacityFor('hamstrings')}
              stroke={STROKE_DARK}
              strokeWidth={1.4}
            />
            <Ellipse cx={91} cy={250} rx={10} ry={6} fill={BASE_BODY} />
            <Ellipse cx={129} cy={250} rx={10} ry={6} fill={BASE_BODY} />
            <Path
              d="M79 258 Q91 253 103 258 L98 308 L84 308 Z"
              fill={fillFor('calves')}
              opacity={opacityFor('calves')}
              stroke={STROKE_DARK}
              strokeWidth={1.4}
            />
            <Path
              d="M141 258 Q129 253 117 258 L122 308 L136 308 Z"
              fill={fillFor('calves')}
              opacity={opacityFor('calves')}
              stroke={STROKE_DARK}
              strokeWidth={1.4}
            />
            <Ellipse cx={89} cy={314} rx={12} ry={6} fill={BASE_BODY} />
            <Ellipse cx={131} cy={314} rx={12} ry={6} fill={BASE_BODY} />
          </G>
        )}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
