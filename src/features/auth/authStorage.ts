import * as SecureStore from 'expo-secure-store';
import { AuthUser } from './types';

const AUTH_STORAGE_KEY = 'orbitapp_auth_session';

export interface StoredSession {
  token: string;
  user: AuthUser;
}

export async function saveAuthSession(
  token: string,
  user: AuthUser,
): Promise<void> {
  const payload = JSON.stringify({ token, user });
  await SecureStore.setItemAsync(AUTH_STORAGE_KEY, payload);
}

export async function loadAuthSession(): Promise<StoredSession | null> {
  const raw = await SecureStore.getItemAsync(AUTH_STORAGE_KEY);
  if (!raw) {
    return null;
  }
  try {
    const parsed = JSON.parse(raw) as StoredSession;
    if (parsed.token && parsed.user) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export async function clearAuthSession(): Promise<void> {
  await SecureStore.deleteItemAsync(AUTH_STORAGE_KEY);
}
