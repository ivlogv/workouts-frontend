import { Button, Input, List, Section } from '@telegram-apps/telegram-ui';
import type { FC } from 'react';
import { useMemo, useState } from 'react';
import { Link } from '@/components/Link/Link.tsx';
import { Page } from '@/components/Page.tsx';
import { useWorkouts } from '@/hooks/useWorkouts.ts';
import { WorkoutCard } from '@/components/workout/WorkoutCard.tsx';
import { EmptyState } from '@/components/workout/EmptyState.tsx';
import { getExercises } from '@/services/exerciseService';
import './HistoryPage.css';

type DateRange = 'week' | 'month' | 'all';

const dateRangeOptions: SelectOption[] = [
  { value: 'week', text: 'Последняя неделя' },
  { value: 'month', text: 'Последний месяц' },
  { value: 'all', text: 'Все время' },
];

const muscleGroupOptions: SelectOption[] = [
  { value: '', text: 'Все группы' },
];

export const HistoryPage: FC = () => {
  const { workouts, loading, error } = useWorkouts();
  const [dateRange, setDateRange] = useState<DateRange>('all');
  const [exerciseQuery, setExerciseQuery] = useState('');
  const [muscleGroup, setMuscleGroup] = useState('');

  const exercises = getExercises();
  const muscleGroups = useMemo(
    () => Array.from(new Set(exercises.map((e) => e.muscleGroup))),
    [exercises],
  );

  const filtered = useMemo(() => {
    let result = [...workouts];

    if (dateRange === 'week') {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      result = result.filter((w) => new Date(w.date) >= weekAgo);
    } else if (dateRange === 'month') {
      const monthAgo = new Date();
      monthAgo.setDate(monthAgo.getDate() - 30);
      result = result.filter((w) => new Date(w.date) >= monthAgo);
    }

    if (exerciseQuery.trim()) {
      const lower = exerciseQuery.toLowerCase();
      result = result.filter((w) =>
        w.exercises.some((ex) => {
          const exercise = exercises.find((e) => e.id === ex.exerciseId);
          return (
            exercise?.name.toLowerCase().includes(lower) ||
            exercise?.muscleGroup.toLowerCase().includes(lower)
          );
        }),
      );
    }

    if (muscleGroup) {
      result = result.filter((w) =>
        w.exercises.some((ex) => {
          const exercise = exercises.find((e) => e.id === ex.exerciseId);
          return exercise?.muscleGroup === muscleGroup;
        }),
      );
    }

    return result.sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );
  }, [workouts, dateRange, exerciseQuery, muscleGroup, exercises]);

  const hasFilters = dateRange !== 'all' || exerciseQuery || muscleGroup;

  return (
    <Page back={true}>
      <List>
        <Section header="Фильтры">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value as DateRange)}
            className="HistoryPage__select"
          >
            {dateRangeOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.text}
              </option>
            ))}
          </select>
          <Input
            placeholder="Поиск по упражнению..."
            value={exerciseQuery}
            onChange={(e) => setExerciseQuery(e.target.value)}
            className="HistoryPage__search"
          />
          <select
            value={muscleGroup}
            onChange={(e) => setMuscleGroup(e.target.value)}
            className="HistoryPage__select"
          >
            {muscleGroupOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.text}
              </option>
            ))}
            {muscleGroups.map((mg) => (
              <option key={mg} value={mg}>
                {mg}
              </option>
            ))}
          </select>
          {hasFilters && (
            <Button
              size="s"
              mode="outline"
              onClick={() => {
                setDateRange('all');
                setExerciseQuery('');
                setMuscleGroup('');
              }}
            >
              Сбросить фильтры
            </Button>
          )}
        </Section>

        <Section header="Тренировки">
          {error && <Section>Ошибка загрузки: {error}</Section>}
          {filtered.length === 0 ? (
            <EmptyState
              icon="📋"
              title="Нет тренировок"
              description={
                hasFilters
                  ? 'Попробуйте изменить фильтры'
                  : 'Начните свою первую тренировку'
              }
              action={
                !hasFilters
                  ? {
                      label: 'Новая тренировка',
                      onClick: () => {
                        window.location.hash = '#/workout/new';
                      },
                    }
                  : undefined
              }
            />
          ) : (
            filtered.map((workout) => (
              <Link key={workout.id} to={`/workout/${workout.id}`}>
                <WorkoutCard
                  id={workout.id}
                  date={workout.date}
                  duration={workout.duration}
                  exercisesCount={workout.exercises.length}
                />
              </Link>
            ))
          )}
        </Section>
      </List>
    </Page>
  );
}
