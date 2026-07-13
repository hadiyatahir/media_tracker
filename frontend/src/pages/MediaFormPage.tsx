import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import MediaForm from '../components/media/MediaForm';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { createMedia, fetchMediaById, updateMedia } from '../services/media';
import type { MediaFormValues, MediaItem } from '../types/media';

const buildPayload = (values: MediaFormValues) => ({
  title: values.title,
  type: values.type,
  creator: values.creator,
  genre: values.genre,
  status: values.status,
  rating: values.rating ? Number(values.rating) : null,
  notes: values.notes || null,
});

export default function MediaFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(Boolean(id));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [initialValues, setInitialValues] = useState<Partial<MediaFormValues> | undefined>();

  useEffect(() => {
    if (!id) return;

    const loadEntry = async () => {
      setLoading(true);
      try {
        const media = await fetchMediaById(id);
        setInitialValues({
          title: media.title,
          type: media.type,
          creator: media.creator,
          genre: media.genre,
          status: media.status,
          rating: media.rating?.toString() ?? '',
          notes: media.notes ?? '',
        });
      } catch {
        setError('Could not load this entry.');
      } finally {
        setLoading(false);
      }
    };

    void loadEntry();
  }, [id]);

  const handleSubmit = async (values: MediaFormValues) => {
    setSubmitting(true);
    setError('');
    try {
      if (id) {
        await updateMedia(id, buildPayload(values) as Partial<MediaItem>);
      } else {
        await createMedia(buildPayload(values) as Omit<MediaItem, 'id' | 'createdAt' | 'updatedAt'>);
      }
      navigate('/dashboard');
    } catch {
      setError('Could not save the entry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner label="Preparing form…" />;
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] border border-fuchsia-400/20 bg-gradient-to-br from-fuchsia-500/10 to-slate-900 p-7">
        <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-200">{id ? 'Edit' : 'Add'} media</p>
        <h1 className="mt-2 text-3xl font-semibold text-white">{id ? 'Refine your memory' : 'Capture a new story'}</h1>
        <p className="mt-2 text-slate-300">Create a thoughtful record for your next book or movie.</p>
      </div>

      {error ? <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-3 text-sm text-rose-200">{error}</div> : null}

      <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6">
        <MediaForm initialValues={initialValues} isSubmitting={submitting} onSubmit={handleSubmit} submitLabel={id ? 'Save changes' : 'Add to collection'} />
      </div>
    </div>
  );
}
