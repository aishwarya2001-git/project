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

        <!-- Hamburger -->
        <button class="hamburger" (click)="toggleMenu()">☰</button>

        <div class="navbar-menu" [class.open]="menuOpen">

          <!-- Guests / Not Logged In -->
          @if (!authService.isLoggedIn()) {
            <div class="navbar-actions">
              <button (click)="goToLogin()" class="nav-btn">Login</button>
              <button (click)="goToRegister()" class="nav-btn primary">Register</button>
              <button (click)="goToAbout()" class="nav-btn">About Us</button>
              <button (click)="goToContact()" class="nav-btn">Contact Us</button>
            </div>
          }

          <!-- Logged In Users / Admins -->
          @if (authService.isLoggedIn()) {
            <div class="navbar-actions">
              <button (click)="goToHome()" class="nav-btn">Home</button>

              <!-- Admin Dashboard -->
              @if (authService.isAdmin()) {
                <button (click)="goToAdmin()" class="nav-btn">Admin Dashboard</button>
              }
              <!-- User Dashboard -->
              @else {
                <button (click)="goToDashboard()" class="nav-btn">User Dashboard</button>
               
              }

              <button (click)="logout()" class="nav-btn logout-btn">Logout</button>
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
      max-width: 1400px;
      margin: 0 auto;
      padding: 0 2rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 100px;
    }

    .navbar-brand {
      cursor: pointer;
      transition: transform 0.2s;
    }

    .navbar-brand:hover { transform: scale(1.05); }

    .navbar-brand h2 {
      color: #2563eb;
      font-size: 1.5rem;
      font-weight: 700;
      margin: 0;
    }

    .navbar-menu {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }

    .navbar-actions { display: flex; align-items: center; gap: 0.75rem; }

    .nav-btn {
      padding: 0.75rem 1.25rem;
      border: 2px solid transparent;
      border-radius: 10px;
      background: transparent;
      color: #374151;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
      font-size: 1.5rem;
    }

    .nav-btn:hover { background: #f3f4f6; transform: translateY(-1px); }
    .nav-btn.primary { background: #2563eb; color: white; border-color: #2563eb; }
    .nav-btn.primary:hover { background: #1d4ed8; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3); }
    .nav-btn.logout-btn { color: #dc2626; border-color: #dc2626; }
    .nav-btn.logout-btn:hover { background: #dc2626; color: white; }

    .hamburger {
      display: none;
      font-size: 1.5rem;
      background: none;
      border: none;
      cursor: pointer;
      color: #374151;
    }

    @media (max-width: 768px) {
      .navbar-container { padding: 0 1rem; height: 70px; }
      .hamburger { display: block; }
      .navbar-menu {
        position: absolute;
        top: 70px;
        left: 0;
        right: 0;
        background: white;
        flex-direction: column;
        gap: 1rem;
        padding: 1rem;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        display: none;
      }
      .navbar-menu.open { display: flex; }
      .navbar-actions { flex-direction: column; width: 100%; }
      .nav-btn { width: 100%; text-align: center; }
    }
  `]
})
export class NavbarComponent {
  currentUser = computed(() => this.authService.getCurrentUser());
  menuOpen = false;

  constructor(public authService: AuthService, private router: Router) {}

  toggleMenu() { this.menuOpen = !this.menuOpen; }

  goToHome(): void {
    if (this.authService.isLoggedIn()) {
      const user = this.authService.getCurrentUser();
      this.router.navigate([user?.role === 'admin' ? '/admin' : '/dashboard']);
    } else {
      this.router.navigate(['/']);
    }
  }

  goToLogin(): void { this.router.navigate(['/login']); this.menuOpen = false; }
  goToRegister(): void { this.router.navigate(['/register']); this.menuOpen = false; }
  goToDashboard(): void { this.router.navigate(['/dashboard']); this.menuOpen = false; }
  goToRooms(): void { this.router.navigate(['/rooms']); this.menuOpen = false; }
  goToAdmin(): void { this.router.navigate(['/admin']); this.menuOpen = false; }
  logout(): void { this.authService.logout(); this.router.navigate(['/']); this.menuOpen = false; }
  goToAbout(): void { this.router.navigate(['/about']); this.menuOpen = false; }
  goToContact(): void { this.router.navigate(['/contact']); this.menuOpen = false; }
}
