import { Input, List, Section, Cell, Button } from '@telegram-apps/telegram-ui';
import type { FC } from 'react';
import type { TemplateExercise } from '@/types/workout';
import './TemplateSetEditor.css';

interface TemplateSetEditorProps {
  exercise: TemplateExercise;
  onChange: (data: TemplateExercise) => void;
  onRemove: () => void;
}

export const TemplateSetEditor: FC<TemplateSetEditorProps> = ({
  exercise,
  onChange,
  onRemove,
}) => {
  return (
    <Section className="TemplateSetEditor">
      <Cell
        subtitle={
          <div className="TemplateSetEditor__row">
            <label className="TemplateSetEditor__field">
              <span>Подходы</span>
              <Input
                type="number"
                value={String(exercise.sets)}
                onChange={(e) =>
                  onChange({ ...exercise, sets: Number(e.target.value) })
                }
              />
            </label>
            <label className="TemplateSetEditor__field">
              <span>Повторения</span>
              <Input
                type="number"
                value={String(exercise.reps)}
                onChange={(e) =>
                  onChange({ ...exercise, reps: Number(e.target.value) })
                }
              />
            </label>
            <label className="TemplateSetEditor__field">
              <span>Отдых (сек)</span>
              <Input
                type="number"
                value={String(exercise.restTime)}
                onChange={(e) =>
                  onChange({ ...exercise, restTime: Number(e.target.value) })
                }
              />
            </label>
            <Button
              size="s"
              mode="outline"
              onClick={onRemove}
              className="TemplateSetEditor__remove"
            >
              ✕
            </Button>
          </div>
        }
      >
        Целевые показатели
      </Cell>
    </Section>
  );
}
