import { classLoginService, getMeService, loginService, logoutService } from '../auth.service';

const mockFetch = jest.fn();
global.fetch = mockFetch;

const mockUser = {
  id: '1',
  email: 'test@example.com',
  name: 'Test User',
  role: 'student' as const,
};

describe('loginService', () => {
  beforeEach(() => mockFetch.mockClear());

  it('returns response data on success', async () => {
    const data = { user: mockUser, message: 'Login berhasil' };
    mockFetch.mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(data) });

    const result = await loginService({ email: 'test@example.com', password: 'password123' });

    expect(result).toEqual(data);
    expect(mockFetch).toHaveBeenCalledWith(
      '/api/auth/login',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ email: 'test@example.com', password: 'password123' }),
      }),
    );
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
});

describe('logoutService', () => {
  beforeEach(() => mockFetch.mockClear());

  it('calls logout endpoint', async () => {
    mockFetch.mockResolvedValueOnce({ ok: true });
    await logoutService();
    expect(mockFetch).toHaveBeenCalledWith('/api/auth/logout', { method: 'POST' });
  });
});

describe('classLoginService', () => {
  beforeEach(() => mockFetch.mockClear());

  it('creates a class session', async () => {
    const data = { user: mockUser, message: 'Login berhasil' };
    mockFetch.mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(data) });

    const result = await classLoginService('9');

    expect(result).toEqual(data);
    expect(mockFetch).toHaveBeenCalledWith(
      '/api/auth/class-login',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ grade: '9' }),
      }),
    );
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
