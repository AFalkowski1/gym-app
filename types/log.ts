export type ExerciseLog = {
  weight: string;
  sets: string[];
  completedSets?: boolean[];
};

export type WorkoutLog = {
  [exerciseName: string]: ExerciseLog;
};