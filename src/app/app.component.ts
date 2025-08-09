import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

import { NavbarComponent } from './components/navbar/navbar.component';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent],
  template: `
    <div class="app-container" [class.dark-theme]="isDarkMode">
      <app-navbar *ngIf="showNavbar"></app-navbar>
      <main [class.with-navbar]="showNavbar">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      transition: background-color 0.3s ease;
    }
    
    main.with-navbar {
      padding-top: 64px;
    }
    
    .dark-theme {
      background-color: var(--bg-primary-dark);
      color: var(--text-primary-dark);
    }
  `]
})
export class AppComponent implements OnInit {
  isDarkMode = false;
  showNavbar = true;

  constructor(
    private themeService: ThemeService,
    private router: Router
  ) {}

  ngOnInit() {
    this.themeService.isDarkMode$.subscribe(isDark => {
      this.isDarkMode = isDark;
    });

    // Hide navbar on landing page
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      this.showNavbar = event.url !== '/';
    });
  }
}