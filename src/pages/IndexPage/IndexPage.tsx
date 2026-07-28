import { Section, Cell, List, Button } from '@telegram-apps/telegram-ui';
import type { FC } from 'react';
import { Link } from '@/components/Link/Link.tsx';
import { Page } from '@/components/Page.tsx';
import { useWorkouts } from '@/hooks/useWorkouts.ts';
import { useInitData } from '@/hooks/useInitData.ts';
import { WorkoutCard } from '@/components/workout/WorkoutCard.tsx';
import { StatsCard } from '@/components/workout/StatsCard.tsx';
import { EmptyState } from '@/components/workout/EmptyState.tsx';
import {
  getStartOfWeek,
  isThisWeek,
  formatDuration,
  getTotalDuration,
  getTotalVolume,
} from '@/utils/helpers.ts';
import { useNavigate } from 'react-router-dom';

export const IndexPage: FC = () => {
  const { user } = useInitData();
  const { workouts, loading, error } = useWorkouts();
  const navigate = useNavigate();

  const thisWeekWorkouts = workouts.filter((w) => isThisWeek(w.date));
  const weekDuration = getTotalDuration(thisWeekWorkouts);
  const weekVolume = getTotalVolume(thisWeekWorkouts);
  const recentWorkouts = [...workouts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  if (error) {
    return (
      <Page back={false}>
        <Section>Ошибка загрузки данных: {error}</Section>
      </Page>
    );
  }

  return (
    <Page back={false}>
      <List>
        <Section header={`Привет, ${user?.firstName || 'пользователь'}!`}>
          <Cell subtitle="Добро пожаловать в трекер тренировок">
            📊 Workout Tracker
          </Cell>
        </Section>

        <Section header="Быстрые действия">
          <Link to="/workout/new">
            <Cell subtitle="Начать новую тренировку" after="+">
              Новая тренировка
            </Cell>
          </Link>
          <Link to="/history">
            <Cell subtitle="Просмотреть прошлые тренировки">История</Cell>
          </Link>
          <Link to="/templates">
            <Cell subtitle="Управление шаблонами">Шаблоны</Cell>
          </Link>
          <Link to="/stats">
            <Cell subtitle="Графики и личные рекорды">Статистика</Cell>
          </Link>
        </Section>

        <Section header="Эта неделя">
          <StatsCard
            title="Тренировок"
            value={thisWeekWorkouts.length}
            unit="шт"
            description={formatDuration(weekDuration)}
          />
          <StatsCard
            title="Объем"
            value={weekVolume.toLocaleString('ru-RU')}
            unit="кг"
            description="Суммарный вес повторений"
          />
        </Section>

        <Section header="Последние тренировки">
          {loading ? (
            <Cell subtitle="Загрузка...">Загрузка</Cell>
          ) : recentWorkouts.length === 0 ? (
            <EmptyState
              icon="🏋️"
              title="Нет тренировок"
              description="Начните свою первую тренировку, чтобы отслеживать прогресс"
              action={{
                label: 'Новая тренировка',
                onClick: () => navigate('/workout/new'),
              }}
            />
          ) : (
            recentWorkouts.map((workout) => (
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
