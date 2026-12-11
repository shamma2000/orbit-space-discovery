import * as SecureStore from 'expo-secure-store';
import { AuthUser } from './types';

const AUTH_STORAGE_KEY = 'orbitapp_auth_session';
const REGISTERED_USERS_KEY = 'orbitapp_registered_users';

export interface StoredSession {
  token: string;
  user: AuthUser;
}

interface StoredRegisteredAccount {
  user: AuthUser;
  password: string;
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

async function loadRegisteredAccounts(): Promise<StoredRegisteredAccount[]> {
  const raw = await SecureStore.getItemAsync(REGISTERED_USERS_KEY);
  if (!raw) {
    return [];
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredRegisteredAccount[]) : [];
  } catch {
    return [];
  }
}

export async function saveRegisteredUser(
  user: AuthUser,
  password: string,
): Promise<void> {
  const existing = await loadRegisteredAccounts();
  const normalizedUsername = user.username.trim().toLowerCase();
  const filtered = existing.filter(
    item => item.user.username.trim().toLowerCase() !== normalizedUsername,
  );
  filtered.push({ user, password });
  await SecureStore.setItemAsync(REGISTERED_USERS_KEY, JSON.stringify(filtered));
}

export async function findRegisteredUser(
  username: string,
  password: string,
): Promise<AuthUser | null> {
  const accounts = await loadRegisteredAccounts();
  const normalizedUsername = username.trim().toLowerCase();
  const match = accounts.find(
    item =>
      item.user.username.trim().toLowerCase() === normalizedUsername &&
      item.password === password,
  );
  return match ? match.user : null;
}
