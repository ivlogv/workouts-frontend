import { Button, List, Section, Cell } from '@telegram-apps/telegram-ui';
import type { FC } from 'react';
import type { WorkoutExercise, Set, Exercise } from '@/types/workout';
import { SetEditor } from '@/components/workout/SetEditor.tsx';
import './ExerciseItem.css';

interface ExerciseItemProps {
  exercise: WorkoutExercise & { name?: string };
  onUpdateSets: (sets: Set[]) => void;
  onRemove: () => void;
}

export const ExerciseItem: FC<ExerciseItemProps> = ({
  exercise,
  onUpdateSets,
  onRemove,
}) => {
  return (
    <Section className="ExerciseItem">
      <Cell
        subtitle={exercise.name || exercise.exerciseId}
        after={
          <Button size="s" mode="outline" onClick={onRemove}>
            Удалить
          </Button>
        }
      >
        {exercise.name || 'Упражнение'}
      </Cell>
      <SetEditor sets={exercise.sets} onChange={onUpdateSets} />
    </Section>
  );
}
