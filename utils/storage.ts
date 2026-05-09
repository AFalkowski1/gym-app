import AsyncStorage from '@react-native-async-storage/async-storage';

import { WorkoutLog } from '../types/workout';

export const saveWorkout = async (
  key: string,
  data: WorkoutLog
): Promise<void> => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error('❌ Save workout error:', error);
  }
};

export const getWorkout = async (
  key: string
): Promise<WorkoutLog | null> => {
  try {
    const data = await AsyncStorage.getItem(key);

    if (!data) {
      return null;
    }

    return JSON.parse(data);
  } catch (error) {
    console.error('❌ Get workout error:', error);
    return null;
  }
};