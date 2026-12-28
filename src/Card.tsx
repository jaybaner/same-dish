import { StyleSheet, Text, View } from 'react-native';
import { type Dish, type Result, inWords } from './dishes';
import { Ring } from './Ring';
import { C, F, TINT } from './theme';

/** The picture people share. */
export function Card({ dish, result, numbers }: { dish: Dish; result: Result; numbers: boolean }) {
  return (
    <View style={[s.card, { backgroundColor: TINT[dish.group] }]}>
      <Text style={s.kicker}>Same dish. One change.</Text>
      <View style={s.plate}>
        <Ring share={result.saved / result.before} size={230} back={TINT[dish.group]} />
        <Text style={s.emoji}>{dish.emoji}</Text>
      </View>
      <Text style={s.name}>{dish.name}</Text>
      <Text style={s.change}>{result.change.title}</Text>
      <Text style={s.amount}>{numbers ? `about ${result.saved} fewer calories` : inWords(result)}</Text>
      <Text style={s.site}>jaybaner.github.io/same-dish</Text>
    </View>
  );
}
const s = StyleSheet.create({
  card: { width: 340, backgroundColor: C.saffron, padding: 26, alignItems: 'flex-start' },
  kicker: { fontFamily: F.bold, fontSize: 15, color: C.ink },
  plate: { alignSelf: 'center', marginVertical: 12, alignItems: 'center', justifyContent: 'center' },
  emoji: { position: 'absolute', fontSize: 84 },
  name: { fontFamily: F.bold, fontSize: 17, color: C.ink },
  change: { fontFamily: F.black, fontSize: 29, lineHeight: 32, color: C.ink, marginTop: 2, letterSpacing: -0.6 },
  amount: { fontFamily: F.bold, fontSize: 16, color: C.ink, marginTop: 8 },
  site: { fontFamily: F.body, fontSize: 13, color: C.ink, marginTop: 18 },
});
