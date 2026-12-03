import AsyncStorage from '@react-native-async-storage/async-storage';
import { Article } from '../articles/types';

const FAVOURITES_STORAGE_KEY = 'orbitapp_favourites_v1';

export async function saveFavourites(items: Article[]): Promise<void> {
  await AsyncStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(items));
}

export async function loadFavourites(): Promise<Article[]> {
  const raw = await AsyncStorage.getItem(FAVOURITES_STORAGE_KEY);
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Article[]) : [];
  } catch {
    return [];
  }
}
