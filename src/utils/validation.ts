import type { SettingsFormData, SettingsFormErrors } from '../types/settings';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateName(name: string): string | undefined {
  if (!name.trim()) {
    return 'Name is required.';
  }
  return undefined;
}

export function validateEmail(email: string): string | undefined {
  if (!email.trim()) {
    return 'Email is required.';
  }
  if (!EMAIL_PATTERN.test(email)) {
    return 'Enter a valid email address.';
  }
  return undefined;
}

export function validateSettingsForm(data: SettingsFormData): SettingsFormErrors {
  const errors: SettingsFormErrors = {};
  const nameError = validateName(data.name);
  const emailError = validateEmail(data.email);

  if (nameError) {
    errors.name = nameError;
  }
  if (emailError) {
    errors.email = emailError;
  }

  return errors;
}

export function hasValidationErrors(errors: SettingsFormErrors): boolean {
  return Object.keys(errors).length > 0;
}
