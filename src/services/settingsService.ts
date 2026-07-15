import type { SettingsFormData } from '../types/settings';

const SAVE_DELAY_MS = 600;

export async function saveSettings(data: SettingsFormData): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, SAVE_DELAY_MS));
  document.documentElement.dataset.theme = data.darkMode ? 'dark' : 'light';
}
