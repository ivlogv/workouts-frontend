import { Input, List, Section, Cell, Button } from '@telegram-apps/telegram-ui';
import type { FC } from 'react';
import type { Set } from '@/types/workout';
import './SetEditor.css';

interface SetEditorProps {
  sets: Set[];
  onChange: (sets: Set[]) => void;
}

function createSet(): Set {
  return {
    id: crypto.randomUUID(),
    reps: 0,
    weight: 0,
    restTime: 0,
  };
}

export const SetEditor: FC<SetEditorProps> = ({ sets, onChange }) => {
  const handleChange = (id: string, field: keyof Set, value: number) => {
    onChange(
      sets.map((s) => (s.id === id ? { ...s, [field]: value } : s)),
    );
  };

  const addSet = () => {
    onChange([...sets, createSet()]);
  };

  const removeSet = (id: string) => {
    onChange(sets.filter((s) => s.id !== id));
  };

  return (
    <div className="SetEditor">
      <List>
        <Section header="Подходы">
          {sets.map((set, index) => (
            <Cell
              key={set.id}
              subtitle={
                <div className="SetEditor__row">
                  <label className="SetEditor__field">
                    <span>Повторения</span>
                    <Input
                      type="number"
                      value={String(set.reps)}
                      onChange={(e) =>
                        handleChange(set.id, 'reps', Number(e.target.value))
                      }
                    />
                  </label>
                  <label className="SetEditor__field">
                    <span>Вес (кг)</span>
                    <Input
                      type="number"
                      value={String(set.weight)}
                      onChange={(e) =>
                        handleChange(set.id, 'weight', Number(e.target.value))
                      }
                    />
                  </label>
                  <label className="SetEditor__field">
                    <span>Отдых (сек)</span>
                    <Input
                      type="number"
                      value={String(set.restTime)}
                      onChange={(e) =>
                        handleChange(set.id, 'restTime', Number(e.target.value))
                      }
                    />
                  </label>
                  <Button
                    size="s"
                    mode="outline"
                    onClick={() => removeSet(set.id)}
                    className="SetEditor__remove"
                  >
                    ✕
                  </Button>
                </div>
              }
            >
              Подход {index + 1}
            </Cell>
          ))}
          <Cell clickable onClick={addSet} after="+">
            Добавить подход
          </Cell>
        </Section>
      </List>
    </div>
  );
}
