import { Button } from '../../components/Button/Button';
import { FormField } from '../../components/FormField/FormField';
import { ToggleSwitch } from '../../components/ToggleSwitch/ToggleSwitch';
import { useSettingsForm } from '../../hooks/useSettingsForm';
import './SettingsPage.css';

export default function SettingsPage() {
  const { values, errors, isSubmitting, showSuccess, setField, handleSubmit } =
    useSettingsForm();

  return (
    <main className="settings-page">
      <section className="settings-page__card" aria-labelledby="settings-heading">
        <h1 id="settings-heading">Settings</h1>

        <form className="settings-page__form" onSubmit={handleSubmit} noValidate>
          <FormField
            id="settings-name"
            name="name"
            label="Name"
            type="text"
            value={values.name}
            autoComplete="name"
            error={errors.name}
            onChange={(event) => setField('name', event.target.value)}
          />

          <FormField
            id="settings-email"
            name="email"
            label="Email"
            type="email"
            value={values.email}
            autoComplete="email"
            error={errors.email}
            onChange={(event) => setField('email', event.target.value)}
          />

          <ToggleSwitch
            id="settings-dark-mode"
            label="Dark Mode"
            checked={values.darkMode}
            onChange={(checked) => setField('darkMode', checked)}
          />

          <Button type="submit" isLoading={isSubmitting}>
            Save
          </Button>
        </form>

        {showSuccess && (
          <p className="settings-page__success" role="status" aria-live="polite">
            Settings saved successfully.
          </p>
        )}
      </section>
    </main>
  );
}
