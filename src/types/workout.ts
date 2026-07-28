export interface User {
  telegramId: string;
  firstName: string;
  lastName: string;
  username?: string;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  equipment: string;
}

export interface Set {
  id: string;
  reps: number;
  weight: number;
  duration?: number;
  restTime: number;
}

export interface WorkoutExercise {
  exerciseId: string;
  sets: Set[];
  name?: string;
}

export interface Workout {
  id: string;
  userId: string;
  date: string;
  duration: number;
  notes: string;
  exercises: WorkoutExercise[];
}

export interface TemplateExercise {
  exerciseId: string;
  sets: number;
  reps: number;
  restTime: number;
}

export interface WorkoutTemplate {
  id: string;
  userId?: string;
  name: string;
  exercises: TemplateExercise[];
}
