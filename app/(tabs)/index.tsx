import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type WorkoutItem = {
  id: string;
  label: string;
  type: 'push' | 'pull' | 'legs';
};

const workoutList: WorkoutItem[] = [
  { id: 'push-a', label: 'Push A', type: 'push' },
  { id: 'push-b', label: 'Push B', type: 'push' },

  { id: 'pull-a', label: 'Pull A', type: 'pull' },
  { id: 'pull-b', label: 'Pull B', type: 'pull' },

  { id: 'legs-a', label: 'Legs A', type: 'legs' },
  { id: 'legs-b', label: 'Legs B', type: 'legs' },
];

const typeColors: Record<WorkoutItem['type'], string> = {
  push: '#e74c3c',
  pull: '#3498db',
  legs: '#2ecc71',
};

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Wybierz trening 💪</Text>

      <View style={styles.list}>
        {workoutList.map((item) => (
          <Pressable
            key={item.id}
            style={[
              styles.button,
              { backgroundColor: typeColors[item.type] },
            ]}
            onPress={() => router.push(`/workout/${item.id}`)}
          >
            <Text style={styles.buttonText}>{item.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  title: {
    color: 'white',
    fontSize: 34,
    marginBottom: 25,
    fontWeight: '700',
    textAlign: 'center',
  },

  list: {
    width: '100%',
    alignItems: 'center',
    gap: 12,
  },

  button: {
    width: '75%',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});