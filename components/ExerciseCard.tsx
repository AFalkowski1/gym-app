import { StyleSheet, Text, View } from 'react-native';

import { Exercise } from '../types/workout';

import { RestButton } from './RestButton';
import { SetInputs } from './SetInputs';
import { WeightControls } from './WeightControls';

type Props = {
  exercise: Exercise;
  saved: {
    weight?: string;
    sets?: string[];
  };

  onWeightChange: (value: string) => void;
  onIncrease: () => void;
  onDecrease: () => void;

  onSetChange: (index: number, value: string) => void;

  onStartRest: () => void;
};

export function ExerciseCard({
  exercise,
  saved,

  onWeightChange,
  onIncrease,
  onDecrease,

  onSetChange,

  onStartRest,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.exercise}>
        {exercise.name}
      </Text>

      <WeightControls
        value={saved.weight ?? ''}
        placeholder={String(exercise.weight ?? '0')}
        onDecrease={onDecrease}
        onIncrease={onIncrease}
        onChangeText={onWeightChange}
      />

      <SetInputs
        sets={exercise.sets}
        savedSets={saved.sets}
        onChange={onSetChange}
      />

      <RestButton
        seconds={exercise.rest}
        onStart={onStartRest}
      />

      <View style={styles.separator} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1c1c1c',
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
  },

  exercise: {
    color: 'white',
    fontSize: 16,
    marginBottom: 10,
  },

  separator: {
    height: 1,
    backgroundColor: '#333',
    marginTop: 15,
  },
});