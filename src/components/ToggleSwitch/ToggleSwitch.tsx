import type { ReactNode } from 'react';
import './ToggleSwitch.css';

interface ToggleSwitchProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function ToggleSwitch({
  id,
  label,
  checked,
  onChange,
}: ToggleSwitchProps): ReactNode {
  return (
    <div className="toggle-switch">
      <label htmlFor={id} className="toggle-switch__label">
        {label}
      </label>
      <button
        id={id}
        type="button"
        role="switch"
        className="toggle-switch__control"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
      >
        <span className="toggle-switch__thumb" aria-hidden="true" />
        <span className="visually-hidden">{checked ? 'On' : 'Off'}</span>
      </button>
    </div>
  );
}
