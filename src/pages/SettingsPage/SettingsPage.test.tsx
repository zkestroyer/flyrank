import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import SettingsPage from './SettingsPage';
import * as settingsService from '../../services/settingsService';

describe('SettingsPage', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    document.documentElement.dataset.theme = 'light';
  });

  it('submits successfully with valid data', async () => {
    const saveSpy = vi.spyOn(settingsService, 'saveSettings').mockResolvedValue();
    const user = userEvent.setup();

    render(<SettingsPage />);

    await user.type(screen.getByLabelText('Name'), 'Jane Doe');
    await user.type(screen.getByLabelText('Email'), 'jane@example.com');
    await user.click(screen.getByRole('button', { name: 'Save' }));

    await waitFor(() => {
      expect(saveSpy).toHaveBeenCalledWith({
        name: 'Jane Doe',
        email: 'jane@example.com',
        darkMode: false,
      });
    });

    const successMsg = await screen.findByText('Settings saved successfully.');
    expect(successMsg).toBeInTheDocument();
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toHaveValue('Jane Doe');
    expect(screen.getByLabelText('Email')).toHaveValue('jane@example.com');
  });

  it('shows an error when name is empty', async () => {
    const user = userEvent.setup();
    render(<SettingsPage />);

    await user.type(screen.getByLabelText('Email'), 'jane@example.com');
    await user.click(screen.getByRole('button', { name: 'Save' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Name is required.');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('shows an error when email is invalid', async () => {
    const user = userEvent.setup();
    render(<SettingsPage />);

    await user.type(screen.getByLabelText('Name'), 'Jane Doe');
    await user.type(screen.getByLabelText('Email'), 'invalid-email');
    await user.click(screen.getByRole('button', { name: 'Save' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Enter a valid email address.',
    );
  });

  it('disables the save button while submitting', async () => {
    vi.spyOn(settingsService, 'saveSettings').mockImplementation(
      () => new Promise((resolve) => setTimeout(resolve, 100)),
    );
    const user = userEvent.setup();

    render(<SettingsPage />);

    await user.type(screen.getByLabelText('Name'), 'Jane Doe');
    await user.type(screen.getByLabelText('Email'), 'jane@example.com');
    await user.click(screen.getByRole('button', { name: 'Save' }));

    expect(screen.getByRole('button', { name: 'Saving…' })).toBeDisabled();

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled();
    });
  });

  it('shows a success message after saving', async () => {
    vi.spyOn(settingsService, 'saveSettings').mockResolvedValue();
    const user = userEvent.setup();

    render(<SettingsPage />);

    await user.type(screen.getByLabelText('Name'), 'Jane Doe');
    await user.type(screen.getByLabelText('Email'), 'jane@example.com');
    await user.click(screen.getByRole('button', { name: 'Save' }));

    const successMsg = await screen.findByText('Settings saved successfully.');
    expect(successMsg).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Settings saved successfully.');
  });
});
