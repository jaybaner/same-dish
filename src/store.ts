import AsyncStorage from '@react-native-async-storage/async-storage';

/** Everything the app remembers. It stays on the phone. */
export type Saved = { usuals: Record<string, number>; numbers: boolean; asked: boolean };
export const EMPTY: Saved = { usuals: {}, numbers: true, asked: false };
const KEY = 'same-dish-1';

export async function load(): Promise<Saved> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
  } catch { return EMPTY; }
}
export async function save(v: Saved) {
  try { await AsyncStorage.setItem(KEY, JSON.stringify(v)); } catch { /* still works, just not remembered */ }
}
export async function wipe() {
  try { await AsyncStorage.removeItem(KEY); } catch { /* nothing stored */ }
}
