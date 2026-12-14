import type { Media } from '@e-master/api';
import { Play } from 'lucide-react-native';
import { useState } from 'react';
import { FlatList, StyleSheet, useWindowDimensions, View } from 'react-native';
import { MediaImage } from './media-image';
import { Tap } from './tap';
import { Text } from './text';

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
                <Play size={22} color="#FFFFFF" fill="#FFFFFF" />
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
  play: { position: 'absolute', top: '50%', left: '50%', width: 52, height: 52, marginTop: -26, marginLeft: -26, borderRadius: 26, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center' },
  counter: { position: 'absolute', right: 12, bottom: 12, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8, backgroundColor: 'rgba(0,0,0,0.55)' },
  counterText: { color: '#FFFFFF' },
});
