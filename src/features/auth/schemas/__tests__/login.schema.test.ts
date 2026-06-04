import { loginSchema } from '../login.schema';

describe('loginSchema', () => {
  const valid = { email: 'user@example.com', password: 'password123' };

  it('accepts valid credentials', () => {
    expect(loginSchema.safeParse(valid).success).toBe(true);
  });

  describe('email validation', () => {
    it('rejects missing email', () => {
      const result = loginSchema.safeParse({ ...valid, email: '' });
      expect(result.success).toBe(false);
    });

    it('rejects malformed email', () => {
      const result = loginSchema.safeParse({ ...valid, email: 'not-an-email' });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0]?.message).toBe('Format email tidak valid');
      }
    });
  });

  describe('password validation', () => {
    it('rejects password shorter than 8 characters', () => {
      const result = loginSchema.safeParse({ ...valid, password: 'short' });
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0]?.message).toBe('Password minimal 8 karakter');
      }
    });

    it('accepts password with exactly 8 characters', () => {
      expect(loginSchema.safeParse({ ...valid, password: '12345678' }).success).toBe(true);
    });
  });
});
