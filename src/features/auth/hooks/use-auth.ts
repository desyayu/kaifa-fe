'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuthStore } from '@/stores/auth.store';
import { loginService, logoutService } from '../services/auth.service';
import type { LoginCredentials } from '../types/auth.types';

export function useAuth() {
  const router = useRouter();
  const { setUser, clearAuth, user, isAuthenticated } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await loginService(credentials);
      setUser(response.user);
      router.push('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    await logoutService();
    clearAuth();
    router.push('/login');
  };

  return { user, isAuthenticated, isLoading, error, login, logout };
}
