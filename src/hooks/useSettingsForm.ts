import { useCallback, useState } from 'react';
import { saveSettings } from '../services/settingsService';
import type { SettingsFormData, SettingsFormErrors } from '../types/settings';
import {
  hasValidationErrors,
  validateSettingsForm,
} from '../utils/validation';

interface UseSettingsFormResult {
  values: SettingsFormData;
  errors: SettingsFormErrors;
  isSubmitting: boolean;
  showSuccess: boolean;
  setField: <K extends keyof SettingsFormData>(
    field: K,
    value: SettingsFormData[K],
  ) => void;
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => Promise<void>;
}

export function useSettingsForm(
  initialValues: SettingsFormData = { name: '', email: '', darkMode: false },
): UseSettingsFormResult {
  const [values, setValues] = useState<SettingsFormData>(initialValues);
  const [errors, setErrors] = useState<SettingsFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const setField = useCallback(
    <K extends keyof SettingsFormData>(field: K, value: SettingsFormData[K]) => {
      setValues((current) => ({ ...current, [field]: value }));
      setErrors((current) => {
        if (!current[field as keyof SettingsFormErrors]) {
          return current;
        }
        const next = { ...current };
        delete next[field as keyof SettingsFormErrors];
        return next;
      });
      setShowSuccess(false);
    },
    [],
  );

  const handleSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setShowSuccess(false);

      const validationErrors = validateSettingsForm(values);
      setErrors(validationErrors);

      if (hasValidationErrors(validationErrors)) {
        return;
      }

      setIsSubmitting(true);
      try {
        await saveSettings(values);
        setShowSuccess(true);
      } finally {
        setIsSubmitting(false);
      }
    },
    [values],
  );

  return {
    values,
    errors,
    isSubmitting,
    showSuccess,
    setField,
    handleSubmit,
  };
}
