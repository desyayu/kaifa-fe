import { getSyllabus } from '../syllabus.service';

describe('getSyllabus', () => {
  const originalApiUrl = process.env.SYLLABUS_API_URL;

  afterEach(() => {
    if (originalApiUrl) {
      process.env.SYLLABUS_API_URL = originalApiUrl;
    } else {
      delete process.env.SYLLABUS_API_URL;
    }
    delete (global as { fetch?: typeof fetch }).fetch;
  });

  it('returns hardcoded Grade 9 English syllabus while API is unavailable', async () => {
    delete process.env.SYLLABUS_API_URL;

    const result = await getSyllabus({ grade: 9, subject: 'English' });

    expect(result?.grade).toBe(9);
    expect(result?.subject).toBe('English');
    expect(result?.units).toHaveLength(8);
  });

  it('returns hardcoded Grade 12 English syllabus while API is unavailable', async () => {
    delete process.env.SYLLABUS_API_URL;

    const result = await getSyllabus({ grade: 12, subject: 'English' });

    expect(result?.grade).toBe(12);
    expect(result?.units).toHaveLength(8);
  });

  it('returns null when hardcoded syllabus is unavailable', async () => {
    delete process.env.SYLLABUS_API_URL;

    await expect(getSyllabus({ grade: 12, subject: 'Arabic' })).resolves.toBeNull();
  });

  it('uses backend API when SYLLABUS_API_URL is configured', async () => {
    process.env.SYLLABUS_API_URL = 'https://api.example.com';
    const fetchMock = jest.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({ grade: 12 }),
    });
    global.fetch = fetchMock;

    await getSyllabus({ grade: 12, subject: 'Arabic' });

    expect(fetchMock).toHaveBeenCalledWith(
      new URL('https://api.example.com/syllabi?grade=12&subject=Arabic'),
      { cache: 'no-store' },
    );
  });
});
