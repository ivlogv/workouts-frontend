import type { Workout, WorkoutTemplate } from './workout';

export { Workout, WorkoutTemplate };

export interface ApiError {
  message: string;
  status: number;
}

export interface WorkoutListResponse {
  workouts: Workout[];
  total: number;
}

export interface WorkoutResponse {
  workout: Workout;
}

export interface TemplateListResponse {
  templates: WorkoutTemplate[];
}

export interface TemplateResponse {
  template: WorkoutTemplate;
}

export interface CreateWorkoutRequest {
  userId?: string;
  date: string;
  duration: number;
  notes: string;
  exercises: Array<{
    exerciseId: string;
    sets: Array<{
      reps: number;
      weight: number;
      duration?: number;
      restTime: number;
    }>;
  }>;
}

export interface UpdateWorkoutRequest extends Partial<CreateWorkoutRequest> {}

export interface CreateTemplateRequest {
  name: string;
  exercises: Array<{
    exerciseId: string;
    sets: number;
    reps: number;
    restTime: number;
  }>;
}

export interface UpdateTemplateRequest extends Partial<CreateTemplateRequest> {}
