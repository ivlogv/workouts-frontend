import api from './api';
import type { Workout, CreateWorkoutRequest, UpdateWorkoutRequest } from '@/types/api';

export async function getWorkouts(): Promise<Workout[]> {
  const response = await api.get<{ workouts: Workout[] }>('/workouts');
  return response.data.workouts;
}

export async function getWorkout(id: string): Promise<Workout> {
  const response = await api.get<{ workout: Workout }>(`/workouts/${id}`);
  return response.data.workout;
}

export async function createWorkout(data: CreateWorkoutRequest): Promise<Workout> {
  const payload = {
    ...data,
    id: crypto.randomUUID(),
  };
  const response = await api.post<{ workout: Workout }>('/workouts', payload);
  return response.data.workout;
}

export async function updateWorkout(id: string, data: UpdateWorkoutRequest): Promise<Workout> {
  const response = await api.put<{ workout: Workout }>(`/workouts/${id}`, data);
  return response.data.workout;
}

export async function deleteWorkout(id: string): Promise<void> {
  await api.delete(`/workouts/${id}`);
}
