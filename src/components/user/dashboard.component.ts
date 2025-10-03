import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { BookingService } from '../../services/booking.service';
import { AuthService } from '../../services/auth.service';
import { Booking } from '../../models/booking.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="dashboard-header">
        <h1>Welcome back, {{ currentUser()?.firstName }}!</h1>
        <p>Manage your bookings and explore new accommodations</p>
        
        @if (showSuccessMessage()) {
          <div class="success-message">
            🎉 Your booking has been successfully created!
          </div>
        }
      </div>

      <div class="dashboard-actions">
        <button (click)="browseRooms()" class="action-card">
          <div class="action-icon">🏨</div>
          <h3>Browse Rooms</h3>
          <p>Discover our luxury accommodations</p>
        </button>
        
        <button (click)="viewBookings()" class="action-card">
          <div class="action-icon">📅</div>
          <h3>My Bookings</h3>
          <p>View and manage your reservations</p>
        </button>
      </div>

      <div class="bookings-section">
        <div class="section-header">
          <h2>Recent Bookings</h2>
          @if (bookings().length > 3) {
            <button (click)="viewBookings()" class="link-btn">View All</button>
          }
        </div>

        @if (loading()) {
          <div class="loading-container">
            <div class="loading-spinner"></div>
            <p>Loading your bookings...</p>
          </div>
        } @else if (bookings().length === 0) {
          <div class="empty-state">
            <div class="empty-icon">🏨</div>
            <h3>No bookings yet</h3>
            <p>Start exploring our amazing rooms and make your first reservation!</p>
            <button (click)="browseRooms()" class="btn-primary">Browse Rooms</button>
          </div>
        } @else {
          <div class="bookings-grid">
            @for (booking of recentBookings(); track booking.id) {
              <div class="booking-card" [class]="'status-' + booking.status">
                <div class="booking-header">
                  <h4>{{ booking.room?.name || 'Room #' + booking.roomId }}</h4>
                  <span class="status-badge" [class]="'status-' + booking.status">
                    {{ getStatusText(booking.status) }}
                  </span>
                </div>
                
                <div class="booking-details">
                  <div class="detail-row">
                    <span class="detail-label">Check-in:</span>
                    <span class="detail-value">{{ formatDate(booking.checkIn) }}</span>
                  </div>
                  <div class="detail-row">
                    <span class="detail-label">Check-out:</span>
                    <span class="detail-value">{{ formatDate(booking.checkOut) }}</span>
                  </div>
                  <div class="detail-row">
                    <span class="detail-label">Guests:</span>
                    <span class="detail-value">{{ booking.guests }}</span>
                  </div>
                  <div class="detail-row">
                    <span class="detail-label">Total:</span>
                    <span class="detail-value price">\${{ booking.totalPrice }}</span>
                  </div>
                </div>
                
                @if (booking.status === 'pending') {
                  <div class="booking-actions">
                    <button (click)="cancelBooking(booking.id)" class="btn-danger">
                      Cancel Booking
                    </button>
                  </div>
                }
              </div>
            }
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .page-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem 1rem;
      min-height: calc(100vh - 70px);
    }

    .dashboard-header {
      text-align: center;
      margin-bottom: 3rem;
    }

    .dashboard-header h1 {
      color: #1f2937;
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
    }

    .dashboard-header p {
      color: #6b7280;
      font-size: 1.125rem;
      margin-bottom: 1.5rem;
    }

    .success-message {
      background: linear-gradient(135deg, #10b981, #059669);
      color: white;
      padding: 1rem 2rem;
      border-radius: 12px;
      font-weight: 600;
      animation: slideInDown 0.5s ease-out;
    }

    @keyframes slideInDown {
      from {
        opacity: 0;
        transform: translateY(-20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .dashboard-actions {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 3rem;
    }

    .action-card {
      background: white;
      border: 2px solid transparent;
      border-radius: 16px;
      padding: 2rem;
      text-align: center;
      cursor: pointer;
      transition: all 0.3s ease;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      animation: fadeInUp 0.6s ease-out;
    }

    .action-card:hover {
      transform: translateY(-8px);
      border-color: #2563eb;
      box-shadow: 0 8px 30px rgba(37, 99, 235, 0.15);
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .action-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .action-card h3 {
      color: #1f2937;
      font-size: 1.25rem;
      font-weight: 700;
      margin: 0 0 0.5rem 0;
    }

    .action-card p {
      color: #6b7280;
      margin: 0;
    }

    .bookings-section {
      margin-top: 3rem;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }

    .section-header h2 {
      color: #1f2937;
      font-size: 1.5rem;
      font-weight: 700;
      margin: 0;
    }

    .link-btn {
      color: #2563eb;
      background: none;
      border: none;
      font-weight: 600;
      cursor: pointer;
      transition: color 0.2s;
    }

    .link-btn:hover {
      color: #1d4ed8;
    }

    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 3rem;
    }

    .loading-spinner {
      width: 32px;
      height: 32px;
      border: 3px solid #f3f4f6;
      border-top: 3px solid #2563eb;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-bottom: 1rem;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    .empty-state {
      text-align: center;
      padding: 4rem 2rem;
    }

    .empty-icon {
      font-size: 4rem;
      margin-bottom: 1rem;
    }

    .empty-state h3 {
      color: #1f2937;
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
    }

    .empty-state p {
      color: #6b7280;
      margin-bottom: 2rem;
    }

    .btn-primary {
      background: linear-gradient(135deg, #2563eb, #1d4ed8);
      color: white;
      padding: 0.75rem 2rem;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-primary:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 20px rgba(37, 99, 235, 0.3);
    }

    .bookings-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
    }

    .booking-card {
      background: white;
      border-radius: 12px;
      padding: 1.5rem;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
      transition: all 0.3s ease;
      border-left: 4px solid #e5e7eb;
    }

    .booking-card.status-confirmed {
      border-left-color: #10b981;
    }

    .booking-card.status-pending {
      border-left-color: #f59e0b;
    }

    .booking-card.status-cancelled {
      border-left-color: #ef4444;
    }

    .booking-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
    }

    .booking-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 1rem;
    }

    .booking-header h4 {
      color: #1f2937;
      font-size: 1.125rem;
      font-weight: 600;
      margin: 0;
    }

    .status-badge {
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
    }

    .status-badge.status-confirmed {
      background: #d1fae5;
      color: #065f46;
    }

    .status-badge.status-pending {
      background: #fef3c7;
      color: #92400e;
    }

    .status-badge.status-cancelled {
      background: #fee2e2;
      color: #991b1b;
    }

    .booking-details {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }

    .detail-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .detail-label {
      color: #6b7280;
      font-size: 0.875rem;
    }

    .detail-value {
      color: #1f2937;
      font-weight: 500;
      font-size: 0.875rem;
    }

    .detail-value.price {
      color: #059669;
      font-weight: 700;
    }

    .booking-actions {
      display: flex;
      gap: 0.5rem;
    }

    .btn-danger {
      background: #dc2626;
      color: white;
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 6px;
      font-size: 0.875rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-danger:hover {
      background: #b91c1c;
      transform: translateY(-1px);
    }

    @media (max-width: 768px) {
      .dashboard-actions {
        grid-template-columns: 1fr;
      }
      
      .bookings-grid {
        grid-template-columns: 1fr;
      }
      
      .section-header {
        flex-direction: column;
        gap: 1rem;
        align-items: flex-start;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  bookings = signal<Booking[]>([]);
  loading = signal(true);
  showSuccessMessage = signal(false);
  
  currentUser = signal(this.authService.getCurrentUser());
  recentBookings = signal<Booking[]>([]);

  constructor(
    private bookingService: BookingService,
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Check for booking success message
    this.route.queryParams.subscribe(params => {
      if (params['bookingSuccess']) {
        this.showSuccessMessage.set(true);
        setTimeout(() => this.showSuccessMessage.set(false), 5000);
      }
    });
    
    this.loadBookings();
  }

  loadBookings(): void {
    this.bookingService.getUserBookings().subscribe({
      next: (bookings) => {
        this.bookings.set(bookings);
        this.recentBookings.set(bookings.slice(0, 3));
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading bookings:', error);
        this.loading.set(false);
      }
    });
  }

  browseRooms(): void {
    this.router.navigate(['/rooms']);
  }

  viewBookings(): void {
    this.router.navigate(['/bookings']);
  }

  cancelBooking(bookingId: string): void {
    if (confirm('Are you sure you want to cancel this booking?')) {
      this.bookingService.cancelBooking(bookingId).subscribe({
        next: () => {
          this.loadBookings();
        },
        error: (error) => {
          console.error('Error cancelling booking:', error);
        }
      });
    }
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'confirmed': return 'Confirmed';
      case 'pending': return 'Pending';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  }
}