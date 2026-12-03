import { formatArticleDate } from '../src/features/articles/utils/dateUtils';

describe('formatArticleDate', () => {
  it('formats a valid ISO date string cleanly', () => {
    const formatted = formatArticleDate('2026-11-15T10:30:00Z');
    expect(formatted).toContain('Nov');
    expect(formatted).toContain('2026');
  });

  it('returns an empty string for an invalid date', () => {
    expect(formatArticleDate('not-a-date')).toBe('');
  });
});
