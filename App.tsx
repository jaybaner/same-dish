import { useCallback, useEffect, useMemo, useState } from 'react';
import { FlatList, Linking, Platform, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View, useWindowDimensions } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from 'expo-splash-screen';
import * as StoreReview from 'expo-store-review';
import { useFonts } from 'expo-font';
import { BricolageGrotesque_500Medium } from '@expo-google-fonts/bricolage-grotesque/500Medium';
import { BricolageGrotesque_700Bold } from '@expo-google-fonts/bricolage-grotesque/700Bold';
import { BricolageGrotesque_800ExtraBold } from '@expo-google-fonts/bricolage-grotesque/800ExtraBold';
import { DISHES, type Dish, inWords, results, search } from './src/dishes';
import { DishSheet } from './src/DishSheet';
import { EMPTY, type Saved, load, save, wipe } from './src/store';
import { Button } from './src/ui';
import { C, F, SITE, TINT } from './src/theme';

SplashScreen.preventAutoHideAsync().catch(() => {});
type Tab = 'dishes' | 'usuals' | 'about';
const GROUPS = ['All', ...new Set(DISHES.map((d) => d.group))];
/** One from each kind of food in turn, so the first screen has something for everyone. */
const MIXED = (() => {
  const piles = GROUPS.slice(1).map((g) => DISHES.filter((d) => d.group === g));
  return piles[0].concat(...piles.slice(1)).map((_, i) => piles.map((p) => p[i])).flat().filter(Boolean);
})();

/** A shared link opens straight on its dish. */
function fromUrl(url: string | null | undefined): { id: string; change?: number } | null {
  const id = url?.match(/[?&]dish=([a-z-]+)/)?.[1];
  const dish = DISHES.find((d) => d.id === id);
  if (!dish) return null;
  const n = Number(url?.match(/[?&]change=(\d+)/)?.[1]);
  return { id: dish.id, change: dish.changes[n] ? n : undefined };
}

const toUsuals = (url: string | null | undefined) => /[?&]tab=usuals\b/.test(url ?? '');

export default function App() {
  const [ready, error] = useFonts({ Bricolage_500: BricolageGrotesque_500Medium, Bricolage_700: BricolageGrotesque_700Bold, Bricolage_800: BricolageGrotesque_800ExtraBold });
  useEffect(() => { if (ready || error) SplashScreen.hideAsync().catch(() => {}); }, [ready, error]);
  if (!ready && !error) return null;
  return <SafeAreaProvider><StatusBar style="dark" /><Main /></SafeAreaProvider>;
}

