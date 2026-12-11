import { AuthUser, LoginRequest, LoginResponse, RegisterRequest } from './types';

const DUMMYJSON_BASE_URL = 'https://dummyjson.com';

export async function loginWithDummyJson(
  payload: LoginRequest,
): Promise<LoginResponse> {
  const response = await fetch(`${DUMMYJSON_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      username: payload.username,
      password: payload.password,
      expiresInMins: 60,
    }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Invalid username or password');
  }
  return data as LoginResponse;
}

export async function registerWithDummyJson(
  payload: RegisterRequest,
): Promise<AuthUser> {
  const response = await fetch(`${DUMMYJSON_BASE_URL}/users/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Registration failed. Please try again.');
  }
  return {
    id: data.id ?? Date.now(),
    username: payload.username.trim(),
    firstName: payload.firstName.trim(),
    lastName: payload.lastName.trim(),
    email: payload.email.trim(),
  };
}
