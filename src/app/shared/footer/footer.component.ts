import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="footer-inner">
        <div class="footer-links">
          <a routerLink="/about">About</a>
          <a routerLink="/login">Login</a>
          <a routerLink="/signup">Signup</a>
        </div>
        <p class="footer-copy">© 2026 TaskFlow &nbsp;·&nbsp; Developed by <strong>Durgesh Kumar</strong></p>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: var(--surface);
      border-top: 1px solid var(--border);
      padding: 20px 32px;
    }
    .footer-inner {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
    }
    .footer-links {
      display: flex;
      gap: 20px;
    }
    .footer-links a {
      font-size: 13px;
      color: var(--text-muted);
      text-decoration: none;
      transition: var(--transition);
    }
    .footer-links a:hover { color: var(--primary); }
    .footer-copy {
      font-size: 13px;
      color: var(--text-muted);
    }
    .footer-copy strong {
      color: var(--text-secondary);
    }
  `]
})
export class FooterComponent {}