function Main() {
  const inset = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [tab, setTab] = useState<Tab>('dishes');
  const [saved, setSaved] = useState<Saved>(EMPTY);
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('All');
  const [open, setOpen] = useState<{ id: string; change?: number } | null>(null);

  useEffect(() => { load().then(setSaved); }, []);
  useEffect(() => {
    Linking.getInitialURL().then((u) => { const t = fromUrl(u); if (t) setOpen(t); if (toUsuals(u)) setTab('usuals'); }).catch(() => {});
    const sub = Linking.addEventListener('url', (e) => { const t = fromUrl(e.url); if (t) setOpen(t); if (toUsuals(e.url)) setTab('usuals'); });
    return () => sub.remove();
  }, []);

  const update = useCallback((next: Saved) => { setSaved(next); save(next); }, []);
  const setUsual = (id: string, i: number | null) => {
    const usuals = { ...saved.usuals };
    if (i === null) delete usuals[id]; else usuals[id] = i;
    const ask = i !== null && !saved.asked && Object.keys(usuals).length >= 3;
    update({ ...saved, usuals, asked: saved.asked || ask });
    // Apple decides whether to show this. It is asked once, after the app has been useful three times.
    if (ask && Platform.OS !== 'web') setTimeout(() => StoreReview.requestReview().catch(() => {}), 1500);
  };

  const found = useMemo(() => search(query, group === 'All' ? MIXED : DISHES.filter((d) => d.group === group)), [query, group]);
  const usuals = DISHES.filter((d) => saved.usuals[d.id] !== undefined);
  const cols = width >= 1000 ? 4 : width >= 640 ? 3 : 2;
  const dish = open && DISHES.find((d) => d.id === open.id);

  const row = (d: Dish) => {
    const all = results(d);
    const r = (tab === 'usuals' && all.find((x) => x.index === saved.usuals[d.id])) || all[0];
    return (
      <Pressable key={d.id} onPress={() => setOpen({ id: d.id })} accessibilityRole="button"
        accessibilityLabel={`${d.name}. ${r.change.title}. ${saved.numbers ? `About ${r.saved} fewer calories` : inWords(r)}`}
        style={({ pressed }) => [s.tile, { backgroundColor: TINT[d.group] }, pressed && { transform: [{ scale: 0.97 }] }]}>
        <Text style={s.tileEmoji}>{d.emoji}</Text>
        <Text style={s.tileName}>{d.name}</Text>
        <Text style={s.tileChange}>{r.change.title}</Text>
        {saved.numbers && <View style={s.badge}><Text style={s.badgeText}>−{r.saved} cal</Text></View>}
      </Pressable>
    );
  };

  return (
    <View style={[s.app, { paddingTop: inset.top }]}>
      {tab === 'dishes' && (
        <FlatList key={cols} numColumns={cols} columnWrapperStyle={s.columns} data={found} keyExtractor={(d) => d.id} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag"
          contentContainerStyle={s.fill} initialNumToRender={16}
          renderItem={({ item }) => <View style={{ width: `${100 / cols}%`, padding: 5 }}>{row(item)}</View>}
          ListHeaderComponent={
            <View>
              <View style={s.head}>
                <Text style={s.title} accessibilityRole="header">Keep the dish.{'\n'}Change one thing.</Text>
                <TextInput value={query} onChangeText={setQuery} placeholder="What are you having?" placeholderTextColor={C.inkSoft} accessibilityLabel="Search dishes"
                  autoCorrect={false} returnKeyType="search" clearButtonMode="while-editing" style={s.search} />
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips} keyboardShouldPersistTaps="handled">
                {GROUPS.map((g) => (
                  <Pressable key={g} onPress={() => setGroup(g)} accessibilityRole="button" accessibilityState={{ selected: g === group }} style={[s.chip, g === group && s.chipOn]}>
                    <Text style={[s.chipText, g === group && { color: '#fff' }]}>{g}</Text>
                  </Pressable>
                ))}
              </ScrollView>
            </View>
          }
          ListEmptyComponent={
            <View style={s.empty}>
              <Text style={s.emptyTitle}>We do not have that dish yet</Text>
              <Text style={s.p}>Try a simpler word, like “curry” or “wrap”. You can also ask for it and we will look at adding it.</Text>
              <Button label="Ask for a dish" onPress={() => Linking.openURL('https://github.com/jaybaner/same-dish/issues/new?title=Please%20add%20a%20dish')} />
            </View>
          }
        />
      )}

      {tab === 'usuals' && (
        <ScrollView contentContainerStyle={s.fill}>
          <View style={s.head}><Text style={s.title} accessibilityRole="header">My usuals</Text></View>
          {usuals.length ? <View style={s.wrap}>{usuals.map((d) => <View key={d.id} style={{ width: `${100 / cols}%`, padding: 5 }}>{row(d)}</View>)}</View> : (
            <View style={s.empty}>
              <Text style={s.emptyTitle}>Nothing saved yet</Text>
              <Text style={s.p}>Open a dish you eat often and tap “Make it my usual”. The words to order it will be waiting here.</Text>
              <Button label="Pick a dish" onPress={() => setTab('dishes')} />
            </View>
          )}
        </ScrollView>
      )}

      {tab === 'about' && (
        <ScrollView contentContainerStyle={s.fill}>
          <View style={s.head}><Text style={s.title} accessibilityRole="header">How it works</Text></View>
          <View style={s.text}>
            <View style={s.setting}>
              <Text style={[s.h3, { flex: 1, marginTop: 0 }]}>Show calorie numbers</Text>
              <Switch value={saved.numbers} onValueChange={(v) => update({ ...saved, numbers: v })} trackColor={{ true: C.ink, false: C.line }} accessibilityLabel="Show calorie numbers" />
            </View>
            <Text style={s.p}>Turn this off and the app uses words instead.</Text>
            <Text style={s.h3}>Where the numbers come from</Text>
            <Text style={s.p}>Each dish is a list of ingredients with typical amounts. We chose the amounts. The calories for each ingredient come from the US Department of Agriculture nutrient database, Release 28. We add them up, work out what one change does, and round to the nearest 10.</Text>
            <Text style={s.p}>Kitchens differ, so your plate could easily be a few hundred calories away from ours. The size of the change is a better guide than the total. No dietitian has reviewed the dishes yet.</Text>
            <Pressable accessibilityRole="link" onPress={() => Linking.openURL(`${SITE}method.html`)} style={s.link}><Text style={s.linkText}>See the full method</Text></Pressable>
            <Text style={s.h3}>What it is not</Text>
            <Text style={s.p}>This is general information about food. It is not medical advice, and it does not know your health, your allergies or what you need. Ask a doctor or dietitian before you change how you eat for a health reason, or if you are pregnant. If food or numbers are causing you stress, please talk to one too.</Text>
            <Text style={s.h3}>Your privacy</Text>
            <Text style={s.p}>There is no account, no ads and no tracking. Your usuals stay on this device.</Text>
            <Pressable accessibilityRole="link" onPress={() => Linking.openURL(`${SITE}privacy.html`)} style={s.link}><Text style={s.linkText}>Privacy policy</Text></Pressable>
            <Pressable accessibilityRole="link" onPress={() => Linking.openURL(`${SITE}support.html`)} style={s.link}><Text style={s.linkText}>Get help or report a mistake</Text></Pressable>
            <View style={{ height: 14 }} />
            <Button label="Clear everything saved" kind="quiet" onPress={() => { wipe(); setSaved(EMPTY); }} />
          </View>
        </ScrollView>
      )}

      <View style={[s.tabs, { bottom: Math.max(inset.bottom, 14) }]} accessibilityRole="tablist">
        {([['dishes', 'Dishes'], ['usuals', usuals.length ? `Usuals (${usuals.length})` : 'Usuals'], ['about', 'About']] as [Tab, string][]).map(([t, name]) => (
          <Pressable key={t} onPress={() => setTab(t)} accessibilityRole="tab" accessibilityState={{ selected: tab === t }} style={[s.tab, tab === t && { backgroundColor: C.saffron }]}>
            <Text style={[s.tabText, tab === t && { color: C.ink }]}>{name}</Text>
          </Pressable>
        ))}
      </View>

      {dish && open && (
        <DishSheet key={dish.id} dish={dish} first={open.change} usual={saved.usuals[dish.id]} numbers={saved.numbers} onUsual={(i) => setUsual(dish.id, i)} onClose={() => setOpen(null)} />
      )}
    </View>
  );
}

