import { useState, useEffect, useCallback } from 'react';

/**
 * DyslexiaToggle — A React component that switches the page into
 * a dyslexia-friendly reading mode using CSS custom properties.
 *
 * Usage:
 *   <DyslexiaToggle />
 *
 * Requires the CSS custom properties defined in dyslexia-theme.css
 * to be loaded in your app's stylesheet.
 */

interface DyslexiaToggleProps {
  /** Storage key for persisting preference */
  storageKey?: string;
  /** Custom label for the toggle */
  label?: string;
  /** Callback when mode changes */
  onChange?: (enabled: boolean) => void;
}

export function DyslexiaToggle({
  storageKey = 'dyslexia-mode',
  label,
  onChange,
}: DyslexiaToggleProps) {
  const [enabled, setEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(storageKey) === 'true';
  });

  useEffect(() => {
    const theme = enabled ? 'dyslexia' : 'default';
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(storageKey, String(enabled));
    onChange?.(enabled);
  }, [enabled, storageKey, onChange]);

  const toggle = useCallback(() => setEnabled((prev) => !prev), []);

  return (
    <button
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={
        enabled
          ? 'Disable dyslexia-friendly reading mode'
          : 'Enable dyslexia-friendly reading mode'
      }
      className="dyslexia-toggle"
    >
      {label ?? (enabled ? 'Standard Mode' : 'Reading Mode')}
    </button>
  );
}

export default DyslexiaToggle;
