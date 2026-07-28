import { Button, List, Section, Cell, Placeholder } from '@telegram-apps/telegram-ui';
import type { FC, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type { WorkoutTemplate, WorkoutExercise, Set } from '@/types/workout';
import { getTemplate } from '@/services/templateService';
import { createWorkout } from '@/services/workoutService';
import { getExercises } from '@/services/exerciseService';
import { Page } from '@/components/Page.tsx';

function createSetFromTarget(reps: number, restTime: number): Set {
  return {
    id: crypto.randomUUID(),
    reps,
    weight: 0,
    restTime,
  };
}

export const TemplateStartPage: FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [template, setTemplate] = useState<WorkoutTemplate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);
    getTemplate(id)
      .then(setTemplate)
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'Не удалось загрузить шаблон');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleStartWorkout = async () => {
    if (!template) return;
    setStarting(true);
    setError(null);
    try {
      const exercises = getExercises();
      const workoutExercises: WorkoutExercise[] = template.exercises.map((te) => ({
        exerciseId: te.exerciseId,
        sets: Array.from({ length: te.sets }, () =>
          createSetFromTarget(te.reps, te.restTime),
        ),
      }));

      const now = new Date();
      const workout = await createWorkout({
        date: new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString(),
        duration: 0,
        notes: `Начато по шаблону: ${template.name}`,
        exercises: workoutExercises,
      });

      navigate(`/workout/${workout.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось начать тренировку');
    } finally {
      setStarting(false);
    }
  };

  if (loading) {
    return (
      <Page back={true}>
        <Section>Загрузка...</Section>
      </Page>
    );
  }

  if (error || !template) {
    return (
      <Page back={true}>
        <Section>{error || 'Шаблон не найден'}</Section>
      </Page>
    );
  }

  const exercises = getExercises();

  return (
    <Page back={false}>
      <List>
        <Section header={template.name}>
          <Cell subtitle="Начните тренировку по этому шаблону">
            {template.exercises.length} упражнений
          </Cell>
        </Section>

        <Section header="Упражнения">
          {template.exercises.map((te, index) => {
            const exercise = exercises.find((e) => e.id === te.exerciseId);
            return (
              <Cell
                key={index}
                subtitle={`${exercise?.muscleGroup || ''} · ${te.sets} подходов × ${te.reps} повт. · отдых ${te.restTime} сек`}
                after={exercise?.name || te.exerciseId}
              >
                Упражнение {index + 1}
              </Cell>
            );
          })}
        </Section>

        {error && <Section>{error}</Section>}

        <Section>
          <Button
            size="l"
            mode="filled"
            onClick={handleStartWorkout}
            disabled={starting}
            loading={starting}
          >
            Начать тренировку
          </Button>
        </Section>
      </List>
    </Page>
  );
}
