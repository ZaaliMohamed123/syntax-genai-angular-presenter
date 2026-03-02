import { Injectable, signal, computed } from '@angular/core';

/**
 * Shared state for the current presentation HTML/CSS code.
 * Both the chat (writes new code) and the preview (reads/edits) use this.
 */
@Injectable({ providedIn: 'root' })
export class PresentationStateService {
  /** Raw HTML/CSS code string from the agent's TXT output */
  readonly code = signal<string>('');

  /** Whether a presentation has been loaded */
  readonly hasPresentation = computed(() => this.code().length > 0);

  /** Replace current code (called when agent returns a new TXT file) */
  setCode(html: string): void {
    console.log('[PresentationState] Setting code, length:', html.length);
    this.code.set(html);
  }

  /** Update code from the live editor */
  updateCode(html: string): void {
    this.code.set(html);
  }

  /** Clear presentation state */
  clear(): void {
    this.code.set('');
  }
}
