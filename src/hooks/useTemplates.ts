import { useState, useEffect } from 'react';
import { getTemplates } from '@/services/templateService';
import type { WorkoutTemplate } from '@/types/workout';

export function useTemplates(): {
  templates: WorkoutTemplate[];
  loading: boolean;
  error: string | null;
} {
  const [templates, setTemplates] = useState<WorkoutTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchTemplates() {
      try {
        setLoading(true);
        setError(null);
        const data = await getTemplates();
        if (!cancelled) {
          setTemplates(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load templates');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchTemplates();

    return () => {
      cancelled = true;
    };
  }, []);

  return { templates, loading, error };
}
