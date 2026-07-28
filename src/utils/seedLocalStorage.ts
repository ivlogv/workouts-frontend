import seedData from '../../mock-api/db.json';
import { saveLocalWorkout, saveLocalTemplate } from '@/services/localStorageService';

export function seedLocalStorageIfEmpty(): void {
  if (!localStorage.getItem('workouts')) {
    const workouts = (seedData as any).workouts;
    if (Array.isArray(workouts)) {
      workouts.forEach((workout: any) => {
        saveLocalWorkout(workout);
      });
    }
  }

  if (!localStorage.getItem('templates')) {
    const templates = (seedData as any).templates;
    if (Array.isArray(templates)) {
      templates.forEach((template: any) => {
        saveLocalTemplate(template);
      });
    }
  }
}
