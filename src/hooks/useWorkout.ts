import { useState, useEffect } from 'react';
import { getWorkout } from '@/services/workoutService';
import type { Workout } from '@/types/workout';

export function useWorkout(id: string): {
  workout: Workout | null;
  loading: boolean;
  error: string | null;
} {
  const [workout, setWorkout] = useState<Workout | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function fetchWorkout() {
      try {
        setLoading(true);
        setError(null);
        const data = await getWorkout(id);
        if (!cancelled) {
          setWorkout(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load workout');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchWorkout();

    return () => {
      cancelled = true;
    };
  }, [id]);

  return { workout, loading, error };
}
