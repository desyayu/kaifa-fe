import type { LoginCredentials, LoginResponse, User } from '../types/auth.types';

function createApiUrl(endpoint: string) {
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiBaseUrl) {
    throw new Error('Konfigurasi API login belum tersedia');
  }

  return new URL(endpoint, apiBaseUrl.endsWith('/') ? apiBaseUrl : `${apiBaseUrl}/`).toString();
}

function setAuthCookie(name: string, value: string, maxAge: number) {
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${maxAge}; Path=/; SameSite=Lax${secure}`;
}

export async function loginService(credentials: LoginCredentials): Promise<LoginResponse> {
  const response = await fetch(createApiUrl('auth/login'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });

  if (!response.ok) {
    const error = (await response.json()) as { message?: string };
    throw new Error(error.message ?? 'Login gagal');
  }

  const data = (await response.json()) as LoginResponse | { success: false; message?: string };

  if (!data.success) {
    throw new Error(data.message ?? 'Login gagal');
  }

  setAuthCookie('auth-token', data.data.access_token, data.data.access_token_expires_in);
  setAuthCookie('refresh-token', data.data.refresh_token, data.data.refresh_token_expires_in);

  return data;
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
