import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { RegisterRequest } from '../../models/user.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <div class="auth-header">
          <h1>Create Account</h1>
          <p>Join our hotel booking platform</p>
        </div>

        <form (ngSubmit)="onSubmit()" class="auth-form">
          <div *ngIf="error()" class="error-message">{{ error() }}</div>

          <div class="form-row">
            <div class="form-group">
              <label for="firstName">First Name</label>
              <input
                type="text"
                id="firstName"
                [(ngModel)]="registerData.firstName"
                name="firstName"
                required
                class="form-input"
                placeholder="First name"
              />
            </div>

            <div class="form-group">
              <label for="lastName">Last Name</label>
              <input
                type="text"
                id="lastName"
                [(ngModel)]="registerData.lastName"
                name="lastName"
                required
                class="form-input"
                placeholder="Last name"
              />
            </div>
          </div>

          <div class="form-group">
            <label for="email">Email Address</label>
            <input
              type="email"
              id="email"
              [(ngModel)]="registerData.email"
              name="email"
              required
              class="form-input"
              placeholder="Enter your email"
            />
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <input
              type="password"
              id="password"
              [(ngModel)]="registerData.password"
              name="password"
              required
              class="form-input"
              placeholder="Create a password"
            />
          </div>

          <button type="submit" [disabled]="loading()" class="btn-primary">
            <span *ngIf="loading()" class="loading-spinner"></span>
            {{ loading() ? 'Creating Account...' : 'Create Account' }}
          </button>

          <div class="auth-footer">
            <p>Already have an account? <a (click)="goToLogin()" class="link">Sign in</a></p>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .auth-container {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 1.5rem;
    }

    .auth-card {
      background: white;
      padding: 3.5rem;
      border-radius: 25px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
      width: 400%;
      max-width: 1000px;
      animation: fadeInUp 0.6s ease-out;
    }

    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .auth-header {
      text-align: center;
      margin-bottom: 2.5rem;
    }

    .auth-header h1 {
      color: #1f2937;
      font-size: 4rem;
      font-weight: 700;
      margin-bottom: 0.75rem;
    }

    .auth-header p {
      color: #6b7280;
      font-size: 3rem;
    }

    .auth-form {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.25rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .form-group label {
      color: #374151;
      font-weight: 600;
      font-size: 2.5rem;
    }

    .form-input {
      padding: 1rem 1.25rem;
      border: 2px solid #e5e7eb;
      border-radius: 10px;
      font-size: 2.5rem;
      width: 100%;
      box-sizing: border-box;
      transition: all 0.2s;
      background: #f9fafb;
    }

    .form-input:focus {
      outline: none;
      border-color: #2563eb;
      background: white;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    }

    .btn-primary {
      background: linear-gradient(135deg, #2563eb, #1d4ed8);
      color: white;
      padding: 1.1rem 1.6rem;
      border: none;
      border-radius: 10px;
      font-size: 2.5rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 12px 28px rgba(37, 99, 235, 0.35);
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }

    .loading-spinner {
      width: 18px;
      height: 18px;
      border: 2px solid transparent;
      border-top: 2px solid white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .error-message {
      background: #fef2f2;
      color: #dc2626;
      padding: 1rem 1.25rem;
      border-radius: 10px;
      border: 1px solid #fecaca;
      font-size: 2.5rem;
    }

    .auth-footer {
      text-align: center;
      margin-top: 2rem;
    }

    .auth-footer p {
      color: #6b7280;
      font-size: 2.5rem;
    }

    .link {
      color: #2563eb;
      cursor: pointer;
      font-weight: 600;
      text-decoration: none;
    }

    .link:hover {
      text-decoration: underline;
    }

    @media (max-width: 600px) {
      .form-row {
        grid-template-columns: 1fr;
      }
      .auth-card {
        padding: 2rem;
      }
      .auth-header h1 {
        font-size: 2.5rem;
      }
    }
  `]
})
export class RegisterComponent {
  registerData: RegisterRequest = {
    email: '',
    password: '',
    firstName: '',
    lastName: ''
  };

  loading = signal(false);
  error = signal('');

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(): void {
    if (!this.registerData.email || !this.registerData.password || 
        !this.registerData.firstName || !this.registerData.lastName) {
      this.error.set('Please fill in all fields');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.authService.register(this.registerData).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err);
      }
    });
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
