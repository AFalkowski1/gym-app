export type Exercise = {
  name: string;
  rest: number;
  weight: string;
  sets: number[];
};

export type Workout = {
  exercises: Exercise[];
};

export type ExerciseLog = {
  weight: string;
  sets: string[];
  completedSets?: boolean[];
};

export type WorkoutLog = {
  [exerciseName: string]: ExerciseLog;
};