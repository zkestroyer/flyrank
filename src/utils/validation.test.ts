import { describe, expect, it } from 'vitest';
import { validateEmail, validateName, validateSettingsForm } from './validation';

describe('validation', () => {
  it('returns an error when name is empty', () => {
    expect(validateName('')).toBe('Name is required.');
    expect(validateName('   ')).toBe('Name is required.');
  });

  it('returns an error when email is empty', () => {
    expect(validateEmail('')).toBe('Email is required.');
  });

  it('returns an error when email format is invalid', () => {
    expect(validateEmail('not-an-email')).toBe('Enter a valid email address.');
  });

  it('returns no errors for valid form data', () => {
    expect(
      validateSettingsForm({
        name: 'Jane Doe',
        email: 'jane@example.com',
        darkMode: false,
      }),
    ).toEqual({});
  });
});
