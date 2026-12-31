import React, { useState } from 'react';
import {
  Image,
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { WebView } from 'react-native-webview';
import { useTheme } from '../context/ThemeContext';
import { Radius } from '../theme/colors';

interface YouTubePlayerProps {
  videoId: string;
  title: string;
  fallbackThumbnail: string;
}

export function YouTubePlayer({
  videoId,
  title,
  fallbackThumbnail,
}: YouTubePlayerProps) {
  const { colors } = useTheme();
  const [activated, setActivated] = useState(false);

  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;
  const thumbUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

  const openExternal = () => {
    Linking.openURL(watchUrl).catch(() => {});
  };

  if (activated) {
    return (
      <View style={styles.wrapper}>
        <View
          style={[
            styles.playerFrame,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          {Platform.OS === 'web' ? (
            React.createElement('iframe', {
              src: embedUrl,
              title,
              style: { width: '100%', height: '100%', border: 0 },
              allow:
                'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture',
              allowFullScreen: true,
            })
          ) : (
            <WebView
              style={styles.webview}
              source={{ uri: embedUrl }}
              allowsFullscreenVideo
              allowsInlineMediaPlayback
              mediaPlaybackRequiresUserAction={false}
              javaScriptEnabled
              domStorageEnabled
              startInLoadingState
            />
          )}
        </View>
        <View style={styles.footerRow}>
          <Pressable style={styles.linkBtn} onPress={openExternal}>
            <Ionicons name="logo-youtube" size={16} color="#FF0000" />
            <Text style={[styles.linkText, { color: colors.textPrimary }]}>
              Open in YouTube
            </Text>
          </Pressable>
          <Pressable
            style={styles.linkBtn}
            onPress={() => setActivated(false)}
          >
            <Ionicons
              name="close-circle-outline"
              size={16}
              color={colors.textSecondary}
            />
            <Text style={[styles.linkText, { color: colors.textSecondary }]}>
              Close player
            </Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.wrapper}>
      <Pressable
        style={[
          styles.playerFrame,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
        onPress={() => setActivated(true)}
        accessibilityRole="button"
        accessibilityLabel={`Play ${title} video`}
      >
        <Image
          source={{ uri: thumbUrl }}
          defaultSource={{ uri: fallbackThumbnail }}
          style={styles.thumbnail}
          resizeMode="cover"
        />
        <View style={styles.scrim} />

        <View style={styles.ytPlayButton}>
          <Ionicons
            name="play"
            size={28}
            color="#FFFFFF"
            style={styles.playGlyph}
          />
        </View>

        <View style={styles.ytWatermark}>
          <Ionicons name="logo-youtube" size={16} color="#FFFFFF" />
          <Text style={styles.ytWatermarkText}>YouTube</Text>
        </View>
      </Pressable>

      <View style={styles.footerRow}>
        <Text
          style={[styles.caption, { color: colors.textSecondary }]}
          numberOfLines={1}
        >
          Tap to play tutorial video
        </Text>
        <Pressable style={styles.linkBtn} onPress={openExternal}>
          <Ionicons name="open-outline" size={14} color={colors.accent} />
          <Text style={[styles.linkText, { color: colors.accent }]}>
            Watch externally
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 8,
  },
  playerFrame: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  webview: {
    width: '100%',
    height: '100%',
    backgroundColor: '#000000',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  scrim: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0,0,0,0.22)',
  },
  ytPlayButton: {
    position: 'absolute',
    width: 68,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#FF0000',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.45,
    shadowRadius: 8,
    elevation: 6,
  },
  playGlyph: {
    marginLeft: 3,
  },
  ytWatermark: {
    position: 'absolute',
    right: 12,
    bottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(11,13,16,0.75)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  ytWatermarkText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
  },
  caption: {
    fontSize: 12,
    flex: 1,
  },
  linkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 4,
  },
  linkText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
