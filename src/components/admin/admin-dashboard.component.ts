import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { BookingService } from '../../services/booking.service';
import { RoomService } from '../../services/room.service';
import { Booking } from '../../models/booking.model';
import { Room } from '../../models/room.model';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Manage your hotel's rooms and bookings</p>
      </div>

      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">🏨</div>
          <div class="stat-content">
            <h3>{{ totalRooms() }}</h3>
            <p>Total Rooms</p>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">📅</div>
          <div class="stat-content">
            <h3>{{ totalBookings() }}</h3>
            <p>Total Bookings</p>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">⏳</div>
          <div class="stat-content">
            <h3>{{ pendingBookings() }}</h3>
            <p>Pending Bookings</p>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">💰</div>
          <div class="stat-content">
            <h3>\${{ totalRevenue() }}</h3>
            <p>Total Revenue</p>
          </div>
        </div>
      </div>

      <div class="admin-actions">
        <button (click)="manageRooms()" class="action-card">
          <div class="action-icon">🏨</div>
          <h3>Manage Rooms</h3>
          <p>Add, edit, and delete hotel rooms</p>
        </button>
        
        <button (click)="manageBookings()" class="action-card">
          <div class="action-icon">📋</div>
          <h3>Manage Bookings</h3>
          <p>View and update booking status</p>
        </button>
      </div>

      <div class="recent-section">
        <div class="section-header">
          <h2>Recent Bookings</h2>
          <button (click)="manageBookings()" class="link-btn">View All</button>
        </div>

        @if (loading()) {
          <div class="loading-container">
            <div class="loading-spinner"></div>
            <p>Loading recent bookings...</p>
          </div>
        } @else if (recentBookings().length === 0) {
          <div class="empty-state">
            <div class="empty-icon">📅</div>
            <h3>No recent bookings</h3>
            <p>New bookings will appear here</p>
          </div>
        } @else {
          <div class="bookings-table">
            <div class="table-header">
              <div class="table-cell">Guest</div>
              <div class="table-cell">Room</div>
              <div class="table-cell">Check-in</div>
              <div class="table-cell">Check-out</div>
              <div class="table-cell">Status</div>
              <div class="table-cell">Total</div>
            </div>
            
            @for (booking of recentBookings(); track booking.id) {
              <div class="table-row">
                <div class="table-cell">
                  <div class="guest-info">
                    <strong>{{ booking.user?.firstName }} {{ booking.user?.lastName }}</strong>
                    <small>{{ booking.user?.email }}</small>
                  </div>
                </div>
                <div class="table-cell">{{ booking.room?.name || 'Room #' + booking.roomId }}</div>
                <div class="table-cell">{{ formatDate(booking.checkIn) }}</div>
                <div class="table-cell">{{ formatDate(booking.checkOut) }}</div>
                <div class="table-cell">
                  <span class="status-badge" [class]="'status-' + booking.status">
                    {{ getStatusText(booking.status) }}
                  </span>
                </div>
                <div class="table-cell">\${{ booking.totalPrice }}</div>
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

    .admin-header {
      text-align: center;
      margin-bottom: 3rem;
    }

    .admin-header h1 {
      color: #1f2937;
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
    }

    .admin-header p {
      color: #6b7280;
      font-size: 1.125rem;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1.5rem;
      margin-bottom: 3rem;
    }

    .stat-card {
      background: white;
      border-radius: 16px;
      padding: 1.5rem;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      display: flex;
      align-items: center;
      gap: 1rem;
      animation: fadeInUp 0.6s ease-out;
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

    .stat-icon {
      font-size: 2.5rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      background-clip: text;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .stat-content h3 {
      color: #1f2937;
      font-size: 2rem;
      font-weight: 700;
      margin: 0 0 0.25rem 0;
    }

    .stat-content p {
      color: #6b7280;
      margin: 0;
      font-weight: 500;
    }

    .admin-actions {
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

    .recent-section {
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
      margin: 0;
    }

    .bookings-table {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    }

    .table-header {
      display: grid;
      grid-template-columns: 2fr 1.5fr 1fr 1fr 1fr 1fr;
      background: #f8fafc;
      padding: 1rem;
      font-weight: 600;
      color: #374151;
      border-bottom: 1px solid #e5e7eb;
    }

    .table-row {
      display: grid;
      grid-template-columns: 2fr 1.5fr 1fr 1fr 1fr 1fr;
      padding: 1rem;
      border-bottom: 1px solid #f3f4f6;
      transition: background-color 0.2s;
    }

    .table-row:hover {
      background: #f9fafb;
    }

    .table-row:last-child {
      border-bottom: none;
    }

    .table-cell {
      display: flex;
      align-items: center;
      color: #374151;
      font-size: 0.875rem;
    }

    .guest-info {
      display: flex;
      flex-direction: column;
    }

    .guest-info strong {
      color: #1f2937;
      font-weight: 600;
    }

    .guest-info small {
      color: #6b7280;
      font-size: 0.75rem;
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

    @media (max-width: 768px) {
      .stats-grid {
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      }
      
      .admin-actions {
        grid-template-columns: 1fr;
      }
      
      .table-header, .table-row {
        grid-template-columns: 1fr;
        gap: 0.5rem;
      }
      
      .table-cell {
        padding: 0.25rem 0;
      }
      
      .section-header {
        flex-direction: column;
        gap: 1rem;
        align-items: flex-start;
      }
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  bookings = signal<Booking[]>([]);
  rooms = signal<Room[]>([]);
  loading = signal(true);
  
  recentBookings = computed(() => this.bookings().slice(0, 5));
  totalRooms = computed(() => this.rooms().length);
  totalBookings = computed(() => this.bookings().length);
  pendingBookings = computed(() => this.bookings().filter(b => b.status === 'pending').length);
  totalRevenue = computed(() => 
    this.bookings()
      .filter(b => b.status === 'confirmed')
      .reduce((sum, b) => sum + b.totalPrice, 0)
  );

  constructor(
    private bookingService: BookingService,
    private roomService: RoomService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    Promise.all([
      this.bookingService.getBookings().toPromise(),
      this.roomService.getRooms().toPromise()
    ]).then(([bookings, rooms]) => {
      this.bookings.set(bookings || []);
      this.rooms.set(rooms || []);
      this.loading.set(false);
    }).catch(error => {
      console.error('Error loading data:', error);
      this.loading.set(false);
    });
  }

  manageRooms(): void {
    this.router.navigate(['/admin/rooms']);
  }

  manageBookings(): void {
    this.router.navigate(['/admin/bookings']);
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('en-US', {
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