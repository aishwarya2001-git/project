import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingService } from '../../services/booking.service';
import { Booking } from '../../models/booking.model';

@Component({
  selector: 'app-booking-management',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Booking Management</h1>
        <div class="stats-summary">
          <div class="stat">
            <span class="stat-value">{{ totalBookings() }}</span>
            <span class="stat-label">Total</span>
          </div>
          <div class="stat">
            <span class="stat-value">{{ pendingBookings() }}</span>
            <span class="stat-label">Pending</span>
          </div>
          <div class="stat">
            <span class="stat-value">{{ confirmedBookings() }}</span>
            <span class="stat-label">Confirmed</span>
          </div>
        </div>
      </div>

      @if (loading()) {
        <div class="loading-container">
          <div class="loading-spinner-large"></div>
          <p>Loading bookings...</p>
        </div>
      } @else if (bookings().length === 0) {
        <div class="empty-state">
          <div class="empty-icon">📅</div>
          <h3>No bookings found</h3>
          <p>Bookings will appear here as customers make reservations</p>
        </div>
      } @else {
        <div class="bookings-container">
          @for (booking of bookings(); track booking.id) {
            <div class="booking-card" [class]="'status-' + booking.status">
              <div class="booking-header">
                <div class="booking-id">
                  <span class="id-label">Booking ID</span>
                  <span class="id-value">#{{ booking.id.slice(-8).toUpperCase() }}</span>
                </div>
                <div class="booking-status">
                  <span class="status-badge" [class]="'status-' + booking.status">
                    {{ getStatusText(booking.status) }}
                  </span>
                </div>
              </div>

              <div class="booking-content">
                <div class="guest-info">
                  <h3>{{ booking.user?.firstName }} {{ booking.user?.lastName }}</h3>
                  <p class="guest-email">{{ booking.user?.email }}</p>
                </div>

                <div class="booking-details">
                  <div class="detail-section">
                    <h4>Room Details</h4>
                    <p><strong>Room:</strong> {{ booking.room?.name || 'Room #' + booking.roomId }}</p>
                    <p><strong>Type:</strong> {{ booking.room?.type || 'N/A' }}</p>
                  </div>

                  <div class="detail-section">
                    <h4>Stay Details</h4>
                    <p><strong>Check-in:</strong> {{ formatDate(booking.checkIn) }}</p>
                    <p><strong>Check-out:</strong> {{ formatDate(booking.checkOut) }}</p>
                    <p><strong>Guests:</strong> {{ booking.guests }}</p>
                    <p><strong>Nights:</strong> {{ calculateNights(booking) }}</p>
                  </div>

                  <div class="detail-section">
                    <h4>Payment</h4>
                    <p class="total-price"><strong>Total: \${{ booking.totalPrice }}</strong></p>
                    <p class="booking-date">Booked on {{ formatDate(booking.createdAt) }}</p>
                  </div>
                </div>

                @if (booking.status === 'pending') {
                  <div class="booking-actions">
                    <button (click)="confirmBooking(booking.id)" class="btn-confirm">
                      ✓ Confirm
                    </button>
                    <button (click)="cancelBooking(booking.id)" class="btn-cancel">
                      ✗ Cancel
                    </button>
                  </div>
                } @else if (booking.status === 'confirmed') {
                  <div class="booking-actions">
                    <button (click)="cancelBooking(booking.id)" class="btn-cancel">
                      Cancel Booking
                    </button>
                  </div>
                }
              </div>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .page-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem 1rem;
      min-height: calc(100vh - 70px);
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 3rem;
      flex-wrap: wrap;
      gap: 2rem;
    }

    .page-header h1 {
      color: #1f2937;
      font-size: 2rem;
      font-weight: 700;
      margin: 0;
    }

    .stats-summary {
      display: flex;
      gap: 2rem;
    }

    .stat {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 1rem;
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
      min-width: 80px;
    }

    .stat-value {
      font-size: 1.5rem;
      font-weight: 700;
      color: #1f2937;
    }

    .stat-label {
      font-size: 0.75rem;
      color: #6b7280;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 4rem;
    }

    .loading-spinner-large {
      width: 40px;
      height: 40px;
      border: 4px solid #f3f4f6;
      border-top: 4px solid #2563eb;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin-bottom: 1rem;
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
      margin: 0;
    }

    .bookings-container {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .booking-card {
      background: white;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      overflow: hidden;
      transition: all 0.3s ease;
      border-left: 4px solid #e5e7eb;
      animation: fadeInUp 0.6s ease-out;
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
      transform: translateY(-2px);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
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

    .booking-header {
      background: #f8fafc;
      padding: 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid #e5e7eb;
    }

    .booking-id {
      display: flex;
      flex-direction: column;
    }

    .id-label {
      font-size: 0.75rem;
      color: #6b7280;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .id-value {
      font-size: 1rem;
      font-weight: 700;
      color: #1f2937;
      font-family: monospace;
    }

    .status-badge {
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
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

    .booking-content {
      padding: 2rem;
    }

    .guest-info {
      margin-bottom: 2rem;
    }

    .guest-info h3 {
      color: #1f2937;
      font-size: 1.25rem;
      font-weight: 700;
      margin: 0 0 0.5rem 0;
    }

    .guest-email {
      color: #6b7280;
      margin: 0;
    }

    .booking-details {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 2rem;
      margin-bottom: 2rem;
    }

    .detail-section h4 {
      color: #1f2937;
      font-size: 0.875rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin: 0 0 1rem 0;
      padding-bottom: 0.5rem;
      border-bottom: 2px solid #e5e7eb;
    }

    .detail-section p {
      margin: 0.5rem 0;
      color: #374151;
      font-size: 0.875rem;
      line-height: 1.5;
    }

    .total-price {
      font-size: 1.125rem !important;
      color: #059669 !important;
      font-weight: 700 !important;
    }

    .booking-date {
      color: #6b7280 !important;
      font-size: 0.75rem !important;
    }

    .booking-actions {
      display: flex;
      gap: 1rem;
      padding-top: 1.5rem;
      border-top: 1px solid #f3f4f6;
    }

    .btn-confirm, .btn-cancel {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .btn-confirm {
      background: linear-gradient(135deg, #10b981, #059669);
      color: white;
    }

    .btn-confirm:hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 20px rgba(16, 185, 129, 0.3);
    }

    .btn-cancel {
      background: #dc2626;
      color: white;
    }

    .btn-cancel:hover {
      background: #b91c1c;
      transform: translateY(-1px);
      box-shadow: 0 6px 20px rgba(220, 38, 38, 0.3);
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    @media (max-width: 768px) {
      .page-header {
        flex-direction: column;
        align-items: flex-start;
      }
      
      .stats-summary {
        width: 100%;
        justify-content: space-around;
      }
      
      .booking-header {
        flex-direction: column;
        gap: 1rem;
        align-items: flex-start;
      }
      
      .booking-details {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }
      
      .booking-actions {
        flex-direction: column;
      }
    }
  `]
})
export class BookingManagementComponent implements OnInit {
  bookings = signal<Booking[]>([]);
  loading = signal(true);
  
  totalBookings = signal(0);
  pendingBookings = signal(0);
  confirmedBookings = signal(0);

  constructor(private bookingService: BookingService) {}

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.bookingService.getBookings().subscribe({
      next: (bookings) => {
        this.bookings.set(bookings);
        this.updateStats(bookings);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading bookings:', error);
        this.loading.set(false);
      }
    });
  }

  updateStats(bookings: Booking[]): void {
    this.totalBookings.set(bookings.length);
    this.pendingBookings.set(bookings.filter(b => b.status === 'pending').length);
    this.confirmedBookings.set(bookings.filter(b => b.status === 'confirmed').length);
  }

  confirmBooking(bookingId: string): void {
    if (confirm('Are you sure you want to confirm this booking?')) {
      this.bookingService.updateBookingStatus(bookingId, 'confirmed').subscribe({
        next: () => {
          this.loadBookings();
        },
        error: (error) => {
          console.error('Error confirming booking:', error);
        }
      });
    }
  }

  cancelBooking(bookingId: string): void {
    if (confirm('Are you sure you want to cancel this booking?')) {
      this.bookingService.updateBookingStatus(bookingId, 'cancelled').subscribe({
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
      month: 'long',
      day: 'numeric'
    });
  }

  calculateNights(booking: Booking): number {
    const checkIn = new Date(booking.checkIn);
    const checkOut = new Date(booking.checkOut);
    const diffTime = checkOut.getTime() - checkIn.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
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