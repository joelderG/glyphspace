import { afterNextRender, ChangeDetectionStrategy, Component, ElementRef, output, viewChild } from '@angular/core';

/**
 * The welcome dialog shown on start. It uses the same native `<dialog>` and styling as the About
 * dialog (`menubar/about`): modal, closed by the close button, the backdrop or Esc.
 */
@Component({
  selector: 'app-welcome-overlay',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './welcome-overlay.component.html',
  styleUrl: './welcome-overlay.component.scss',
})
export class WelcomeOverlayComponent {
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  /** Emitted when the user asks for the guided tutorial; the parent (`AppComponent`) runs it. */
  readonly startTutorial = output<void>();

  constructor() {
    afterNextRender(() => this.open());
  }

  open(): void {
    const dialog = this.dialog().nativeElement;
    if (!dialog.open) dialog.showModal();
  }

  close(): void {
    this.dialog().nativeElement.close();
  }

  /** A click on the backdrop reaches the dialog element itself; the content fills the dialog's box. */
  onDialogClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.close();
  }

  /** Close the dialog first, so the tutorial's popovers are not covered by the modal. */
  startGuidedTutorial(): void {
    this.close();
    this.startTutorial.emit();
  }
}
