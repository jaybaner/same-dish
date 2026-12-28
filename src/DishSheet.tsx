import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { Modal, Platform, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';
import { type Dish, inWords, results } from './dishes';
import { FOODS } from './foods';
import { Card } from './Card';
import { Ring } from './Ring';
import { Button } from './ui';
import { useSlide } from './useSlide';
import { C, F, SITE, TINT } from './theme';

type Props = { dish: Dish; first?: number; usual?: number; numbers: boolean; onUsual: (i: number | null) => void; onClose: () => void };

export function DishSheet({ dish, first, usual, numbers, onUsual, onClose }: Props) {
  const list = results(dish);
  const [index, setIndex] = useState(usual ?? first ?? list[0].index);
  const [note, setNote] = useState('');
  const [working, setWorking] = useState(false);
  const card = useRef<React.ComponentRef<typeof View>>(null);
  const now = list.find((r) => r.index === index) ?? list[0];
  const isUsual = usual === now.index;
  const tint = TINT[dish.group];
  const p = useSlide(`${dish.id}-${now.index}`);
  const shown = Math.round(now.before - now.saved * p);

  useEffect(() => {
    if (!note) return;
    const t = setTimeout(() => setNote(''), 2600);
    return () => clearTimeout(t);
  }, [note]);

  const link = `${SITE}app/?dish=${dish.id}&change=${now.index}`;
  const words = `${dish.name}: ${now.change.title.toLowerCase()}. ${numbers ? `About ${now.saved} fewer calories.` : `${inWords(now)}.`}`;

  const copy = async () => {
    try { await Clipboard.setStringAsync(now.change.say); setNote('Copied'); } catch { setNote('Could not copy. Press and hold the words instead.'); }
  };
  const share = async () => {
    setWorking(true);
    try {
      if (Platform.OS !== 'web' && (await Sharing.isAvailableAsync())) {
        const uri = await captureRef(card, { format: 'png', quality: 1, useRenderInContext: true });
        await Sharing.shareAsync(uri, { mimeType: 'image/png', dialogTitle: words });
      } else if (Platform.OS === 'web' && !(navigator as any).share) {
        await Clipboard.setStringAsync(`${words} ${link}`);
        setNote('Link copied');
      } else {
        await Share.share({ message: Platform.OS === 'web' ? words : `${words} ${link}`, url: link });
      }
    } catch { /* closing the share sheet lands here too */ } finally { setWorking(false); }
  };

  return (
    <Modal visible animationType="slide" presentationStyle="pageSheet" onRequestClose={onClose}>
      <View style={s.page}>
        <ScrollView contentContainerStyle={s.scroll}>
          <View style={[s.hero, { backgroundColor: tint }]}>
            <View style={s.top}>
              <Text style={s.serving}>{dish.serving}</Text>
              <Pressable onPress={onClose} accessibilityRole="button" accessibilityLabel="Close" style={s.close} hitSlop={8}>
                <Text style={s.closeText}>Close</Text>
              </Pressable>
            </View>
            <Text style={s.name} accessibilityRole="header">{dish.name}</Text>
            <View style={s.plate}>
              <Ring share={(now.saved / now.before) * p} size={270} back={tint} pop={p} />
              <Text style={s.emoji}>{dish.emoji}</Text>
            </View>
            <View style={s.figures} accessible accessibilityLabel={numbers ? `About ${now.before} calories as usual. About ${now.after} with this change.` : inWords(now)}>
              {numbers ? (
                <>
                  <Text style={s.after}>{shown}</Text>
                  <View><Text style={s.unit}>calories, about</Text><Text style={s.before}>{now.before} as usual</Text></View>
                </>
              ) : <Text style={s.after2}>{inWords(now)}</Text>}
            </View>
          </View>

          <View style={s.body}>
            <View style={s.picks} accessibilityRole="radiogroup">
              {list.map((r) => {
                const on = r.index === now.index;
                return (
                  <Pressable key={r.index} onPress={() => setIndex(r.index)} accessibilityRole="radio" accessibilityState={{ checked: on }}
                    accessibilityLabel={`${r.change.title}. ${numbers ? `About ${r.saved} fewer calories` : inWords(r)}`}
                    style={[s.pick, on && s.pickOn]}>
                    <Text style={[s.pickTitle, on && { color: '#fff' }]}>{r.change.title}</Text>
                    <Text style={[s.pickAmount, on && { color: '#fff' }]}>{numbers ? `−${r.saved}` : ''}</Text>
                  </Pressable>
                );
              })}
            </View>
            <Text style={s.why}>{now.change.why}</Text>
            <View style={s.say}>
              <Text style={s.sayLabel}>Say this</Text>
              <Text style={s.sayText} selectable>{now.change.say}</Text>
              <Pressable onPress={copy} accessibilityRole="button" style={s.copy} hitSlop={6}><Text style={s.copyText}>Copy the words</Text></Pressable>
            </View>
            <View style={s.actions}>
            <Button label={isUsual ? 'Remove usual' : 'Make it my usual'} kind={isUsual ? 'quiet' : 'main'} onPress={() => { onUsual(isUsual ? null : now.index); setNote(isUsual ? 'Removed' : 'Saved to My usuals'); }} />
            <Button label={working ? 'Preparing…' : 'Share it'} kind="quiet" onPress={share} disabled={working} />
            </View>
            <Text style={s.note} accessibilityLiveRegion="polite">{note}</Text>

            <Text style={s.h2}>What we counted</Text>
            {Object.entries(dish.parts).map(([food, grams]) => {
              const next = now.change.set[food];
              return (
                <View key={food} style={s.part}>
                  <Text style={s.partName}>{label(food)}</Text>
                  <Text style={s.partAmount}>{next !== undefined && next !== grams ? `${grams} g → ${next} g` : `${grams} g`}</Text>
                </View>
              );
            })}
            {Object.entries(now.change.set).filter(([f, g]) => dish.parts[f] === undefined && g > 0).map(([food, grams]) => (
              <View key={food} style={s.part}><Text style={s.partName}>{label(food)}</Text><Text style={s.partAmount}>add {grams} g</Text></View>
            ))}
            <Text style={s.foot}>A typical serving. Yours may be bigger, smaller or oilier, so treat the numbers as a guide. If you have an allergy, check any change with whoever is cooking.</Text>
          </View>
        </ScrollView>
        {Platform.OS !== 'web' && (
          <View style={s.offscreen} pointerEvents="none" accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            <View ref={card} collapsable={false}><Card dish={dish} result={now} numbers={numbers} /></View>
          </View>
        )}
      </View>
    </Modal>
  );
}

const NAMES: Record<string, string> = {
  eggFried: 'Fried egg', eggPoached: 'Poached egg', beefPatty: 'Beef, cooked', chickenThigh: 'Chicken thigh', chickenBreast: 'Chicken breast',
  freshCheese: 'Paneer', porkRoast: 'Pork, roasted', lambMince: 'Lamb mince', evapMilk: 'Evaporated milk', dietCola: 'Zero cola', pizzaCheese: 'Cheese pizza', pizzaPepperoni: 'Pepperoni pizza',
  wholeBread: 'Wholemeal bread', milk: 'Whole milk', cabbage: 'Cabbage, slaw or sprouts', tapioca: 'Tapioca pearls, dry', turkey: 'Sliced turkey', caesar: 'Caesar dressing', oil: 'Cooking oil', mayo: 'Mayo or creamy sauce', whip: 'Whipped cream', pita: 'Flatbread',
};
function label(food: string) {
  if (NAMES[food]) return NAMES[food];
  if (!FOODS[food]) return food;
  const t = food.replace(/([A-Z])/g, ' $1').toLowerCase();
  return t[0].toUpperCase() + t.slice(1);
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: C.sheet },
  scroll: { paddingBottom: 56 },
  hero: { paddingHorizontal: 22, paddingTop: 14, paddingBottom: 24, borderBottomLeftRadius: 36, borderBottomRightRadius: 36 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  serving: { fontFamily: F.bold, fontSize: 15, color: C.ink },
  close: { minHeight: 44, justifyContent: 'center' },
  closeText: { fontFamily: F.bold, fontSize: 16, color: C.ink },
  name: { fontFamily: F.black, fontSize: 36, lineHeight: 38, letterSpacing: -1.1, color: C.ink },
  plate: { alignItems: 'center', justifyContent: 'center', marginTop: 4 },
  emoji: { position: 'absolute', fontSize: 104 },
  figures: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12, minHeight: 70 },
  after: { fontFamily: F.black, fontSize: 70, lineHeight: 74, letterSpacing: -3, color: C.ink, fontVariant: ['tabular-nums'] },
  unit: { fontFamily: F.bold, fontSize: 16, color: C.ink },
  before: { fontFamily: F.body, fontSize: 16, color: C.ink },
  after2: { fontFamily: F.black, fontSize: 30, color: C.ink },
  body: { paddingHorizontal: 20, paddingTop: 20, maxWidth: 640, width: '100%', alignSelf: 'center' },
  picks: { gap: 8 },
  pick: { minHeight: 58, borderRadius: 18, backgroundColor: C.wash, paddingHorizontal: 18, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 12 },
  pickOn: { backgroundColor: C.chili },
  pickTitle: { flex: 1, fontFamily: F.black, fontSize: 18, lineHeight: 22, color: C.ink },
  pickAmount: { fontFamily: F.black, fontSize: 18, color: C.ink, fontVariant: ['tabular-nums'] },
  why: { fontFamily: F.body, fontSize: 17, lineHeight: 25, color: C.ink, marginTop: 14 },
  actions: { flexDirection: 'row', gap: 10 },
  say: { backgroundColor: C.wash, borderRadius: 18, padding: 18, marginTop: 18, marginBottom: 16 },
  sayLabel: { fontFamily: F.bold, fontSize: 14, color: C.inkSoft },
  sayText: { fontFamily: F.bold, fontSize: 20, lineHeight: 27, color: C.ink, marginTop: 4 },
  copy: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start', marginTop: 4, marginBottom: -10 },
  copyText: { fontFamily: F.bold, fontSize: 16, color: C.ink, textDecorationLine: 'underline' },
  note: { fontFamily: F.bold, fontSize: 15, color: C.ink, minHeight: 22, textAlign: 'center' },
  h2: { fontFamily: F.black, fontSize: 19, color: C.ink, marginTop: 18, marginBottom: 6 },
  part: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 6 },
  partName: { fontFamily: F.body, fontSize: 16, color: C.ink, flexShrink: 1 },
  partAmount: { fontFamily: F.body, fontSize: 16, color: C.inkSoft, fontVariant: ['tabular-nums'] },
  foot: { fontFamily: F.body, fontSize: 14, lineHeight: 20, color: C.inkSoft, marginTop: 14 },
  offscreen: { position: 'absolute', left: -2000, top: 0 },
});
