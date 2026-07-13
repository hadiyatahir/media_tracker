export type MediaType = 'BOOK' | 'MOVIE';
export type MediaStatus = 'PLANNED' | 'IN_PROGRESS' | 'COMPLETED';

export interface MediaItem {
  id: string;
  title: string;
  type: MediaType;
  creator: string;
  genre: string;
  status: MediaStatus;
  rating?: number | null;
  notes?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface MediaFormValues {
  title: string;
  type: MediaType;
  creator: string;
  genre: string;
  status: MediaStatus;
  rating: string;
  notes: string;
}
