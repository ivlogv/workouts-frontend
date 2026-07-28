import type { Workout, WorkoutTemplate } from '@/types/workout';

const KEY_WORKOUTS = 'workouts';
const KEY_TEMPLATES = 'templates';

// Workouts
export function getLocalWorkouts(): Workout[] {
  const raw = localStorage.getItem(KEY_WORKOUTS);
  return raw ? JSON.parse(raw) : [];
}

export function getLocalWorkout(id: string): Workout | undefined {
  return getLocalWorkouts().find((w) => w.id === id);
}

export function saveLocalWorkout(workout: Workout): void {
  const workouts = getLocalWorkouts();
  workouts.push(workout);
  localStorage.setItem(KEY_WORKOUTS, JSON.stringify(workouts));
}

export function updateLocalWorkout(id: string, patch: Partial<Workout>): Workout {
  const workouts = getLocalWorkouts();
  const index = workouts.findIndex((w) => w.id === id);
  if (index === -1) {
    throw new Error('Workout not found');
  }
  workouts[index] = { ...workouts[index], ...patch };
  localStorage.setItem(KEY_WORKOUTS, JSON.stringify(workouts));
  return workouts[index];
}

export function deleteLocalWorkout(id: string): void {
  const workouts = getLocalWorkouts().filter((w) => w.id !== id);
  localStorage.setItem(KEY_WORKOUTS, JSON.stringify(workouts));
}

// Templates
export function getLocalTemplates(): WorkoutTemplate[] {
  const raw = localStorage.getItem(KEY_TEMPLATES);
  return raw ? JSON.parse(raw) : [];
}

export function getLocalTemplate(id: string): WorkoutTemplate | undefined {
  return getLocalTemplates().find((t) => t.id === id);
}

export function saveLocalTemplate(template: WorkoutTemplate): void {
  const templates = getLocalTemplates();
  templates.push(template);
  localStorage.setItem(KEY_TEMPLATES, JSON.stringify(templates));
}

export function updateLocalTemplate(id: string, patch: Partial<WorkoutTemplate>): WorkoutTemplate {
  const templates = getLocalTemplates();
  const index = templates.findIndex((t) => t.id === id);
  if (index === -1) {
    throw new Error('Template not found');
  }
  templates[index] = { ...templates[index], ...patch };
  localStorage.setItem(KEY_TEMPLATES, JSON.stringify(templates));
  return templates[index];
}

export function deleteLocalTemplate(id: string): void {
  const templates = getLocalTemplates().filter((t) => t.id !== id);
  localStorage.setItem(KEY_TEMPLATES, JSON.stringify(templates));
}
