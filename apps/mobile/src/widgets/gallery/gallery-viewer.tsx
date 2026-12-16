import type { Media } from '@e-master/api';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useVideoPlayer, VideoView } from 'expo-video';
import { X } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslations } from 'use-intl';
import { useGallery } from '@/shared/store/gallery';
import { icon, media as mediaColors, space } from '@/shared/theme';
import { IconButton, MediaImage, Text } from '@/shared/ui';

function VideoSlide({ media, active }: { media: Media; active: boolean }) {
  const player = useVideoPlayer(media.url, (instance) => {
    instance.loop = false;
  });
  useEffect(() => {
    if (active) player.play();
    else player.pause();
  }, [active, player]);
  return <VideoView player={player} style={StyleSheet.absoluteFill} contentFit="contain" nativeControls />;
}

export function GalleryViewer() {
  const t = useTranslations();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const media = useGallery((state) => state.media);
  const initial = useGallery((state) => state.index);
  const [index, setIndex] = useState(initial);

  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <FlatList
        data={media}
        horizontal
        pagingEnabled
        initialScrollIndex={initial}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        getItemLayout={(_, position) => ({ length: width, offset: width * position, index: position })}
        onMomentumScrollEnd={(event) => setIndex(Math.round(event.nativeEvent.contentOffset.x / width))}
        renderItem={({ item, index: position }) => (
          <View style={{ width, height }}>
            {item.kind === 'VIDEO' ? (
              <VideoSlide media={item} active={position === index} />
            ) : (
              <MediaImage source={{ uri: item.url }} placeholder={item.posterUrl ? { uri: item.posterUrl } : undefined} contentFit="contain" style={[StyleSheet.absoluteFill, styles.image]} />
            )}
          </View>
        )}
      />
      <View style={[styles.top, { paddingTop: insets.top + 4 }]} pointerEvents="box-none">
        <IconButton label={t('ui.close')} onPress={() => router.back()} style={styles.close}>
          <X size={icon.size.xl} color={mediaColors.fg} />
        </IconButton>
        {media.length > 1 && (
          <Text variant="callout" weight="semibold" style={styles.counter} tabular>
            {t('app.gallery.counter', { index: index + 1, total: media.length })}
          </Text>
        )}
        <View style={styles.spacer} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: mediaColors.surface },
  image: { backgroundColor: mediaColors.surface },
  top: { position: 'absolute', top: 0, left: 0, right: 0, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: space[2] },
  close: { backgroundColor: mediaColors.control },
  counter: { color: mediaColors.fg },
  spacer: { width: 44 },
});
