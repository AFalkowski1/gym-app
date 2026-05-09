import { useEffect, useRef, useState } from 'react';
import { WorkoutLog } from '../types/workout';
import { getWorkout, saveWorkout } from '../utils/storage';

export function useWorkout(storageKey: string) {
  const [log, setLog] = useState<WorkoutLog>({});
  const [timeLeft, setTimeLeft] = useState(0);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // 📥 LOAD Z PAMIĘCI
  useEffect(() => {
    const load = async () => {
      const saved = await getWorkout(storageKey);
      if (saved) setLog(saved);
    };

    load();
  }, [storageKey]);

  // 💾 AUTO SAVE (DEBOUNCE)
  useEffect(() => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = setTimeout(() => {
      saveWorkout(storageKey, log);
    }, 600);

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [log, storageKey]);

  // 💾 manual save
  const save = async () => {
    await saveWorkout(storageKey, log);
  };

  // 🧹 reset
  const reset = () => {
    setLog({});
  };

  // ⏱ rest timer
  const startRest = (seconds: number) => {
    setTimeLeft(seconds);

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (intervalRef.current) clearInterval(intervalRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // 🧠 update exercise (SAFE)
  const updateExercise = (
    name: string,
    updater: (current: any) => any
  ) => {
    setLog((prev) => {
      const current = prev[name] ?? {};
      const updated = structuredClone
        ? structuredClone(current)
        : JSON.parse(JSON.stringify(current));

      return {
        ...prev,
        [name]: updater(updated),
      };
    });
  };

  return {
    log,
    timeLeft,
    save,
    reset,
    startRest,
    updateExercise,
  };
}