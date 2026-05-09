import { Pressable, StyleSheet, Text } from 'react-native';

type Props = {
  seconds: number;
  onStart: () => void;
};

export function RestButton({ seconds, onStart }: Props) {
  return (
    <Pressable style={styles.button} onPress={onStart}>
      <Text style={styles.text}>
        Start przerwy ({seconds}s)
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#2ecc71',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  text: {
    color: 'white',
    fontWeight: '600',
  },
});