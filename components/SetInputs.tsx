import { StyleSheet, TextInput, View } from 'react-native';

type Props = {
  sets: (string | number)[];
  savedSets?: string[];
  onChange: (index: number, value: string) => void;
};

export function SetInputs({ sets, savedSets, onChange }: Props) {
  return (
    <View style={styles.container}>
      {sets.map((rep, i) => (
        <TextInput
          key={i}
          placeholder={`${i + 1}`}
          placeholderTextColor="#888"
          style={styles.input}
          keyboardType="numeric"
          value={savedSets?.[i] ?? rep?.toString() ?? ''}
          onChangeText={(value) => onChange(i, value)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 6,
  },
  input: {
    width: 40,
    backgroundColor: '#2a2a2a',
    color: 'white',
    padding: 8,
    borderRadius: 6,
    textAlign: 'center',
  },
});