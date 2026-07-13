import api from './api';
import type { MediaItem } from '../types/media';

export async function fetchMedia() {
  const { data } = await api.get<MediaItem[]>('/media');
  return data;
}

export async function fetchMediaById(id: string) {
  const { data } = await api.get<MediaItem>(`/media/${id}`);
  return data;
}

export async function createMedia(payload: Omit<MediaItem, 'id' | 'createdAt' | 'updatedAt'>) {
  const { data } = await api.post<MediaItem>('/media', payload);
  return data;
}

export async function updateMedia(id: string, payload: Partial<MediaItem>) {
  const { data } = await api.patch<MediaItem>(`/media/${id}`, payload);
  return data;
}

export async function deleteMedia(id: string) {
  const { data } = await api.delete<MediaItem>(`/media/${id}`);
  return data;
}
