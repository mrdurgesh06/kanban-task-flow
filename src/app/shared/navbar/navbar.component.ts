import { Component, inject, computed } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <div class="navbar-inner">
        <a routerLink="/" class="navbar-brand">
          <div class="logo-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="7" height="7" rx="2" fill="white" opacity="0.9"/>
              <rect x="14" y="3" width="7" height="7" rx="2" fill="white" opacity="0.7"/>
              <rect x="3" y="14" width="7" height="7" rx="2" fill="white" opacity="0.7"/>
              <rect x="14" y="14" width="7" height="7" rx="2" fill="white" opacity="0.5"/>
            </svg>
          </div>
          <span class="brand-name">KanbanTask Flow</span>
        </a>
        <div class="navbar-actions">
          @if (isLoggedIn()) {
            <a routerLink="/dashboard" routerLinkActive="active" class="nav-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="7" height="7"/>
                <rect x="14" y="3" width="7" height="7"/>
                <rect x="3" y="14" width="7" height="7"/>
                <rect x="14" y="14" width="7" height="7"/>
              </svg>
              Dashboard
            </a>
            <a routerLink="/board" routerLinkActive="active" class="nav-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="2" y="3" width="6" height="18" rx="1"/>
                <rect x="10" y="3" width="6" height="12" rx="1"/>
                <rect x="18" y="3" width="4" height="8" rx="1"/>
              </svg>
              Board
            </a>
            <div class="user-chip">
              <div class="avatar-sm">{{ userInitial() }}</div>
              <span class="user-name">{{ userName() }}</span>
            </div>
            <button class="btn btn-ghost btn-sm" (click)="logout()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>
              </svg>
              Logout
            </button>
          } @else {
            <a routerLink="/about" class="nav-link">About</a>
            <a routerLink="/login" class="nav-link">Login</a>
            <a routerLink="/signup" class="btn btn-primary btn-sm">Sign Up</a>
          }

          <button class="theme-toggle" (click)="toggleTheme()" [title]="isDark() ? 'Light mode' : 'Dark mode'">
            @if (isDark()) {
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="5"/>
                <line x1="12" y1="1" x2="12" y2="3"/>
                <line x1="12" y1="21" x2="12" y2="23"/>
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                <line x1="1" y1="12" x2="3" y2="12"/>
                <line x1="21" y1="12" x2="23" y2="12"/>
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            } @else {
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
              </svg>
            }
          </button>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: sticky;
      top: 0;
      z-index: 100;
      height: var(--navbar-height);
      background: var(--surface);
      border-bottom: 1px solid var(--border);
      backdrop-filter: blur(12px);
      box-shadow: var(--shadow-sm);
    }

    .navbar-inner {
      max-width: 1400px;
      margin: 0 auto;
      height: 100%;
      padding: 0 32px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .navbar-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
    }

    .logo-icon {
      width: 36px;
      height: 36px;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .brand-name {
      font-family: var(--font-heading);
      font-size: 20px;
      font-weight: 800;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .navbar-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .nav-link {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 8px 14px;
      border-radius: var(--radius-sm);
      color: var(--text-secondary);
      font-size: 14px;
      font-weight: 500;
      text-decoration: none;
      transition: var(--transition);
    }

    .nav-link:hover, .nav-link.active {
      background: var(--surface-2);
      color: var(--primary);
    }

    .user-chip {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 6px 12px 6px 6px;
      background: var(--surface-2);
      border-radius: 24px;
      border: 1px solid var(--border);
    }

    .avatar-sm {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      font-weight: 700;
    }

    .user-name {
      font-size: 13px;
      font-weight: 600;
      color: var(--text-primary);
    }

    .theme-toggle {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: var(--text-secondary);
      transition: var(--transition);
    }

    .theme-toggle:hover {
      background: var(--primary);
      color: white;
      border-color: var(--primary);
    }

    @media (max-width: 768px) {
      .navbar-inner {
        padding: 0 16px;
      }
      .user-name {
        display: none;
      }
    }
  `]
})
export class NavbarComponent {
  auth = inject(AuthService);
  theme = inject(ThemeService);

  isLoggedIn = this.auth.currentUser;
  isDark = this.theme.isDark;

  userName = computed(() => this.auth.currentUser()?.name ?? '');
  userInitial = computed(() => {
    const name = this.auth.currentUser()?.name ?? '';
    return name.charAt(0).toUpperCase();
  });

  logout() {
    this.auth.logout();
  }

  toggleTheme() {
    this.theme.toggle();
  }
}
