import { act, renderHook } from '@testing-library/react';
import { useAuth } from '../use-auth';

const mockPush = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush }),
}));

const mockSetUser = jest.fn();
const mockClearAuth = jest.fn();
jest.mock('@/stores/auth.store', () => ({
  useAuthStore: () => ({
    user: null,
    isAuthenticated: false,
    setUser: mockSetUser,
    clearAuth: mockClearAuth,
  }),
}));

const mockLoginService = jest.fn();
const mockLogoutService = jest.fn();
jest.mock('../../services/auth.service', () => ({
  loginService: (...args: unknown[]) => mockLoginService(...args),
  logoutService: (...args: unknown[]) => mockLogoutService(...args),
}));

const mockUser = {
  id: '1',
  email: 'test@example.com',
  name: 'Test User',
  role: 'student' as const,
};

beforeEach(() => jest.clearAllMocks());

describe('useAuth', () => {
  it('returns initial state', () => {
    const { result } = renderHook(() => useAuth());
    expect(result.current.isLoading).toBe(false);
    expect(result.current.error).toBeNull();
    expect(result.current.user).toBeNull();
    expect(result.current.isAuthenticated).toBe(false);
  });

  describe('login', () => {
    it('calls setUser and redirects to /dashboard on success', async () => {
      mockLoginService.mockResolvedValueOnce({ user: mockUser, message: 'ok' });
      const { result } = renderHook(() => useAuth());

      await act(async () => {
        await result.current.login({ email: 'test@example.com', password: 'password123' });
      });

      expect(mockSetUser).toHaveBeenCalledWith(mockUser);
      expect(mockPush).toHaveBeenCalledWith('/dashboard');
      expect(result.current.isLoading).toBe(false);
      expect(result.current.error).toBeNull();
    });

    it('sets error message from Error instance on failure', async () => {
      mockLoginService.mockRejectedValueOnce(new Error('Kredensial tidak valid'));
      const { result } = renderHook(() => useAuth());

      await act(async () => {
        await result.current.login({ email: 'test@example.com', password: 'wrong' });
      });

      expect(result.current.error).toBe('Kredensial tidak valid');
      expect(result.current.isLoading).toBe(false);
      expect(mockPush).not.toHaveBeenCalled();
    });

    it('sets generic error message for non-Error exceptions', async () => {
      mockLoginService.mockRejectedValueOnce('unexpected string error');
      const { result } = renderHook(() => useAuth());

      await act(async () => {
        await result.current.login({ email: 'test@example.com', password: 'wrong' });
      });

      expect(result.current.error).toBe('Terjadi kesalahan');
    });
  });

  describe('logout', () => {
    it('calls logoutService, clearAuth, and redirects to /login', async () => {
      mockLogoutService.mockResolvedValueOnce(undefined);
      const { result } = renderHook(() => useAuth());

      await act(async () => {
        await result.current.logout();
      });

      expect(mockLogoutService).toHaveBeenCalled();
      expect(mockClearAuth).toHaveBeenCalled();
      expect(mockPush).toHaveBeenCalledWith('/login');
    });
  });
});
