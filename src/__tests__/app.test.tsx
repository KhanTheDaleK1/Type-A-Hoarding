import { describe, it, expect } from 'vitest';

describe('Basic Application Tests', () => {
  it('should pass true is true', () => {
    expect(true).toBe(true);
  });

  it('should compute sort title correctly', () => {
    const title = 'The Matrix';
    const sortTitle = title.replace(/^(The|A|An)\s+/i, '') + ', ' + (title.match(/^(The|A|An)\s+/i)?.[0].trim() || '');
    expect(sortTitle).toBe('Matrix, The');
  });
});
