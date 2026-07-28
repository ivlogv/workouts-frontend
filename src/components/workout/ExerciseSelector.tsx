import { Input, List, Section, Cell } from '@telegram-apps/telegram-ui';
import type { FC, useEffect, useState } from 'react';
import type { Exercise } from '@/types/workout';
import { searchExercises } from '@/services/exerciseService';
import './ExerciseSelector.css';

interface ExerciseSelectorProps {
  selectedId?: string;
  onSelect: (exercise: Exercise) => void;
}

export const ExerciseSelector: FC<ExerciseSelectorProps> = ({
  selectedId,
  onSelect,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Exercise[]>([]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const found = searchExercises(query);
    setResults(found);
  }, [query]);

  return (
    <div className="ExerciseSelector">
      <Input
        placeholder="Поиск упражнения..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="ExerciseSelector__input"
      />
      {results.length > 0 ? (
        <List>
          <Section>
            {results.map((ex) => (
              <Cell
                key={ex.id}
                subtitle={`${ex.muscleGroup} · ${ex.equipment}`}
                onClick={() => {
                  onSelect(ex);
                  setQuery('');
                  setResults([]);
                }}
                after={selectedId === ex.id ? '✓' : undefined}
              >
                {ex.name}
              </Cell>
            ))}
          </Section>
        </List>
      ) : query.trim() ? (
        <Section>Ничего не найдено</Section>
      ) : null}
    </div>
  );
}
