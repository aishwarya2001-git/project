import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="auth-container">
    <div class="auth-card">
      <div class="auth-header">
        <h1>Welcome Back 👋</h1>
        <p>Login to your account</p>
      </div>

      <form (ngSubmit)="onLogin()" class="auth-form">
        <div *ngIf="errorMessage" class="error-message">{{ errorMessage }}</div>

        <div class="form-group">
          <label>Email</label>
          <input type="email" [(ngModel)]="email" name="email" required class="form-input" placeholder="Enter your email" />
        </div>

        <div class="form-group">
          <label>Password</label>
          <input type="password" [(ngModel)]="password" name="password" required class="form-input" placeholder="Enter your password" />
        </div>

        <button type="submit" class="btn-primary" [disabled]="loading">
          {{ loading ? 'Logging in...' : 'Login' }}
        </button>

        <div class="auth-footer">
          <p>Don't have an account? <span class="link" (click)="goToRegister()">Register</span></p>
        </div>

        <div class="demo-credentials">
          <h3>Demo Credentials</h3>
          <p>Email: admin&#64;hotel.com | Password: password</p>
          <p>Email: user&#64;hotel.com | Password: password</p>
        </div>
      </form>
    </div>
  </div>
  `,
  styles: [`
  .auth-container {
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 2rem;
  }

  .auth-card {
    background: white;
    padding: 4rem;
    border-radius: 20px;
    box-shadow: 0 25px 60px rgba(0,0,0,0.15);
    max-width: 1000px;
    width: 200%;
    animation: fadeInUp 0.6s ease-out;
  }

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(40px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .auth-header {
    text-align: center;
    margin-bottom: 3rem;
  }

  .auth-header h1 {
    font-size: 3.5rem;
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 1.5rem;
  }

  .auth-header p {
    font-size: 2.5rem;
    color: #6b7280;
  }

  .auth-form {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .form-group {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }

  .form-group label {
    font-size: 2.5rem;
    font-weight: 600;
    color: #374151;
  }

  .form-input {
    padding: 1.5rem 1.25rem;
    font-size: 2rem;
    border-radius: 12px;
    border: 2px solid #e5e7eb;
    background: #f9fafb;
    transition: all 0.2s;
  }

  .form-input:focus {
    outline: none;
    border-color: #2563eb;
    background: #fff;
    box-shadow: 0 0 0 4px rgba(37,99,235,0.15);
  }

  .btn-primary {
    padding: 1.5rem 2rem;
    font-size: 2.5rem;
    font-weight: 600;
    border-radius: 12px;
    border: none;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
    color: white;
    transition: all 0.25s ease;
  }

  .btn-primary:hover:not(:disabled) {
    transform: translateY(-3px);
    box-shadow: 0 12px 30px rgba(37,99,235,0.35);
  }

  .btn-primary:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .error-message {
    background: #fef2f2;
    color: #dc2626;
    padding: 1.2rem 1.5rem;
    font-size: 2.5rem;
    border-radius: 12px;
    border: 1px solid #fecaca;
  }

  .auth-footer {
    text-align: center;
    margin-top: 2rem;
    font-size: 2.5rem;
  }

  .link {
    color: #2563eb;
    font-weight: 700;
    cursor: pointer;
    text-decoration: none;
  }

  .link:hover {
    text-decoration: underline;
  }

  .demo-credentials {
    margin-top: 2rem;
    padding: 1rem;
    background: #f3f4f6;
    border-radius: 12px;
    font-size: 2.5rem;
  }

  .demo-credentials h3 {
    margin-bottom: 0.75rem;
    color: #374151;
  }

  @media (max-width: 768px) {
    .auth-card { padding: 3rem; }
    .auth-header h1 { font-size: 3.5rem; }
    .auth-header p { font-size: 2rem; }
    .form-input { font-size: 2rem; padding: 2rem; }
    .btn-primary { font-size: 2rem; padding: 2rem; }
  }

  @media (max-width: 480px) {
    .auth-card { padding: 2rem; }
    .auth-header h1 { font-size: 2rem; }
    .auth-header p, .form-input, .btn-primary { font-size: 2rem; }
  }
  `]
})
export class LoginComponent {
  email = '';
  password = '';
  loading = false;
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    this.loading = true;
    this.authService.login({ email: this.email, password: this.password }).subscribe({
      next: (res) => {
        this.loading = false;
        localStorage.setItem('user', JSON.stringify(res));
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Login failed. Please try again.';
      }
    });
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
