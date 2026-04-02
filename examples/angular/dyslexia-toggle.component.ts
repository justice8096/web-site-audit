import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

/**
 * DyslexiaToggleComponent — Angular component that switches the page
 * into a dyslexia-friendly reading mode using CSS custom properties.
 *
 * Usage:
 *   <app-dyslexia-toggle></app-dyslexia-toggle>
 *   <app-dyslexia-toggle label="Accessibility Mode"></app-dyslexia-toggle>
 *
 * Requires dyslexia-theme.css to be imported in your styles.css or angular.json.
 */
@Component({
  selector: 'app-dyslexia-toggle',
  standalone: true,
  template: `
    <button
      (click)="toggle()"
      [attr.aria-pressed]="enabled"
      [attr.aria-label]="enabled
        ? 'Disable dyslexia-friendly reading mode'
        : 'Enable dyslexia-friendly reading mode'"
      class="dyslexia-toggle"
    >
      {{ label ?? (enabled ? 'Standard Mode' : 'Reading Mode') }}
    </button>
  `,
})
export class DyslexiaToggleComponent implements OnInit {
  @Input() label?: string;
  @Input() storageKey = 'dyslexia-mode';
  @Output() modeChanged = new EventEmitter<boolean>();

  enabled = false;

  ngOnInit(): void {
    this.enabled = localStorage.getItem(this.storageKey) === 'true';
    this.applyTheme();
  }

  toggle(): void {
    this.enabled = !this.enabled;
    localStorage.setItem(this.storageKey, String(this.enabled));
    this.applyTheme();
    this.modeChanged.emit(this.enabled);
  }

  private applyTheme(): void {
    document.documentElement.setAttribute(
      'data-theme',
      this.enabled ? 'dyslexia' : 'default'
    );
  }
}