const s = StyleSheet.create({
  app: { flex: 1, backgroundColor: C.sheet },
  head: { paddingHorizontal: 20, paddingTop: 20, paddingBottom: 8 },
  title: { fontFamily: F.black, fontSize: 42, lineHeight: 43, letterSpacing: -1.5, color: C.ink },
  search: { marginTop: 18, backgroundColor: C.wash, borderRadius: 28, minHeight: 56, paddingHorizontal: 22, fontFamily: F.body, fontSize: 18, color: C.ink },
  chips: { gap: 8, paddingHorizontal: 20, paddingVertical: 12 },
  chip: { minHeight: 44, borderRadius: 22, paddingHorizontal: 16, justifyContent: 'center', backgroundColor: C.wash },
  chipOn: { backgroundColor: C.ink },
  chipText: { fontFamily: F.bold, fontSize: 15, color: C.ink },
  tile: { borderRadius: 28, padding: 16, minHeight: 214, justifyContent: 'flex-end' },
  tileEmoji: { fontSize: 66, lineHeight: 80, marginBottom: 'auto' },
  tileName: { fontFamily: F.black, fontSize: 19, lineHeight: 21, letterSpacing: -0.4, color: C.ink, marginTop: 8 },
  tileChange: { fontFamily: F.body, fontSize: 15, lineHeight: 19, color: C.ink, marginTop: 4 },
  badge: { position: 'absolute', top: 14, right: 14, backgroundColor: '#fff', borderRadius: 14, paddingHorizontal: 9, paddingVertical: 5 },
  badgeText: { fontFamily: F.black, fontSize: 13, color: C.chili, fontVariant: ['tabular-nums'] },
  columns: { paddingHorizontal: 11 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 11, paddingTop: 6 },
  fill: { flexGrow: 1, backgroundColor: C.sheet, paddingBottom: 120 },
  empty: { backgroundColor: C.sheet, padding: 22 },
  emptyTitle: { fontFamily: F.black, fontSize: 22, color: C.ink, marginBottom: 6 },
  text: { backgroundColor: C.sheet, padding: 22, maxWidth: 680, width: '100%' },
  setting: { flexDirection: 'row', alignItems: 'center', minHeight: 44 },
  h3: { fontFamily: F.black, fontSize: 20, color: C.ink, marginTop: 16, marginBottom: 4 },
  p: { fontFamily: F.body, fontSize: 16, lineHeight: 24, color: C.ink, marginBottom: 12 },
  link: { minHeight: 44, justifyContent: 'center', alignSelf: 'flex-start' },
  linkText: { fontFamily: F.bold, fontSize: 16, color: C.ink, textDecorationLine: 'underline' },
  tabs: { position: 'absolute', alignSelf: 'center', flexDirection: 'row', backgroundColor: C.ink, borderRadius: 32, padding: 6, gap: 2 },
  tab: { minHeight: 48, borderRadius: 26, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center' },
  tabText: { fontFamily: F.bold, fontSize: 16, color: '#fff' },
});
