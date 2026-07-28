import { List, Section, Cell, Placeholder } from '@telegram-apps/telegram-ui';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell as RechartsCell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { FC } from 'react';
import { Page } from '@/components/Page.tsx';
import { useWorkouts } from '@/hooks/useWorkouts.ts';
import { getExercises } from '@/services/exerciseService';
import {
  getWorkoutsByWeek,
  getMuscleGroupStats,
  getPersonalRecords,
} from '@/utils/helpers.ts';
import './StatsPage.css';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

export const StatsPage: FC = () => {
  const { workouts, error } = useWorkouts();
  const exercises = getExercises();

  if (error) {
    return (
      <Page back={true}>
        <Section>Ошибка загрузки данных: {error}</Section>
      </Page>
    );
  }

  if (workouts.length === 0) {
    return (
    <Page back={true}>
        <Placeholder
          header="Нет данных"
          description="Начните тренироваться, чтобы здесь появилась статистика"
        />
      </Page>
    );
  }

  const weekData = getWorkoutsByWeek(workouts, 4);
  const muscleGroupData = getMuscleGroupStats(workouts, exercises);
  const personalRecords = getPersonalRecords(workouts, exercises);

  return (
    <Page back={false}>
      <List>
        <Section header="Частота тренировок">
          <div className="StatsPage__chart">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weekData}>
                <XAxis dataKey="week" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" name="Тренировок" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Section>

        <Section header="Объем (кг)">
          <div className="StatsPage__chart">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={weekData}>
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="volume"
                  name="Объем"
                  stroke="#8884d8"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Section>

        <Section header="Мышечные группы">
          <div className="StatsPage__chart">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={muscleGroupData}
                  dataKey="volume"
                  nameKey="muscleGroup"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                >
                  {muscleGroupData.map((entry, index) => (
                    <RechartsCell
                      key={entry.muscleGroup}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Section>

        <Section header="Личные рекорды">
          {personalRecords.map((record) => (
            <Cell
              key={record.exerciseName}
              subtitle={`Макс. вес: ${record.maxWeight} кг · Макс. повторов: ${record.maxReps}`}
            >
              {record.exerciseName}
            </Cell>
          ))}
        </Section>
      </List>
    </Page>
  );
}
