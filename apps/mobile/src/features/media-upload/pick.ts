import type { MediaKind } from '@e-master/api';
import * as ImagePicker from 'expo-image-picker';

export type MediaSource = 'camera' | 'library';

export type LocalAsset = { uri: string; kind: MediaKind; width: number; height: number; mimeType: string | null; size: number | null };

type PickOptions = { limit: number; videos?: boolean };

const toLocal = (asset: ImagePicker.ImagePickerAsset): LocalAsset => ({
  uri: asset.uri,
  kind: asset.type === 'video' ? 'VIDEO' : 'PHOTO',
  width: asset.width,
  height: asset.height,
  mimeType: asset.mimeType ?? null,
  size: asset.fileSize ?? null,
});

export async function pickMedia(source: MediaSource, { limit, videos }: PickOptions): Promise<LocalAsset[] | 'denied'> {
  if (limit <= 0) return [];
  const mediaTypes: ImagePicker.MediaType[] = videos ? ['images', 'videos'] : ['images'];
  if (source === 'camera') {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) return 'denied';
    const result = await ImagePicker.launchCameraAsync({ mediaTypes, quality: 1, videoMaxDuration: 60 });
    return result.canceled ? [] : result.assets.map(toLocal);
  }
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes,
    allowsMultipleSelection: limit > 1,
    selectionLimit: limit,
    orderedSelection: true,
    quality: 1,
  });
  return result.canceled ? [] : result.assets.slice(0, limit).map(toLocal);
}
