import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  user: {
    id: string;
    email: string;
    name?: string;
  };
};

const USE_MOCK = process.env.EXPO_PUBLIC_USE_MOCK_AUTH === 'true';
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.example.com';

const ACCESS_KEY = 'phoenix_access_token';
const REFRESH_KEY = 'phoenix_refresh_token';

// Fallback mémoire pour le web (expo-secure-store n'est pas supporté sur web)
const memoryStore: Record<string, string | null> = {};
const isWeb = Platform.OS === 'web';

const setItem = async (key: string, value: string) => {
  if (isWeb) {
    memoryStore[key] = value;
    return;
  }
  await SecureStore.setItemAsync(key, value);
};

const getItem = async (key: string) => {
  if (isWeb) {
    return memoryStore[key] ?? null;
  }
  return SecureStore.getItemAsync(key);
};

const deleteItem = async (key: string) => {
  if (isWeb) {
    memoryStore[key] = null;
    return;
  }
  await SecureStore.deleteItemAsync(key);
};

async function saveTokens(access: string, refresh: string) {
  await setItem(ACCESS_KEY, access);
  await setItem(REFRESH_KEY, refresh);
}

export async function clearTokens() {
  await deleteItem(ACCESS_KEY);
  await deleteItem(REFRESH_KEY);
}

export async function getTokens() {
  const accessToken = await getItem(ACCESS_KEY);
  const refreshToken = await getItem(REFRESH_KEY);
  return { accessToken, refreshToken };
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  if (USE_MOCK) {
    const mock: LoginResponse = {
      accessToken: 'mock-access',
      refreshToken: 'mock-refresh',
      user: { id: '1', email, name: 'Demo User' },
    };
    await saveTokens(mock.accessToken, mock.refreshToken);
    return mock;
  }

  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    throw new Error('INVALID_CREDENTIALS');
  }
  const data = (await res.json()) as LoginResponse;
  await saveTokens(data.accessToken, data.refreshToken);
  return data;
}

export async function loginWithGoogle(idToken: string): Promise<LoginResponse> {
  if (USE_MOCK) {
    const mock: LoginResponse = {
      accessToken: 'mock-access-google',
      refreshToken: 'mock-refresh-google',
      user: { id: '2', email: 'google@example.com', name: 'Google User' },
    };
    await saveTokens(mock.accessToken, mock.refreshToken);
    return mock;
  }

  const res = await fetch(`${API_URL}/auth/google`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idToken }),
  });
  if (!res.ok) {
    throw new Error('GOOGLE_AUTH_FAILED');
  }
  const data = (await res.json()) as LoginResponse;
  await saveTokens(data.accessToken, data.refreshToken);
  return data;
}

export async function register(email: string, password: string, name?: string): Promise<LoginResponse> {
  if (USE_MOCK) {
    const mock: LoginResponse = {
      accessToken: 'mock-access-register',
      refreshToken: 'mock-refresh-register',
      user: { id: '3', email, name: name || 'New User' },
    };
    await saveTokens(mock.accessToken, mock.refreshToken);
    return mock;
  }

  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, name }),
  });
  if (!res.ok) {
    throw new Error('REGISTER_FAILED');
  }
  const data = (await res.json()) as LoginResponse;
  await saveTokens(data.accessToken, data.refreshToken);
  return data;
}

