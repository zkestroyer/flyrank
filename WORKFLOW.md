# WORKFLOW.md — Branch Comparison: `ai-vague` vs `ai-detailed`

## Overview

This document compares two AI-generated implementations of the same Settings page task on separate branches. The `ai-vague` branch was produced from a minimal prompt; the `ai-detailed` branch from a comprehensive specification covering validation, accessibility, testing, and code quality.

---

## Structural Differences

| Aspect | `ai-vague` (1 commit, 6 files) | `ai-detailed` (scaffolded, 17 src files) |
|---|---|---|
| **Components** | Monolithic — everything in `SettingsPage.tsx` | 3 reusable components (`Button`, `FormField`, `ToggleSwitch`) |
| **State management** | Inline `useState` calls inside the page | Extracted `useSettingsForm` custom hook |
| **Validation** | None | Dedicated `validation.ts` with `validateName`, `validateEmail`, `validateSettingsForm`, and `hasValidationErrors` |
| **Types** | None (only `FormEvent` import) | `SettingsFormData` and `SettingsFormErrors` interfaces in `types/settings.ts` |
| **Service layer** | `document.body.classList.toggle(...)` inline | `settingsService.ts` with async `saveSettings()` simulating a network call (600 ms delay) |
| **Tests** | None | `validation.test.ts` (4 cases) + `SettingsPage.test.tsx` (5 integration tests) |
| **CSS approach** | Hardcoded pixel/hex values, `body.dark` toggling | CSS custom properties (design tokens), `data-theme` attribute on `<html>` |
| **Dark mode** | `document.body.classList.toggle('dark')` | `document.documentElement.dataset.theme = 'dark'` — cleaner, avoids class-name collisions |

## Correctness

The `ai-vague` branch has **no validation at all**: submitting an empty form triggers `setSaved(true)` and shows "Settings saved!" regardless. The success message auto-dismisses after 2 seconds via `setTimeout`, meaning the user loses confirmation of what happened. The `ai-detailed` branch validates both fields on submit, blocks submission if errors exist, and persists the success message until the next field edit — a more reliable UX pattern.

## Accessibility

The `ai-vague` branch wraps inputs inside `<label>` elements (implicit association), which works but provides no error feedback to assistive technology. There are no `aria-invalid`, `aria-describedby`, `role="alert"`, or `role="status"` attributes. The dark-mode toggle is a plain checkbox with no semantic switch role.

The `ai-detailed` branch uses explicit `<label htmlFor>` binding, `aria-invalid` on invalid inputs, `aria-describedby` linking inputs to error messages, `role="alert"` for validation errors (announced immediately by screen readers), `role="status"` with `aria-live="polite"` for the success message, and a `<button role="switch" aria-checked>` for the dark-mode toggle — fully keyboard-operable with visible focus rings (`focus-visible`).

## Edge Cases

- **Whitespace-only names**: `ai-vague` would accept `"   "` as a valid name; `ai-detailed` trims before validating.
- **Loading state**: `ai-vague` doesn't disable the button during save, allowing double-submissions. `ai-detailed` disables the button and shows "Saving…" via `aria-busy`.
- **Values after save**: `ai-vague` preserves values (since state persists), but the success message vanishes after 2 s. `ai-detailed` explicitly preserves values and keeps the success message visible.

## AI Mistake Caught

The `ai-detailed` branch's Cursor-generated test file used `screen.findByRole('status', { name: /settings saved successfully/i })`. This is incorrect: ARIA `status` role elements do **not** derive their accessible name from text content — that requires `aria-label` or `aria-labelledby`. The `name` query in Testing Library matches accessible names, not text content. This would cause two tests to fail silently or throw. **Fixed** by switching to `screen.findByText(...)` for content assertions and `getByRole('status')` for role verification.

## Review Effort

The `ai-vague` branch is trivially reviewable — one component file, one CSS file, zero tests. A reviewer can scan it in under two minutes but would immediately flag the missing validation, accessibility gaps, and absence of tests.

The `ai-detailed` branch requires moderate review effort (~15–20 minutes) across 17 files, but the decomposition makes each file small and focused. The test suite provides confidence, and the design-token system ensures visual consistency. The trade-off is well worth it for any production codebase.
