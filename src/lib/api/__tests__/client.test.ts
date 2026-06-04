import { apiClient } from '../client';

const mockFetch = jest.fn();
global.fetch = mockFetch;

beforeEach(() => mockFetch.mockClear());

function mockSuccess(data: unknown) {
  mockFetch.mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(data) });
}

function mockFailure(message?: string) {
  mockFetch.mockResolvedValueOnce({
    ok: false,
    json: () => Promise.resolve(message ? { message } : {}),
  });
}

describe('apiClient', () => {
  describe('get', () => {
    it('makes GET request and returns data', async () => {
      mockSuccess({ id: 1 });
      const result = await apiClient.get('/items');
      expect(result).toEqual({ id: 1 });
      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('/items'),
        expect.objectContaining({ method: 'GET' }),
      );
    });

    it('appends query params to URL', async () => {
      mockSuccess([]);
      await apiClient.get('/items', { params: { page: '2', limit: '10' } });
      const url = mockFetch.mock.calls[0][0] as string;
      expect(url).toContain('page=2');
      expect(url).toContain('limit=10');
    });
  });

  describe('post', () => {
    it('makes POST request with JSON body and returns data', async () => {
      const responseData = { id: 1, name: 'test' };
      mockSuccess(responseData);
      const result = await apiClient.post('/items', { name: 'test' });
      expect(result).toEqual(responseData);
      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('/items'),
        expect.objectContaining({ method: 'POST', body: JSON.stringify({ name: 'test' }) }),
      );
    });
  });

  describe('put', () => {
    it('makes PUT request with JSON body and returns data', async () => {
      mockSuccess({ id: 1, name: 'updated' });
      const result = await apiClient.put('/items/1', { name: 'updated' });
      expect(result).toEqual({ id: 1, name: 'updated' });
      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('/items/1'),
        expect.objectContaining({ method: 'PUT' }),
      );
    });
  });

  describe('delete', () => {
    it('makes DELETE request and returns data', async () => {
      mockSuccess({ success: true });
      const result = await apiClient.delete('/items/1');
      expect(result).toEqual({ success: true });
      expect(mockFetch).toHaveBeenCalledWith(
        expect.stringContaining('/items/1'),
        expect.objectContaining({ method: 'DELETE' }),
      );
    });
  });

  describe('error handling', () => {
    it('throws error with message from response when not ok', async () => {
      mockFailure('Item tidak ditemukan');
      await expect(apiClient.get('/items/999')).rejects.toThrow('Item tidak ditemukan');
    });

    it('throws default error when response has no message', async () => {
      mockFailure();
      await expect(apiClient.get('/items/999')).rejects.toThrow('Request gagal');
    });

    it('throws network error when json() fails', async () => {
      mockFetch.mockResolvedValueOnce({
        ok: false,
        json: () => Promise.reject(new Error('parse error')),
      });
      await expect(apiClient.get('/items/999')).rejects.toThrow('Terjadi kesalahan jaringan');
    });
  });
});
