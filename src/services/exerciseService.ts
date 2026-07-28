import exercisesData from '@/data/exercises.json';
import type { Exercise } from '@/types/workout';

export function getExercises(): Exercise[] {
  return exercisesData as Exercise[];
}

export function getExerciseById(id: string): Exercise | undefined {
  return exercisesData.find((ex) => ex.id === id);
}

export function getExercisesByMuscleGroup(muscleGroup: string): Exercise[] {
  return exercisesData.filter((ex) => ex.muscleGroup === muscleGroup);
}

export function getExercisesByEquipment(equipment: string): Exercise[] {
  return exercisesData.filter((ex) => ex.equipment === equipment);
}

export function searchExercises(query: string): Exercise[] {
  const lower = query.toLowerCase();
  return exercisesData.filter(
    (ex) =>
      ex.name.toLowerCase().includes(lower) ||
      ex.muscleGroup.toLowerCase().includes(lower) ||
      ex.equipment.toLowerCase().includes(lower),
  );
}
