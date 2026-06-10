import type { LoginCredentials, LoginResponse, User } from '../types/auth.types';

export async function loginService(credentials: LoginCredentials): Promise<LoginResponse> {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    const error = (await response.json()) as { message: string };
    throw new Error(error.message ?? 'Login gagal');
  }

  return response.json() as Promise<LoginResponse>;
}

export async function classLoginService(grade: string): Promise<LoginResponse> {
  const response = await fetch('/api/auth/class-login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ grade }),
  });

  if (!response.ok) {
    const error = (await response.json()) as { message?: string };
    throw new Error(error.message ?? 'Login kelas gagal');
  }

  return response.json() as Promise<LoginResponse>;
}

export async function logoutService(): Promise<void> {
  await fetch('/api/auth/logout', { method: 'POST' });
}

export async function getMeService(): Promise<User> {
  const response = await fetch('/api/auth/me');

  if (!response.ok) {
    throw new Error('Sesi tidak valid');
  }

  return response.json() as Promise<User>;
}
