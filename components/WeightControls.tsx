import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

type Props = {
  value: string;
  placeholder?: string;
  onDecrease: () => void;
  onIncrease: () => void;
  onChangeText: (text: string) => void;
};

export function WeightControls({
  value,
  placeholder,
  onDecrease,
  onIncrease,
  onChangeText,
}: Props) {
  return (
    <View style={styles.row}>
      <Pressable style={styles.button} onPress={onDecrease}>
        <Text style={styles.text}>-</Text>
      </Pressable>

      <View style={styles.inputBox}>
        <TextInput
          placeholder={placeholder}
          placeholderTextColor="#888"
          style={styles.input}
          keyboardType="numeric"
          value={value}
          onChangeText={onChangeText}
        />
        <Text style={styles.unit}>kg</Text>
      </View>

      <Pressable style={styles.button} onPress={onIncrease}>
        <Text style={styles.text}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    justifyContent: 'space-between',
  },
  button: {
    backgroundColor: '#2a2a2a',
    width: 35,
    height: 35,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  input: {
    backgroundColor: '#2a2a2a',
    color: 'white',
    padding: 8,
    borderRadius: 6,
    width: 70,
    textAlign: 'center',
  },
  unit: {
    color: 'white',
    marginLeft: 6,
    fontWeight: '600',
  },
});