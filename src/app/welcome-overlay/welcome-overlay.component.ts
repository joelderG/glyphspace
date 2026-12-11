import { afterNextRender, ChangeDetectionStrategy, Component, ElementRef, viewChild } from '@angular/core';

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
}
