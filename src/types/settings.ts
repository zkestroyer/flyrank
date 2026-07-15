export interface SettingsFormData {
  name: string;
  email: string;
  darkMode: boolean;
}

export interface SettingsFormErrors {
  name?: string;
  email?: string;
}
