import type { Media } from '@e-master/api';
import { useCallback, useMemo, useRef, useState } from 'react';
import type { LocalAsset } from './pick';
import { uploadAsset } from './upload';

export type UploadItem =
  | { key: string; status: 'done'; media: Media; preview: string }
  | { key: string; status: 'uploading' | 'failed'; asset: LocalAsset; preview: string };

const fromMedia = (media: Media): UploadItem => ({ key: media.id, status: 'done', media, preview: media.posterUrl ?? media.url });

export function useMediaUploads(initial: Media[] = []) {
  const [items, setItems] = useState<UploadItem[]>(() => initial.map(fromMedia));
  const counter = useRef(0);

  const patch = useCallback((key: string, next: UploadItem | null) => {
    setItems((current) => (next ? current.map((item) => (item.key === key ? next : item)) : current.filter((item) => item.key !== key)));
  }, []);

  const run = useCallback(
    (key: string, asset: LocalAsset) => {
      uploadAsset(asset)
        .then((media) => patch(key, { key, status: 'done', media, preview: asset.uri }))
        .catch(() => patch(key, { key, status: 'failed', asset, preview: asset.uri }));
    },
    [patch],
  );

  const add = useCallback(
    (assets: LocalAsset[]) => {
      const created = assets.map((asset) => ({ key: `local-${(counter.current += 1)}`, status: 'uploading' as const, asset, preview: asset.uri }));
      setItems((current) => [...current, ...created]);
      created.forEach((item) => run(item.key, item.asset));
    },
    [run],
  );

  const retry = useCallback(
    (key: string) => {
      const item = items.find((entry) => entry.key === key);
      if (!item || item.status !== 'failed') return;
      patch(key, { ...item, status: 'uploading' });
      run(key, item.asset);
    },
    [items, patch, run],
  );

  const remove = useCallback((key: string) => patch(key, null), [patch]);

  const reset = useCallback((media: Media[]) => setItems(media.map(fromMedia)), []);

  return useMemo(() => {
    const done = items.flatMap((item) => (item.status === 'done' ? [item.media] : []));
    return {
      items,
      media: done,
      mediaIds: done.map((media) => media.id),
      uploading: items.filter((item) => item.status === 'uploading').length,
      failed: items.filter((item) => item.status === 'failed').length,
      add,
      retry,
      remove,
      reset,
    };
  }, [items, add, retry, remove, reset]);
}

export type MediaUploads = ReturnType<typeof useMediaUploads>;
