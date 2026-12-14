import type { Media } from '@e-master/api';
import { create } from 'zustand';

type GalleryState = { media: Media[]; index: number; show: (media: Media[], index: number) => void };

export const useGallery = create<GalleryState>((set) => ({
  media: [],
  index: 0,
  show: (media, index) => set({ media, index }),
}));
