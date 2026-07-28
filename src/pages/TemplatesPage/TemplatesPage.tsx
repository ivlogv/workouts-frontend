import { Button, Input, List, Section, Cell } from '@telegram-apps/telegram-ui';
import type { FC, useState } from 'react';
import { Link } from '@/components/Link/Link.tsx';
import { Page } from '@/components/Page.tsx';
import { useTemplates } from '@/hooks/useTemplates.ts';
import { createTemplate, deleteTemplate } from '@/services/templateService';
import { ExerciseSelector } from '@/components/workout/ExerciseSelector.tsx';
import { TemplateExerciseItem } from '@/components/template/TemplateExerciseItem.tsx';
import type { TemplateExercise } from '@/types/workout';
import './TemplatesPage.css';

export const TemplatesPage: FC = () => {
  const { templates, loading, error, refetch } = useTemplates();
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [exercises, setExercises] = useState<
    Array<TemplateExercise & { name?: string }>
  >([]);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleAddExercise = (exercise: { id: string; name: string }) => {
    setExercises((prev) => [
      ...prev,
      {
        exerciseId: exercise.id,
        sets: 3,
        reps: 10,
        restTime: 60,
        name: exercise.name,
      },
    ]);
  };

  const handleUpdateExercise = (
    index: number,
    data: TemplateExercise,
  ) => {
    setExercises((prev) =>
      prev.map((ex, i) => (i === index ? { ...ex, ...data } : ex)),
    );
  };

  const handleRemoveExercise = (index: number) => {
    setExercises((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    if (!name.trim()) {
      setFormError('Введите название шаблона');
      return;
    }
    if (exercises.length === 0) {
      setFormError('Добавьте хотя бы одно упражнение');
      return;
    }
    setSaving(true);
    setFormError(null);
    try {
      await createTemplate({
        name,
        exercises: exercises.map(({ name, ...rest }) => rest),
      });
      setName('');
      setExercises([]);
      setShowForm(false);
      refetch();
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Не удалось сохранить шаблон',
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Удалить этот шаблон?')) return;
    try {
      await deleteTemplate(id);
      refetch();
    } catch (err) {
      console.error('Failed to delete template:', err);
    }
  };

  return (
    <Page back={true}>
      <List>
        <Section>
          {!showForm ? (
            <Button
              size="l"
              mode="filled"
              onClick={() => setShowForm(true)}
              className="TemplatesPage__create"
            >
              Создать шаблон
            </Button>
          ) : (
            <div className="TemplatesPage__form">
              <Input
                placeholder="Название шаблона"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="TemplatesPage__name"
              />
              <ExerciseSelector onSelect={handleAddExercise} />
              {exercises.map((ex, index) => (
                <TemplateExerciseItem
                  key={index}
                  exercise={ex}
                  onChange={(data) => handleUpdateExercise(index, data)}
                  onRemove={() => handleRemoveExercise(index)}
                />
              ))}
              {formError && <Section>{formError}</Section>}
              <div className="TemplatesPage__formActions">
                <Button
                  size="l"
                  mode="filled"
                  onClick={handleSave}
                  disabled={saving}
                  loading={saving}
                >
                  Сохранить
                </Button>
                <Button
                  size="l"
                  mode="outline"
                  onClick={() => {
                    setShowForm(false);
                    setName('');
                    setExercises([]);
                    setFormError(null);
                  }}
                  disabled={saving}
                >
                  Отмена
                </Button>
              </div>
            </div>
          )}
        </Section>

        <Section header="Мои шаблоны">
          {error && <Section>Ошибка загрузки: {error}</Section>}
          {loading ? (
            <Cell subtitle="Загрузка...">Загрузка</Cell>
          ) : templates.length === 0 ? (
            <Cell subtitle="Создайте шаблон для быстрого старта тренировки">
              Нет шаблонов
            </Cell>
          ) : (
            templates.map((template) => (
              <Link key={template.id} to={`/templates/${template.id}/start`}>
                <Cell
                  subtitle={`${template.exercises.length} упражнений`}
                  after={
                    <Button
                      size="s"
                      mode="outline"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleDelete(template.id);
                      }}
                    >
                      Удалить
                    </Button>
                  }
                >
                  {template.name}
                </Cell>
              </Link>
            ))
          )}
        </Section>
      </List>
    </Page>
  );
}
