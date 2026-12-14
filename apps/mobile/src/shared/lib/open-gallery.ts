import type { Media } from '@e-master/api';
import { router } from 'expo-router';
import { useGallery } from '@/shared/store/gallery';

export function openGallery(media: Media[], index: number) {
  useGallery.getState().show(media, index);
  router.push('/gallery');
}
