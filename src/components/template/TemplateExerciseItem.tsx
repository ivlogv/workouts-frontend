import { Button, List, Section, Cell } from '@telegram-apps/telegram-ui';
import type { FC } from 'react';
import type { TemplateExercise } from '@/types/workout';
import { TemplateSetEditor } from '@/components/template/TemplateSetEditor.tsx';
import './TemplateExerciseItem.css';

interface TemplateExerciseItemProps {
  exercise: TemplateExercise & { name?: string };
  onChange: (data: TemplateExercise) => void;
  onRemove: () => void;
}

export const TemplateExerciseItem: FC<TemplateExerciseItemProps> = ({
  exercise,
  onChange,
  onRemove,
}) => {
  return (
    <Section className="TemplateExerciseItem">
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
      <TemplateSetEditor
        exercise={exercise}
        onChange={onChange}
        onRemove={onRemove}
      />
    </Section>
  );
}
