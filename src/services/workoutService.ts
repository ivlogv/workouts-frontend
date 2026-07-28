import api from './api';
import {
  getLocalWorkouts,
  getLocalWorkout,
  saveLocalWorkout,
  updateLocalWorkout,
  deleteLocalWorkout,
} from './localStorageService';
import { getCurrentUser } from './userService';
import type { Workout, CreateWorkoutRequest, UpdateWorkoutRequest } from '@/types/api';

export async function getWorkouts(): Promise<Workout[]> {
  try {
    const response = await api.get<{ workouts: Workout[] }>('/workouts');
    return response.data.workouts;
  } catch {
    return getLocalWorkouts();
  }
}

export async function getWorkout(id: string): Promise<Workout> {
  try {
    const response = await api.get<{ workout: Workout }>(`/workouts/${id}`);
    return response.data.workout;
  } catch {
    const workout = getLocalWorkout(id);
    if (!workout) {
      throw new Error('Workout not found');
    }
    return workout;
  }
}

export async function createWorkout(data: CreateWorkoutRequest): Promise<Workout> {
  const user = getCurrentUser();
  const payload: Workout = {
    ...data,
    id: crypto.randomUUID(),
    userId: user?.telegramId || 'local-user',
  };
  try {
    const response = await api.post<{ workout: Workout }>('/workouts', payload);
    return response.data.workout;
  } catch {
    saveLocalWorkout(payload);
    return payload;
  }
}

export async function updateWorkout(id: string, data: UpdateWorkoutRequest): Promise<Workout> {
  try {
    const response = await api.put<{ workout: Workout }>(`/workouts/${id}`, data);
    return response.data.workout;
  } catch {
    return updateLocalWorkout(id, data);
  }
}

export async function deleteWorkout(id: string): Promise<void> {
  try {
    await api.delete(`/workouts/${id}`);
  } catch {
    deleteLocalWorkout(id);
  }
}
