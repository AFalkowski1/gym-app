import { useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { RestButton } from '../../components/RestButton';
import { workouts } from '../../data/workouts';
import { useWorkout } from '../../hooks/useWorkout';

export default function WorkoutScreen() {
    const { name } = useLocalSearchParams();
    const safeName = Array.isArray(name) ? name[0] : name;

    if (!safeName) {
        return (
            <ScrollView contentContainerStyle={styles.container}>
                <Text style={styles.title}>Brak treningu</Text>
            </ScrollView>
        );
    }

    const today = new Date().toISOString().split('T')[0];
    const storageKey = `workout-${safeName}-${today}`;

    const workout = workouts[safeName];

    const {
        log,
        timeLeft,
        reset,
        startRest,
        updateExercise,
    } = useWorkout(storageKey);

    if (!workout) {
        return (
            <ScrollView contentContainerStyle={styles.container}>
                <Text style={styles.title}>Nie znaleziono treningu</Text>
            </ScrollView>
        );
    }

    return (
        <ScrollView
            contentContainerStyle={styles.container}
            keyboardShouldPersistTaps="handled"
        >
            <Text style={styles.title}>{safeName}</Text>

            {timeLeft > 0 && (
                <Text style={styles.timer}>
                    🔥 Przerwa: {timeLeft}s
                </Text>
            )}

            {/* RESET */}
            <Pressable
                style={[styles.button, { backgroundColor: '#e74c3c', marginBottom: 10 }]}
                onPress={reset}
            >
                <Text style={styles.buttonText}>Przywróć domyślny</Text>
            </Pressable>

            {/* EXERCISES */}
            {workout.exercises.map((ex) => {
                const saved = log?.[ex.name] || {};

                return (
                    <View key={ex.name} style={styles.card}>
                        <Text style={styles.exercise}>{ex.name}</Text>

                        {/* WEIGHT */}
                        <View style={styles.weightRow}>
                            <Pressable
                                style={styles.arrowButton}
                                onPress={() =>
                                    updateExercise(ex.name, (current) => {
                                        const w = Number(current.weight ?? ex.weight ?? 0);
                                        return {
                                            ...current,
                                            weight: Math.max(0, w - 0.25).toString(),
                                        };
                                    })
                                }
                            >
                                <Text style={styles.arrowText}>-</Text>
                            </Pressable>

                            <View style={styles.weightBox}>
                                <Text style={styles.weightInput}>
                                    {saved.weight ?? ex.weight ?? '0'}
                                </Text>
                                <Text style={styles.unit}>kg</Text>
                            </View>

                            <Pressable
                                style={styles.arrowButton}
                                onPress={() =>
                                    updateExercise(ex.name, (current) => {
                                        const w = Number(current.weight ?? ex.weight ?? 0);
                                        return {
                                            ...current,
                                            weight: (w + 0.25).toString(),
                                        };
                                    })
                                }
                            >
                                <Text style={styles.arrowText}>+</Text>
                            </Pressable>
                        </View>

                        {/* SETS */}
                        <Text style={styles.label}>Serie</Text>

                        <View style={styles.setsBox}>
                            {(ex.sets || []).map((rep, i) => (
                                <Text key={i} style={styles.setInput}>
                                    {saved.sets?.[i] ?? rep}
                                </Text>
                            ))}
                        </View>

                        {/* REST */}
                        <RestButton
                            seconds={ex.rest}
                            onStart={() => startRest(ex.rest)}
                        />
                    </View>
                );
            })}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#111',
        padding: 20,
        paddingBottom: 100,
    },
    title: {
        color: 'white',
        fontSize: 28,
        marginBottom: 10,
        fontWeight: 'bold',
    },
    timer: {
        color: '#2ecc71',
        fontSize: 24,
        marginBottom: 15,
        fontWeight: 'bold',
    },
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
    button: {
        backgroundColor: '#2ecc71',
        padding: 10,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontWeight: '600',
    },
    weightRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    arrowButton: {
        backgroundColor: '#2a2a2a',
        width: 35,
        height: 35,
        borderRadius: 6,
        justifyContent: 'center',
        alignItems: 'center',
    },
    arrowText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    weightBox: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
    },
    weightInput: {
        color: 'white',
        fontSize: 16,
    },
    unit: {
        color: 'white',
        marginLeft: 6,
        fontWeight: '600',
    },
    label: {
        color: '#888',
        marginTop: 10,
        marginBottom: 5,
        fontSize: 12,
    },
    setsBox: {
        flexDirection: 'row',
        gap: 6,
    },
    setInput: {
        width: 40,
        backgroundColor: '#2a2a2a',
        color: 'white',
        padding: 8,
        borderRadius: 6,
        textAlign: 'center',
    },
});