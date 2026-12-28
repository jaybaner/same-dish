import { Pressable, StyleSheet, Text } from 'react-native';
import { C, F } from './theme';

export function Button({ label, onPress, kind = 'main', disabled }: { label: string; onPress: () => void; kind?: 'main' | 'quiet'; disabled?: boolean }) {
  return (
    <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button"
      style={({ pressed }) => [s.button, kind === 'main' ? s.main : s.quiet, (pressed || disabled) && { opacity: 0.7 }]}>
      <Text style={[s.text, { color: kind === 'main' ? '#fff' : C.ink }]}>{label}</Text>
    </Pressable>
  );
}
const s = StyleSheet.create({
  button: { minHeight: 54, borderRadius: 27, flexGrow: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 10, paddingHorizontal: 18 },
  main: { backgroundColor: C.ink },
  quiet: { backgroundColor: C.wash },
  text: { fontFamily: F.bold, fontSize: 17, textAlign: 'center' },
});
