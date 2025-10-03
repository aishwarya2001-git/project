import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="navbar">
      <div class="navbar-container">
        <div class="navbar-brand" (click)="goToHome()">
          <h2>🏨 HotelBooking</h2>
        </div>
        
        <div class="navbar-menu">
          @if (authService.isLoggedIn()) {
            <div class="navbar-user">
              <span class="user-name">{{ currentUser()?.firstName }} {{ currentUser()?.lastName }}</span>
              <div class="user-role">{{ currentUser()?.role }}</div>
            </div>
            
            <div class="navbar-actions">
              @if (currentUser()?.role === 'admin') {
                <button (click)="goToAdmin()" class="nav-btn">
                  Admin Dashboard
                </button>
              } @else {
                <button (click)="goToDashboard()" class="nav-btn">
                  My Dashboard
                </button>
                <button (click)="goToRooms()" class="nav-btn">
                  Browse Rooms
                </button>
              }
              
              <button (click)="logout()" class="nav-btn logout-btn">
                Logout
              </button>
            </div>
          } @else {
            <div class="navbar-actions">
              <button (click)="goToLogin()" class="nav-btn">
                Login
              </button>
              <button (click)="goToRegister()" class="nav-btn primary">
                Sign Up
              </button>
            </div>
          }
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: white;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .navbar-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 70px;
    }

    .navbar-brand {
      cursor: pointer;
      transition: transform 0.2s;
    }

    .navbar-brand:hover {
      transform: scale(1.05);
    }

    .navbar-brand h2 {
      color: #2563eb;
      font-size: 1.5rem;
      font-weight: 700;
      margin: 0;
    }

    .navbar-menu {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .navbar-user {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      margin-right: 1rem;
    }

    .user-name {
      color: #1f2937;
      font-weight: 600;
      font-size: 0.875rem;
    }

    .user-role {
      color: #6b7280;
      font-size: 0.75rem;
      text-transform: capitalize;
      background: #f3f4f6;
      padding: 0.125rem 0.5rem;
      border-radius: 12px;
    }

    .navbar-actions {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .nav-btn {
      padding: 0.5rem 1rem;
      border: 2px solid transparent;
      border-radius: 8px;
      background: transparent;
      color: #374151;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
      font-size: 0.875rem;
    }

    .nav-btn:hover {
      background: #f3f4f6;
      transform: translateY(-1px);
    }

    .nav-btn.primary {
      background: #2563eb;
      color: white;
      border-color: #2563eb;
    }

    .nav-btn.primary:hover {
      background: #1d4ed8;
      box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
    }

    .nav-btn.logout-btn {
      color: #dc2626;
      border-color: #dc2626;
    }

    .nav-btn.logout-btn:hover {
      background: #dc2626;
      color: white;
    }

    @media (max-width: 768px) {
      .navbar-container {
        padding: 0 0.5rem;
      }
      
      .navbar-user {
        display: none;
      }
      
      .navbar-actions {
        gap: 0.25rem;
      }
      
      .nav-btn {
        padding: 0.5rem 0.75rem;
        font-size: 0.75rem;
      }
      
      .navbar-brand h2 {
        font-size: 1.25rem;
      }
    }
  `]
})
export class NavbarComponent {
  currentUser = computed(() => this.authService.getCurrentUser());

  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  goToHome(): void {
    if (this.authService.isLoggedIn()) {
      const user = this.authService.getCurrentUser();
      if (user?.role === 'admin') {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/dashboard']);
      }
    } else {
      this.router.navigate(['/']);
    }
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }

  goToRegister(): void {
    this.router.navigate(['/register']);
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  goToRooms(): void {
    this.router.navigate(['/rooms']);
  }

  goToAdmin(): void {
    this.router.navigate(['/admin']);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}