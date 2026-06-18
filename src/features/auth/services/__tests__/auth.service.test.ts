import { getMeService, loginService, logoutService } from '../auth.service';

const mockFetch = jest.fn();
global.fetch = mockFetch;

const mockUser = {
  id: '1',
  email: 'test@example.com',
  name: 'Test User',
  role: 'student' as const,
};

describe('loginService', () => {
  beforeEach(() => {
    mockFetch.mockClear();
    process.env.NEXT_PUBLIC_API_URL = 'https://api.kaifanesia.com/api';
    document.cookie = 'auth-token=; Max-Age=0; Path=/';
    document.cookie = 'refresh-token=; Max-Age=0; Path=/';
  });

  const loginData = {
    access_token: 'access-token',
    refresh_token: 'refresh-token',
    token_type: 'Bearer',
    access_token_expires_in: 3600,
    refresh_token_expires_in: 604800,
  };

  it('returns response data on success', async () => {
    const data = { success: true, data: loginData };
    mockFetch.mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(data) });

    const result = await loginService({ email: 'test@example.com', password: 'password123' });

    expect(result).toEqual(data);
    expect(mockFetch).toHaveBeenCalledWith(
      'https://api.kaifanesia.com/api/auth/login',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ email: 'test@example.com', password: 'password123' }),
      }),
    );
    expect(document.cookie).toContain('auth-token=access-token');
    expect(document.cookie).toContain('refresh-token=refresh-token');
  });

  it('throws error message from response when not ok', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      json: () => Promise.resolve({ message: 'Kredensial tidak valid' }),
    });

    await expect(loginService({ email: 'test@example.com', password: 'wrong' })).rejects.toThrow(
      'Kredensial tidak valid',
    );
  });

  it('throws default message when response has no message', async () => {
    mockFetch.mockResolvedValueOnce({ ok: false, json: () => Promise.resolve({}) });

    await expect(loginService({ email: 'test@example.com', password: 'wrong' })).rejects.toThrow(
      'Login gagal',
    );
  });

  it('throws error message from successful HTTP response with failed payload', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ success: false, message: 'Email atau password salah' }),
    });

    await expect(loginService({ email: 'test@example.com', password: 'wrong' })).rejects.toThrow(
      'Email atau password salah',
    );
  });
});

describe('logoutService', () => {
  beforeEach(() => mockFetch.mockClear());

  it('calls logout endpoint', async () => {
    mockFetch.mockResolvedValueOnce({ ok: true });
    await logoutService();
    expect(mockFetch).toHaveBeenCalledWith('/api/auth/logout', { method: 'POST' });
  });
});

describe('getMeService', () => {
  beforeEach(() => mockFetch.mockClear());

  it('returns user data on success', async () => {
    mockFetch.mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockUser) });

    const result = await getMeService();

    expect(result).toEqual(mockUser);
  });

  it('throws when session is invalid', async () => {
    mockFetch.mockResolvedValueOnce({ ok: false });

    await expect(getMeService()).rejects.toThrow('Sesi tidak valid');
  });
});
