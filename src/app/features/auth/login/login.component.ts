import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-card scale-in">
        <div class="auth-brand">
          <div class="auth-logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="7" height="7" rx="2" fill="white" opacity="0.9"/>
              <rect x="14" y="3" width="7" height="7" rx="2" fill="white" opacity="0.7"/>
              <rect x="3" y="14" width="7" height="7" rx="2" fill="white" opacity="0.7"/>
              <rect x="14" y="14" width="7" height="7" rx="2" fill="white" opacity="0.5"/>
            </svg>
          </div>
          <span class="auth-brand-name">Kanban Task Flow</span>
        </div>
        <h2 class="auth-heading">Welcome back 👋</h2>
        <p class="auth-sub">Sign in to your workspace</p>

        @if (errorMsg) {
          <div class="alert-error">⚠ {{ errorMsg }}</div>
        }

        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Email Address</label>
            <input type="email" formControlName="email" class="form-control"
              [class.error]="submitted && f['email'].errors"
              placeholder="you@example.com">
            @if (submitted && f['email'].errors) {
              <span class="error-msg">Valid email is required</span>
            }
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" formControlName="password" class="form-control"
              [class.error]="submitted && f['password'].errors"
              placeholder="Your password">
            @if (submitted && f['password'].errors) {
              <span class="error-msg">Password is required</span>
            }
          </div>
          <button type="submit" class="btn btn-primary auth-submit" [disabled]="loading">
            @if (loading) { Signing in... } @else { 🔐 Sign In }
          </button>
        </form>

        <p class="auth-switch">
          Don't have an account? <a routerLink="/signup">Create one free</a>
        </p>
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      min-height: calc(100vh - var(--navbar-height) - 80px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 32px;
      background: linear-gradient(135deg, #f0f4ff 0%, #faf5ff 100%);
    }
    :host-context(body.dark-mode) .auth-page {
      background: linear-gradient(135deg, #0f172a, #1e1b4b);
    }
    .auth-card {
      background: var(--surface);
      border-radius: var(--radius-lg);
      padding: 40px;
      width: 100%;
      max-width: 420px;
      box-shadow: var(--shadow-lg);
      border: 1px solid var(--border);
    }
    .auth-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 28px;
    }
    .auth-logo {
      width: 40px; height: 40px;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .auth-brand-name {
      font-family: var(--font-heading);
      font-size: 22px;
      font-weight: 800;
      background: linear-gradient(135deg, var(--primary), var(--secondary));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .auth-heading {
      font-size: 26px;
      font-weight: 800;
      margin-bottom: 6px;
    }
    .auth-sub {
      color: var(--text-secondary);
      font-size: 14px;
      margin-bottom: 28px;
    }
    .alert-error {
      background: #FEF2F2;
      color: var(--danger);
      border: 1px solid #FECACA;
      border-radius: var(--radius-sm);
      padding: 10px 14px;
      font-size: 13px;
      margin-bottom: 16px;
    }
    :host-context(body.dark-mode) .alert-error {
      background: rgba(239,68,68,0.1);
      border-color: rgba(239,68,68,0.3);
    }
    .auth-submit {
      width: 100%;
      justify-content: center;
      padding: 13px;
      font-size: 15px;
      margin-top: 8px;
      border-radius: var(--radius-sm);
    }
    .auth-submit:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }
    .auth-switch {
      text-align: center;
      font-size: 13px;
      color: var(--text-secondary);
      margin-top: 20px;
    }
  `]
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  submitted = false;
  loading = false;
  errorMsg = '';

  get f() { return this.form.controls; }

  onSubmit() {
    this.submitted = true;
    this.errorMsg = '';
    if (this.form.invalid) return;
    this.loading = true;
    const { email, password } = this.form.value;
    const result = this.auth.login(email!, password!);
    this.loading = false;
    if (result.success) {
      this.router.navigate(['/board']);
    } else {
      this.errorMsg = result.error ?? 'Login failed.';
    }
  }
}
