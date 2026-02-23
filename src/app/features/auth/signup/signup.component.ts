import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

function passwordMatch(control: AbstractControl) {
  const p = control.get('password')?.value;
  const c = control.get('confirm')?.value;
  return p === c ? null : { mismatch: true };
}

@Component({
  selector: 'app-signup',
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
        <h2 class="auth-heading">Create your account 🚀</h2>
        <p class="auth-sub">Start organizing your work for free</p>

        @if (errorMsg) {
          <div class="alert-error">⚠ {{ errorMsg }}</div>
        }
        @if (successMsg) {
          <div class="alert-success">✅ {{ successMsg }}</div>
        }

        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Full Name</label>
            <input type="text" formControlName="name" class="form-control"
              [class.error]="submitted && f['name'].errors"
              placeholder="Durgesh Kumar">
            @if (submitted && f['name'].errors) {
              <span class="error-msg">Name is required</span>
            }
          </div>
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
              placeholder="Min 6 characters">
            @if (submitted && f['password'].errors) {
              <span class="error-msg">Password must be at least 6 characters</span>
            }
          </div>
          <div class="form-group">
            <label>Confirm Password</label>
            <input type="password" formControlName="confirm" class="form-control"
              [class.error]="submitted && form.errors?.['mismatch']"
              placeholder="Repeat password">
            @if (submitted && form.errors?.['mismatch']) {
              <span class="error-msg">Passwords do not match</span>
            }
          </div>
          <button type="submit" class="btn btn-primary auth-submit" [disabled]="loading">
            @if (loading) { Creating account... } @else { 🎉 Create Account }
          </button>
        </form>

        <p class="auth-switch">
          Already have an account? <a routerLink="/login">Sign in</a>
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
      max-width: 440px;
      box-shadow: var(--shadow-lg);
      border: 1px solid var(--border);
    }
    .auth-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 24px;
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
      font-size: 24px;
      font-weight: 800;
      margin-bottom: 6px;
    }
    .auth-sub {
      color: var(--text-secondary);
      font-size: 14px;
      margin-bottom: 24px;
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
    .alert-success {
      background: #F0FDF4;
      color: #166534;
      border: 1px solid #BBF7D0;
      border-radius: var(--radius-sm);
      padding: 10px 14px;
      font-size: 13px;
      margin-bottom: 16px;
    }
    :host-context(body.dark-mode) .alert-success {
      background: rgba(34,197,94,0.1);
      border-color: rgba(34,197,94,0.3);
      color: #86efac;
    }
    .auth-submit {
      width: 100%;
      justify-content: center;
      padding: 13px;
      font-size: 15px;
      margin-top: 6px;
      border-radius: var(--radius-sm);
    }
    .auth-submit:disabled { opacity: 0.7; cursor: not-allowed; }
    .auth-switch {
      text-align: center;
      font-size: 13px;
      color: var(--text-secondary);
      margin-top: 20px;
    }
  `]
})
export class SignupComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    confirm: ['', Validators.required]
  }, { validators: passwordMatch });

  submitted = false;
  loading = false;
  errorMsg = '';
  successMsg = '';

  get f() { return this.form.controls; }

  onSubmit() {
    this.submitted = true;
    this.errorMsg = '';
    if (this.form.invalid) return;
    this.loading = true;
    const { name, email, password } = this.form.value;
    const result = this.auth.signup(name!, email!, password!);
    this.loading = false;
    if (result.success) {
      this.successMsg = 'Account created! Redirecting to login...';
      setTimeout(() => this.router.navigate(['/login']), 1500);
    } else {
      this.errorMsg = result.error ?? 'Signup failed.';
    }
  }
}
