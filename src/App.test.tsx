import { describe, it, expect } from 'vitest';

describe('Basic Application Tests', () => {
  it('should verify basic math', () => {
    expect(1 + 1).toEqual(2);
  });

  it('should verify environment setup', () => {
    expect(typeof window).not.toEqual('undefined');
  });
});
