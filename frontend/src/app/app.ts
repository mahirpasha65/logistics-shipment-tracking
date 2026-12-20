import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ToastContainerComponent } from './shared/toast-container/toast-container.component';
import { PixelTruckSceneComponent } from './shared/pixel-truck-scene/pixel-truck-scene.component';
import { FloatingParcelsComponent } from './shared/floating-parcels/floating-parcels.component';
import { RedSparklesComponent } from './shared/red-sparkles/red-sparkles.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    ToastContainerComponent,
    PixelTruckSceneComponent,
    FloatingParcelsComponent,
    RedSparklesComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly sidebarExpanded = signal(false);
  readonly mobileOpen = signal(false);

  toggleSidebarExpanded(): void {
    this.sidebarExpanded.update((v) => !v);
  }

  onNavItemClick(): void {
    this.sidebarExpanded.set(true);
    this.mobileOpen.set(false);
  }

  toggleMobileSidebar(): void {
    this.mobileOpen.update((v) => !v);
  }

  closeMobileSidebar(): void {
    this.mobileOpen.set(false);
  }
}
