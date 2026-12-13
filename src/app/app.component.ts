import { Component, HostListener, OnInit, ChangeDetectionStrategy, ViewChild } from '@angular/core';
import { ConfigService } from './services/config.service';
import { GlyphCanvasComponent } from './canvas/glyph-canvas.component';
import { DataLoaderService } from './services/data-loader.service';
import { checkTextInput } from './shared/helpers/angular-helper';
import { MenuBarComponent } from './menubar/menubar.component';
import { ToastComponent } from './shared/components/toast/toast.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { WelcomeOverlayComponent } from './welcome-overlay/welcome-overlay.component';

// TS2882: Cannot find module or type declarations for side effect import of 'driver.js/dist/driver.css'
// eslint-disable-next-line @typescript-eslint/ban-ts-comment -- I don't know why the import of driver.css throws TS2882
// @ts-expect-error
import 'driver.js/dist/driver.css'; // we need the driver.css script so the popup next to the highlighted components is getting rendered properly
import { driverOverviewTutorial } from '../assets/guided-tutorial/overview-tutorial';
import { driverDetailedTutorial } from '../assets/guided-tutorial/detailed-tutorial';

interface GlyphCanvasItem {
  id: number;
  row: number;
  col: number;
}

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [GlyphCanvasComponent, MenuBarComponent, ToastComponent, SidebarComponent, WelcomeOverlayComponent],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  @ViewChild(GlyphCanvasComponent) glyphCanvas!: GlyphCanvasComponent;
  title = 'Glyphboard Royale';

  grid: GlyphCanvasItem[] = [];
  totalCells = 1;
  rows = 1;
  cols = 1;
  maximizedId: number | null = null;
  readonly minCellSize = 150; // px — change as needed

  isTutorialActive = false;

  constructor(
    private config: ConfigService,
    private dataLoader: DataLoaderService
  ) {}

  ngOnInit() {
    this.recalculateGrid();
    this.updateGrid();

    this.config.removeCanvasSubject$.subscribe(id => this.removeCanvasById(id));
  }

  getNextFreeId(grid: GlyphCanvasItem[]): number {
    const usedIds = new Set(grid.map(item => item.id));

    let id = 0;
    while (usedIds.has(id)) {
      id++;
    }

    return id;
  }

  updateGrid() {
    this.grid = [];
    let idCounter = 0;
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        this.grid.push({
          id: idCounter++,
          row: r,
          col: c,
        });
      }
    }
  }

  recalculateGrid() {
    const approxRoot = Math.sqrt(this.totalCells);
    this.rows = Math.floor(approxRoot);
    this.cols = Math.ceil(this.totalCells / this.rows);
  }

  trackById(index: number, item: GlyphCanvasItem): number {
    return item.id;
  }

  addCanvas() {
    if (this.totalCells < 4) {
      this.totalCells++;

      const newId = this.getNextFreeId(this.grid);

      const index = this.grid.length;
      const r = Math.floor(index / this.cols) + 1;
      const c = (index % this.cols) + 1;

      this.grid.push({
        id: newId,
        row: r,
        col: c,
      });

      this.recalculateGrid();
    }
  }

  /** Remove the last canvas (`-`). The others keep their ids, and with them their state. */
  removeCanvas() {
    const last = this.grid.at(-1);
    if (last) this.removeCanvasById(last.id);
  }

  /** Remove one canvas; there is always at least one. Removing the maximised one shows the others again. */
  removeCanvasById(id: number) {
    if (this.grid.length <= 1) return;
    const index = this.grid.findIndex(c => c.id === id);
    if (index < 0) return;
    this.grid.splice(index, 1);
    this.totalCells = this.grid.length;
    if (this.maximizedId === id) this.maximizedId = null;
    this.recalculateGrid();
  }

  toggleMaximize(id: number) {
    this.maximizedId = this.maximizedId === id ? null : id;
  }

  @HostListener('document:keyup', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if (checkTextInput(event)) return;

    if (event.key === '+') {
      this.addCanvas();
    } else if (event.key === '-') {
      this.removeCanvas();
    }
  }

  startOverviewTutorial() {
    this.isTutorialActive = true; // is needed to turn the app-navigation controls to always on
    driverOverviewTutorial.drive(); // starts the driver.js Tour
  }

  startDetailedTutorial() {
    this.isTutorialActive = true; // is needed to turn the app-navigation controls to always on
    driverDetailedTutorial.drive(); // starts the driver.js Tour
  }
}
