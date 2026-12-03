import {
  loginSchema,
  registerSchema,
} from '../src/features/auth/validation';

describe('Auth validation schemas', () => {
  it('accepts valid login credentials', () => {
    const result = loginSchema.safeParse({
      username: 'emilys',
      password: 'emilyspass',
    });
    expect(result.success).toBe(true);
  });

  it('rejects empty username and short password on login', () => {
    const result = loginSchema.safeParse({
      username: '  ',
      password: '123',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const messages = result.error.issues.map(issue => issue.message);
      expect(messages).toContain('Username is required');
      expect(messages).toContain('Password must be at least 6 characters');
    }
  });

  it('rejects invalid email on registration', () => {
    const result = registerSchema.safeParse({
      firstName: 'Ada',
      lastName: 'Lovelace',
      username: 'adalovelace',
      email: 'not-an-email',
      password: 'password123',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toBe(
        'Please enter a valid email address',
      );
    }
  });
});
