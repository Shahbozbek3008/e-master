import type { Media } from '@e-master/api';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import type { LocalAsset } from './pick';
import { uploadAsset } from './upload';
import { useMediaUploads } from './use-media-uploads';

jest.mock('./upload', () => ({ uploadAsset: jest.fn() }));

const upload = jest.mocked(uploadAsset);

const asset = (name: string): LocalAsset => ({ uri: `file:///${name}.jpg`, kind: 'PHOTO', width: 1200, height: 800, mimeType: 'image/jpeg', size: 1000 });

const media = (id: string) => ({ id, kind: 'PHOTO', url: `https://cdn.test/${id}.jpg` }) as Media;

/** A promise the test settles by hand, to observe the in-between "uploading" state. */
function deferred<T>() {
  let resolve!: (value: T) => void;
  let reject!: (error: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

beforeEach(() => upload.mockReset());

describe('useMediaUploads', () => {
  it('starts from media the form already has', async () => {
    const { result } = await renderHook(() => useMediaUploads([media('m1')]));
    expect(result.current.mediaIds).toEqual(['m1']);
    expect(result.current.items[0]).toMatchObject({ status: 'done', preview: 'https://cdn.test/m1.jpg' });
  });

  it('shows a file as uploading, then only submits it once it is done', async () => {
    const pending = deferred<Media>();
    upload.mockReturnValueOnce(pending.promise);
    const { result } = await renderHook(() => useMediaUploads());

    await act(async () => result.current.add([asset('a')]));
    expect(result.current.uploading).toBe(1);
    expect(result.current.mediaIds).toEqual([]);

    await act(async () => pending.resolve(media('a1')));
    expect(result.current.uploading).toBe(0);
    expect(result.current.mediaIds).toEqual(['a1']);
  });

  it('marks a failed upload and lets the user retry it', async () => {
    upload.mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce(media('b1'));
    const { result } = await renderHook(() => useMediaUploads());

    await act(async () => result.current.add([asset('b')]));
    await waitFor(() => expect(result.current.failed).toBe(1));
    expect(result.current.mediaIds).toEqual([]);

    const key = result.current.items[0]!.key;
    await act(async () => result.current.retry(key));
    await waitFor(() => expect(result.current.mediaIds).toEqual(['b1']));
    expect(result.current.failed).toBe(0);
    expect(upload).toHaveBeenCalledTimes(2);
  });

  it('keeps the order the user picked even when uploads finish out of order', async () => {
    const first = deferred<Media>();
    const second = deferred<Media>();
    upload.mockReturnValueOnce(first.promise).mockReturnValueOnce(second.promise);
    const { result } = await renderHook(() => useMediaUploads());

    await act(async () => result.current.add([asset('one'), asset('two')]));
    await act(async () => second.resolve(media('two')));
    await act(async () => first.resolve(media('one')));

    expect(result.current.mediaIds).toEqual(['one', 'two']);
  });

  it('removes an item and gives every new file a unique key', async () => {
    upload.mockResolvedValue(media('x'));
    const { result } = await renderHook(() => useMediaUploads());

    await act(async () => result.current.add([asset('c'), asset('d')]));
    const keys = result.current.items.map((item) => item.key);
    expect(new Set(keys).size).toBe(2);

    await act(async () => result.current.remove(keys[0]!));
    expect(result.current.items.map((item) => item.key)).toEqual([keys[1]]);
  });

  it('ignores retry for an item that has not failed', async () => {
    upload.mockResolvedValue(media('e1'));
    const { result } = await renderHook(() => useMediaUploads());

    await act(async () => result.current.add([asset('e')]));
    await waitFor(() => expect(result.current.mediaIds).toEqual(['e1']));
    await act(async () => result.current.retry(result.current.items[0]!.key));

    expect(upload).toHaveBeenCalledTimes(1);
  });
});
