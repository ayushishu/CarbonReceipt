import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar">
      <div class="nav-container">
        <div class="nav-brand" (click)="navigateHome()">
          <div class="logo-icon">🌱</div>
          <span class="brand-text">GreenSupply</span>
        </div>

        <div class="nav-links" [class.mobile-open]="mobileMenuOpen">
          <a routerLink="/dashboard" routerLinkActive="active" class="nav-link">Dashboard</a>
          <a routerLink="/batch" routerLinkActive="active" class="nav-link">Create Batch</a>
          <a routerLink="/transport" routerLinkActive="active" class="nav-link">Transport</a>
          <a routerLink="/retail" routerLinkActive="active" class="nav-link">Retail</a>
          <a routerLink="/certificates" routerLinkActive="active" class="nav-link">Certificates</a>
          <a routerLink="/api" routerLinkActive="active" class="nav-link">API</a>
        </div>

        <div class="nav-actions">
          <button 
            class="theme-toggle"
            (click)="toggleTheme()"
            [attr.aria-label]="isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'"
          >
            {{ isDarkMode ? '☀️' : '🌙' }}
          </button>
          
          <button 
            class="mobile-menu-toggle"
            (click)="toggleMobileMenu()"
            [attr.aria-label]="mobileMenuOpen ? 'Close menu' : 'Open menu'"
          >
            <span class="hamburger-line" [class.open]="mobileMenuOpen"></span>
            <span class="hamburger-line" [class.open]="mobileMenuOpen"></span>
            <span class="hamburger-line" [class.open]="mobileMenuOpen"></span>
          </button>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      height: 64px;
      background: var(--bg-surface);
      border-bottom: 1px solid var(--border-color);
      backdrop-filter: blur(10px);
      z-index: 1000;
      transition: all 0.3s ease;
    }

    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 1rem;
    }

    .nav-brand {
      display: flex;
      align-items: center;
      cursor: pointer;
      font-weight: 600;
      font-size: 1.25rem;
      color: var(--text-primary);
      text-decoration: none;
    }

    .logo-icon {
      font-size: 1.5rem;
      margin-right: 0.5rem;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 2rem;
    }

    .nav-link {
      color: var(--text-secondary);
      text-decoration: none;
      font-weight: 500;
      padding: 0.5rem 1rem;
      border-radius: 8px;
      transition: all 0.2s ease;
      position: relative;
    }

    .nav-link:hover {
      color: var(--primary-color);
      background: var(--primary-color-10);
    }

    .nav-link.active {
      color: var(--primary-color);
      background: var(--primary-color-10);
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .theme-toggle {
      background: none;
      border: none;
      font-size: 1.25rem;
      cursor: pointer;
      padding: 0.5rem;
      border-radius: 8px;
      transition: background 0.2s ease;
    }

    .theme-toggle:hover {
      background: var(--bg-hover);
    }

    .mobile-menu-toggle {
      display: none;
      flex-direction: column;
      background: none;
      border: none;
      cursor: pointer;
      padding: 0.5rem;
      gap: 3px;
    }

    .hamburger-line {
      width: 20px;
      height: 2px;
      background: var(--text-primary);
      transition: all 0.3s ease;
      transform-origin: center;
    }

    .hamburger-line.open:nth-child(1) {
      transform: rotate(45deg) translate(5px, 5px);
    }

    .hamburger-line.open:nth-child(2) {
      opacity: 0;
    }

    .hamburger-line.open:nth-child(3) {
      transform: rotate(-45deg) translate(7px, -6px);
    }

    @media (max-width: 768px) {
      .nav-links {
        position: fixed;
        top: 64px;
        left: 0;
        right: 0;
        background: var(--bg-surface);
        border-bottom: 1px solid var(--border-color);
        flex-direction: column;
        padding: 1rem;
        gap: 0.5rem;
        transform: translateY(-100%);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
      }

      .nav-links.mobile-open {
        transform: translateY(0);
        opacity: 1;
        visibility: visible;
      }

      .mobile-menu-toggle {
        display: flex;
      }

      .nav-link {
        width: 100%;
        text-align: center;
        padding: 1rem;
      }
    }
  `]
})
export class NavbarComponent implements OnInit {
  isDarkMode = false;
  mobileMenuOpen = false;

  constructor(
    private themeService: ThemeService,
    private router: Router
  ) {}

  ngOnInit() {
    this.themeService.isDarkMode$.subscribe(isDark => {
      this.isDarkMode = isDark;
    });
  }

  toggleTheme() {
    this.themeService.toggleTheme();
  }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  navigateHome() {
    this.router.navigate(['/']);
  }
}