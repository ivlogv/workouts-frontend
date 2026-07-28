import { Button, Cell, List, Section } from '@telegram-apps/telegram-ui';
import type { FC, ReactNode } from 'react';
import './WorkoutCard.css';

interface WorkoutCardProps {
  id: string;
  date: string;
  duration: number;
  exercisesCount: number;
  onClick?: (id: string) => void;
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} мин`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h} ч ${m} мин` : `${h} ч`;
}

export const WorkoutCard: FC<WorkoutCardProps> = ({
  id,
  date,
  duration,
  exercisesCount,
  onClick,
}) => {
  return (
    <Cell
      onClick={() => onClick?.(id)}
      subtitle={`${formatDate(date)} · ${formatDuration(duration)} · ${exercisesCount} упр.`}
    >
      Тренировка
    </Cell>
  );
}
