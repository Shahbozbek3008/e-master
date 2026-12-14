import type { Media } from '@e-master/api';
import { File, UploadType } from 'expo-file-system';
import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';
import { api } from '@/shared/api';
import type { LocalAsset } from './pick';

const MAX_EDGE = 1600;
const JPEG_QUALITY = 0.8;

type Prepared = { uri: string; contentType: string; size: number };

async function preparePhoto(asset: LocalAsset): Promise<Prepared> {
  const landscape = asset.width >= asset.height;
  const context = ImageManipulator.manipulate(asset.uri);
  if (Math.max(asset.width, asset.height) > MAX_EDGE) context.resize(landscape ? { width: MAX_EDGE } : { height: MAX_EDGE });
  const image = await context.renderAsync();
  const result = await image.saveAsync({ compress: JPEG_QUALITY, format: SaveFormat.JPEG });
  return { uri: result.uri, contentType: 'image/jpeg', size: new File(result.uri).size };
}

const prepareVideo = (asset: LocalAsset): Prepared => ({
  uri: asset.uri,
  contentType: asset.mimeType ?? 'video/mp4',
  size: asset.size ?? new File(asset.uri).size,
});

export async function uploadAsset(asset: LocalAsset): Promise<Media> {
  const prepared = asset.kind === 'PHOTO' ? await preparePhoto(asset) : prepareVideo(asset);
  const ticket = await api().uploads.presign({ kind: asset.kind, contentType: prepared.contentType, size: prepared.size });
  if (ticket.uploadUrl) {
    const result = await new File(prepared.uri).upload(ticket.uploadUrl, {
      httpMethod: 'PUT',
      uploadType: UploadType.BINARY_CONTENT,
      headers: { 'Content-Type': prepared.contentType },
    });
    if (result.status >= 300) throw new Error(`upload ${result.status}`);
  }
  return ticket.media;
}
