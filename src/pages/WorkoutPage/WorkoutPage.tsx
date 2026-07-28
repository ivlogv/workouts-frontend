import { Button, Input, List, Section, Cell, Textarea } from '@telegram-apps/telegram-ui';
import type { FC, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { Workout, WorkoutExercise, Set, Exercise } from '@/types/workout';
import { getWorkout, createWorkout, updateWorkout } from '@/services/workoutService';
import { getExercises } from '@/services/exerciseService';
import { ExerciseSelector } from '@/components/workout/ExerciseSelector.tsx';
import { ExerciseItem } from '@/components/workout/ExerciseItem.tsx';
import { Page } from '@/components/Page.tsx';

const emptyExercise = (exerciseId: string, name: string): WorkoutExercise => ({
  exerciseId,
  sets: [
    {
      id: crypto.randomUUID(),
      reps: 0,
      weight: 0,
      restTime: 0,
    },
  ],
  name,
});

export const WorkoutPage: FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [duration, setDuration] = useState(60);
  const [notes, setNotes] = useState('');
  const [exercises, setExercises] = useState<Array<WorkoutExercise & { name?: string }>>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);
    getWorkout(id)
      .then((workout) => {
        setDate(workout.date.split('T')[0]);
        setDuration(workout.duration);
        setNotes(workout.notes);
        setExercises(
          workout.exercises.map((ex) => ({
            ...ex,
            name: getExercises().find((e) => e.id === ex.exerciseId)?.name,
          })),
        );
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Не удалось загрузить тренировку');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddExercise = (exercise: Exercise) => {
    setExercises((prev) => [
      ...prev,
      { ...emptyExercise(exercise.id, exercise.name), name: exercise.name },
    ]);
  };

  const handleUpdateSets = (index: number, sets: Set[]) => {
    setExercises((prev) =>
      prev.map((ex, i) => (i === index ? { ...ex, sets } : ex)),
    );
  };

  const handleRemoveExercise = (index: number) => {
    setExercises((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    if (exercises.length === 0) {
      setError('Добавьте хотя бы одно упражнение');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const [year, month, day] = date.split('-').map(Number);
      const payload = {
        date: new Date(year, month - 1, day).toISOString(),
        duration,
        notes,
        exercises: exercises.map(({ name, ...rest }) => rest),
      };
      if (isEdit && id) {
        await updateWorkout(id, payload);
      } else {
        await createWorkout(payload);
      }
      navigate('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось сохранить тренировку');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Page back={false}>
        <Section>Загрузка...</Section>
      </Page>
    );
  }

  if (error) {
    return (
      <Page back={false}>
        <Section>{error}</Section>
      </Page>
    );
  }

  return (
    <Page back={false}>
      <List>
        <Section header={isEdit ? 'Редактирование тренировки' : 'Новая тренировка'}>
          <label className="WorkoutForm__field">
            <span>Дата</span>
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
          <label className="WorkoutForm__field">
            <span>Длительность (мин)</span>
            <Input
              type="number"
              value={String(duration)}
              onChange={(e) => setDuration(Number(e.target.value))}
            />
          </label>
          <label className="WorkoutForm__field">
            <span>Заметки</span>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Что вы чувствовали, как прошла тренировка..."
            />
          </label>
        </Section>

        <Section header="Упражнения">
          <ExerciseSelector onSelect={handleAddExercise} />
          {exercises.map((ex, index) => (
            <ExerciseItem
              key={index}
              exercise={ex}
              onUpdateSets={(sets) => handleUpdateSets(index, sets)}
              onRemove={() => handleRemoveExercise(index)}
            />
          ))}
        </Section>

        {error && <Section>{error}</Section>}

        <Section>
          <div className="WorkoutForm__actions">
            <Button
              size="l"
              mode="filled"
              onClick={handleSave}
              disabled={saving}
              loading={saving}
            >
              {isEdit ? 'Сохранить' : 'Создать тренировку'}
            </Button>
            <Button
              size="l"
              mode="outline"
              onClick={() => navigate(-1)}
              disabled={saving}
            >
              Отмена
            </Button>
          </div>
        </Section>
      </List>
    </Page>
  );
}
