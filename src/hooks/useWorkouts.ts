import { useState, useEffect } from 'react';
import { getWorkouts } from '@/services/workoutService';
import type { Workout } from '@/types/workout';

export function useWorkouts(): {
  workouts: Workout[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
} {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchWorkouts() {
      try {
        setLoading(true);
        setError(null);
        const data = await getWorkouts();
        if (!cancelled) {
          setWorkouts(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load workouts');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchWorkouts();

    return () => {
      cancelled = true;
    };
  }, []);

  const refetch = () => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    getWorkouts()
      .then((data) => {
        if (!cancelled) setWorkouts(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load workouts');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
  };

  return { workouts, loading, error, refetch };
}
