import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-welcome-overlay',
  styleUrl: './welcome-overlay.component.scss',
  templateUrl: './welcome-overlay.component.html',
})
export class WelcomeOverlayComponent {
  private isOverlayOpen = true;

  private closeOverlay = () => {
    this.isOverlayOpen = false;
  };
}
