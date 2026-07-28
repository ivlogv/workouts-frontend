export function getStartOfWeek(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(d.setDate(diff));
}

export function isThisWeek(iso: string): boolean {
  const workoutDate = new Date(iso);
  const start = getStartOfWeek(new Date());
  const end = new Date(start);
  end.setDate(end.getDate() + 7);
  return workoutDate >= start && workoutDate < end;
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} мин`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h} ч ${m} мин` : `${h} ч`;
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  const now = new Date();
  const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' };
  if (date.getFullYear() !== now.getFullYear()) {
    options.year = 'numeric';
  }
  return date.toLocaleDateString('ru-RU', options);
}

export function getTotalDuration(workouts: { date: string; duration: number }[]): number {
  return workouts.reduce((sum, w) => sum + w.duration, 0);
}

export function getTotalVolume(workouts: { exercises: { sets: { weight: number; reps: number }[] }[] }[]): number {
  return workouts.reduce((sum, w) => {
    const workoutVolume = w.exercises.reduce((exSum, ex) => {
      return exSum + ex.sets.reduce((setSum, set) => setSum + set.weight * set.reps, 0);
    }, 0);
    return sum + workoutVolume;
  }, 0);
}

export function getWorkoutsByWeek(
  workouts: { date: string }[],
  weeksCount = 4,
): Array<{ week: string; count: number; volume: number; duration: number }> {
  const result: Array<{ week: string; count: number; volume: number; duration: number }> = [];
  const now = new Date();

  for (let i = weeksCount - 1; i >= 0; i--) {
    const weekEnd = new Date(now);
    weekEnd.setDate(weekEnd.getDate() - i * 7);
    const weekStart = new Date(weekEnd);
    weekStart.setDate(weekStart.getDate() - 6);

    const weekWorkouts = workouts.filter((w) => {
      const d = new Date(w.date);
      return d >= weekStart && d <= weekEnd;
    });

    result.push({
      week: `${weekStart.getDate()}.${weekStart.getMonth() + 1}`,
      count: weekWorkouts.length,
      volume: getTotalVolume(weekWorkouts as any),
      duration: getTotalDuration(weekWorkouts as any),
    });
  }

  return result;
}

export function getMuscleGroupStats(
  workouts: { exercises: { exerciseId: string; sets: { weight: number; reps: number }[] }[] }[],
  exercises: { id: string; muscleGroup: string }[],
): Array<{ muscleGroup: string; volume: number; count: number }> {
  const map = new Map<string, { volume: number; count: number }>();

  workouts.forEach((w) => {
    w.exercises.forEach((ex) => {
      const exercise = exercises.find((e) => e.id === ex.exerciseId);
      const group = exercise?.muscleGroup || 'other';
      const current = map.get(group) || { volume: 0, count: 0 };
      const setVolume = ex.sets.reduce((sum, s) => sum + s.weight * s.reps, 0);
      map.set(group, {
        volume: current.volume + setVolume,
        count: current.count + ex.sets.length,
      });
    });
  });

  return Array.from(map.entries()).map(([muscleGroup, data]) => ({
    muscleGroup,
    ...data,
  }));
}

export function getPersonalRecords(
  workouts: { exercises: { exerciseId: string; sets: { weight: number; reps: number }[] }[] }[],
  exercises: { id: string; name: string }[],
): Array<{ exerciseName: string; maxWeight: number; maxReps: number }> {
  const map = new Map<string, { maxWeight: number; maxReps: number }>();

  workouts.forEach((w) => {
    w.exercises.forEach((ex) => {
      const exercise = exercises.find((e) => e.id === ex.exerciseId);
      const name = exercise?.name || ex.exerciseId;
      const current = map.get(name) || { maxWeight: 0, maxReps: 0 };
      ex.sets.forEach((set) => {
        if (set.weight > current.maxWeight) current.maxWeight = set.weight;
        if (set.reps > current.maxReps) current.maxReps = set.reps;
      });
      map.set(name, current);
    });
  });

  return Array.from(map.entries())
    .map(([exerciseName, data]) => ({
      exerciseName,
      ...data,
    }))
    .sort((a, b) => b.maxWeight - a.maxWeight);
}

