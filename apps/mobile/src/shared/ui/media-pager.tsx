import type { Media } from '@e-master/api';
import { Play } from 'lucide-react-native';
import { useState } from 'react';
import { FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';
import { icon, media as mediaColors, radius, space } from '@/shared/theme';
import { MediaImage } from './media-image';
import { Tap } from './tap';
import { Text } from './text';

const PLAY = 52;

type MediaPagerProps = { media: Media[]; height: number; onOpen: (index: number) => void; openLabel: string };

export function MediaPager({ media, height, onOpen, openLabel }: MediaPagerProps) {
  const { width } = useWindowDimensions();
  const [index, setIndex] = useState(0);
  return (
    <View style={{ height }}>
      <FlatList
        data={media}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        getItemLayout={(_, position) => ({ length: width, offset: width * position, index: position })}
        onMomentumScrollEnd={(event) => setIndex(Math.round(event.nativeEvent.contentOffset.x / width))}
        renderItem={({ item, index: position }) => (
          <Tap accessibilityRole="imagebutton" accessibilityLabel={openLabel} feedback="none" onPress={() => onOpen(position)} style={{ width, height }}>
            <MediaImage source={{ uri: item.posterUrl ?? item.url }} style={StyleSheet.absoluteFill} />
            {item.kind === 'VIDEO' && (
              <View style={styles.play}>
                <Play size={icon.size.xl} color={mediaColors.fg} fill={mediaColors.fg} />
              </View>
            )}
          </Tap>
        )}
      />
      {media.length > 1 && (
        <View style={styles.counter} pointerEvents="none">
          <Text variant="caption" weight="semibold" style={styles.counterText} tabular>
            {index + 1} / {media.length}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  play: { position: 'absolute', top: '50%', left: '50%', width: PLAY, height: PLAY, marginTop: -PLAY / 2, marginLeft: -PLAY / 2, borderRadius: radius.pill, backgroundColor: mediaColors.scrim, alignItems: 'center', justifyContent: 'center' },
  counter: { position: 'absolute', right: space[3], bottom: space[3], paddingHorizontal: space[2], paddingVertical: space[0.5], borderRadius: radius.md, backgroundColor: mediaColors.scrim },
  counterText: { color: mediaColors.fg },
});
