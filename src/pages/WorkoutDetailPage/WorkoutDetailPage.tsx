import { Button, List, Section, Cell, Placeholder } from '@telegram-apps/telegram-ui';
import type { FC, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { Workout, Set } from '@/types/workout';
import { getWorkout, deleteWorkout } from '@/services/workoutService';
import { getExercises } from '@/services/exerciseService';
import { Page } from '@/components/Page.tsx';
import { formatDate, formatDuration } from '@/utils/helpers.ts';

export const WorkoutDetailPage: FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [workout, setWorkout] = useState<Workout | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);
    getWorkout(id)
      .then(setWorkout)
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Не удалось загрузить тренировку');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!id || !confirm('Удалить эту тренировку?')) return;
    setDeleting(true);
    try {
      await deleteWorkout(id);
      navigate('/history');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось удалить тренировку');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <Page back={false}>
        <Section>Загрузка...</Section>
      </Page>
    );
  }

  if (error || !workout) {
    return (
      <Page back={false}>
        <Section>{error || 'Тренировка не найдена'}</Section>
      </Page>
    );
  }

  const exercises = getExercises();
  const totalVolume = workout.exercises.reduce((sum, ex) => {
    return sum + ex.sets.reduce((setSum, set) => setSum + set.weight * set.reps, 0);
  }, 0);

  return (
    <Page back={false}>
      <List>
        <Section header="Информация">
          <Cell subtitle="Дата тренировки">{formatDate(workout.date)}</Cell>
          <Cell subtitle="Длительность">{formatDuration(workout.duration)}</Cell>
          {workout.notes && (
            <Cell subtitle={workout.notes}>Заметки</Cell>
          )}
          <Cell subtitle={`${totalVolume.toLocaleString('ru-RU')} кг`}>
            Общий объем
          </Cell>
        </Section>

        <Section header="Упражнения">
          {workout.exercises.map((ex, exIndex) => {
            const exercise = exercises.find((e) => e.id === ex.exerciseId);
            return (
              <Section key={exIndex}>
                <Cell subtitle={`${exercise?.muscleGroup || ''} · ${exercise?.equipment || ''}`}>
                  {exercise?.name || ex.exerciseId}
                </Cell>
                {ex.sets.map((set: Set, setIndex: number) => (
                  <Cell
                    key={set.id}
                    subtitle={`Повторения: ${set.reps}`}
                    after={`${set.weight} кг · отдых ${set.restTime} сек`}
                  >
                    Подход {setIndex + 1}
                  </Cell>
                ))}
              </Section>
            );
          })}
        </Section>

        <Section>
          <div className="WorkoutDetail__actions">
            <Button
              size="l"
              mode="filled"
              onClick={() => navigate(`/workout/${id}/edit`)}
            >
              Редактировать
            </Button>
            <Button
              size="l"
              mode="destructive"
              onClick={handleDelete}
              disabled={deleting}
              loading={deleting}
            >
              Удалить
            </Button>
          </div>
        </Section>
      </List>
    </Page>
  );
}
