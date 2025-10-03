import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { RoomService } from '../../services/room.service';
import { BookingService } from '../../services/booking.service';
import { Room } from '../../models/room.model';
import { CreateBookingRequest } from '../../models/booking.model';

@Component({
  selector: 'app-booking-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      @if (loading()) {
        <div class="loading-container">
          <div class="loading-spinner-large"></div>
          <p>Loading room details...</p>
        </div>
      } @else if (room()) {
        <div class="booking-container">
          <div class="room-summary">
            <img [src]="room()!.imageUrl" [alt]="room()!.name" class="room-image" />
            <div class="room-details">
              <h2>{{ room()!.name }}</h2>
              <div class="room-type">{{ room()!.type }}</div>
              <p>{{ room()!.description }}</p>
              <div class="room-info">
                <span class="info-item">
                  <strong>Capacity:</strong> {{ room()!.capacity }} guests
                </span>
                <span class="info-item">
                  <strong>Price:</strong> \${{ room()!.price }}/night
                </span>
              </div>
            </div>
          </div>

          <div class="booking-form-card">
            <h3>Book This Room</h3>
            
            @if (error()) {
              <div class="error-message">{{ error() }}</div>
            }

            <form (ngSubmit)="onSubmit()" class="booking-form">
              <div class="form-row">
                <div class="form-group">
                  <label for="checkIn">Check-in Date</label>
                  <input
                    type="date"
                    id="checkIn"
                    [(ngModel)]="bookingData.checkIn"
                    name="checkIn"
                    required
                    class="form-input"
                    [min]="getTodayDate()"
                  />
                </div>
                
                <div class="form-group">
                  <label for="checkOut">Check-out Date</label>
                  <input
                    type="date"
                    id="checkOut"
                    [(ngModel)]="bookingData.checkOut"
                    name="checkOut"
                    required
                    class="form-input"
                    [min]="getMinCheckOutDate()"
                  />
                </div>
              </div>
              
              <div class="form-group">
                <label for="guests">Number of Guests</label>
                <select
                  id="guests"
                  [(ngModel)]="bookingData.guests"
                  name="guests"
                  required
                  class="form-input"
                >
                  <option value="">Select guests</option>
                  @for (i of getGuestOptions(); track i) {
                    <option [value]="i">{{ i }} {{ i === 1 ? 'guest' : 'guests' }}</option>
                  }
                </select>
              </div>
              
              @if (bookingData.checkIn && bookingData.checkOut) {
                <div class="booking-summary">
                  <h4>Booking Summary</h4>
                  <div class="summary-row">
                    <span>Room Rate:</span>
                    <span>\${{ room()!.price }}/night</span>
                  </div>
                  <div class="summary-row">
                    <span>Nights:</span>
                    <span>{{ calculateNights() }}</span>
                  </div>
                  <div class="summary-row total">
                    <span>Total:</span>
                    <span>\${{ calculateTotal() }}</span>
                  </div>
                </div>
              }
              
              <div class="form-actions">
                <button type="button" (click)="goBack()" class="btn-secondary">
                  Cancel
                </button>
                <button type="submit" [disabled]="submitting()" class="btn-primary">
                  @if (submitting()) {
                    <span class="loading-spinner"></span>
                    Booking...
                  } @else {
                    Confirm Booking
                  }
                </button>
              </div>
            </form>
          </div>
        </div>
      } @else {
        <div class="error-container">
          <h2>Room Not Found</h2>
          <p>The requested room could not be found.</p>
          <button (click)="goBack()" class="btn-primary">Go Back</button>
        </div>
      }
    </div>
  `,
  styles: [`
    .page-container {
      max-width: 1000px;
      margin: 0 auto;
      padding: 2rem 1rem;
      min-height: calc(100vh - 70px);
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

    .error-container {
      text-align: center;
      padding: 4rem;
    }

    .booking-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      align-items: start;
    }

    .room-summary {
      background: white;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      animation: fadeInLeft 0.6s ease-out;
    }

    @keyframes fadeInLeft {
      from {
        opacity: 0;
        transform: translateX(-30px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .room-image {
      width: 100%;
      height: 250px;
      object-fit: cover;
    }

    .room-details {
      padding: 1.5rem;
    }

    .room-details h2 {
      color: #1f2937;
      font-size: 1.5rem;
      font-weight: 700;
      margin: 0 0 0.5rem 0;
    }

    .room-type {
      background: #e0e7ff;
      color: #4f46e5;
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 600;
      display: inline-block;
      margin-bottom: 1rem;
    }

    .room-details p {
      color: #6b7280;
      line-height: 1.6;
      margin-bottom: 1rem;
    }

    .room-info {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .info-item {
      color: #374151;
      font-size: 0.875rem;
    }

    .booking-form-card {
      background: white;
      border-radius: 16px;
      padding: 2rem;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      animation: fadeInRight 0.6s ease-out;
    }

    @keyframes fadeInRight {
      from {
        opacity: 0;
        transform: translateX(30px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .booking-form-card h3 {
      color: #1f2937;
      font-size: 1.25rem;
      font-weight: 700;
      margin: 0 0 1.5rem 0;
    }

    .booking-form {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .form-group label {
      color: #374151;
      font-weight: 600;
      font-size: 0.875rem;
    }

    .form-input {
      padding: 0.75rem 1rem;
      border: 2px solid #e5e7eb;
      border-radius: 8px;
      font-size: 1rem;
      transition: all 0.2s;
      background: #f9fafb;
    }

    .form-input:focus {
      outline: none;
      border-color: #2563eb;
      background: white;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    }

    .booking-summary {
      background: #f8fafc;
      padding: 1.5rem;
      border-radius: 12px;
      border: 1px solid #e2e8f0;
    }

    .booking-summary h4 {
      color: #1f2937;
      font-size: 1rem;
      font-weight: 700;
      margin: 0 0 1rem 0;
    }

    .summary-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.5rem 0;
      color: #374151;
    }

    .summary-row.total {
      border-top: 1px solid #e2e8f0;
      margin-top: 0.5rem;
      padding-top: 1rem;
      font-weight: 700;
      color: #1f2937;
      font-size: 1.125rem;
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      margin-top: 1rem;
    }

    .btn-primary, .btn-secondary {
      flex: 1;
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
    }

    .btn-primary {
      background: linear-gradient(135deg, #2563eb, #1d4ed8);
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 6px 20px rgba(37, 99, 235, 0.3);
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }

    .btn-secondary {
      background: #f3f4f6;
      color: #374151;
      border: 2px solid #e5e7eb;
    }

    .btn-secondary:hover {
      background: #e5e7eb;
      transform: translateY(-1px);
    }

    .loading-spinner {
      width: 16px;
      height: 16px;
      border: 2px solid transparent;
      border-top: 2px solid white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    .error-message {
      background: #fef2f2;
      color: #dc2626;
      padding: 0.75rem 1rem;
      border-radius: 8px;
      border: 1px solid #fecaca;
      font-size: 0.875rem;
      margin-bottom: 1rem;
    }

    @media (max-width: 768px) {
      .booking-container {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }
      
      .form-row {
        grid-template-columns: 1fr;
      }
      
      .form-actions {
        flex-direction: column;
      }
    }
  `]
})
export class BookingFormComponent implements OnInit {
  room = signal<Room | null>(null);
  loading = signal(true);
  submitting = signal(false);
  error = signal('');

  bookingData: CreateBookingRequest = {
    roomId: '',
    checkIn: '',
    checkOut: '',
    guests: 1
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private roomService: RoomService,
    private bookingService: BookingService
  ) {}

  ngOnInit(): void {
    const roomId = this.route.snapshot.paramMap.get('id');
    if (roomId) {
      this.bookingData.roomId = roomId;
      this.loadRoom(roomId);
    }
  }

  loadRoom(roomId: string): void {
    this.roomService.getRoomById(roomId).subscribe({
      next: (room) => {
        if (room) {
          this.room.set(room);
        }
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading room:', error);
        this.loading.set(false);
      }
    });
  }

  getTodayDate(): string {
    return new Date().toISOString().split('T')[0];
  }

  getMinCheckOutDate(): string {
    if (!this.bookingData.checkIn) return this.getTodayDate();
    const checkIn = new Date(this.bookingData.checkIn);
    checkIn.setDate(checkIn.getDate() + 1);
    return checkIn.toISOString().split('T')[0];
  }

  getGuestOptions(): number[] {
    const maxCapacity = this.room()?.capacity || 6;
    return Array.from({ length: maxCapacity }, (_, i) => i + 1);
  }

  calculateNights(): number {
    if (!this.bookingData.checkIn || !this.bookingData.checkOut) return 0;
    const checkIn = new Date(this.bookingData.checkIn);
    const checkOut = new Date(this.bookingData.checkOut);
    const diffTime = checkOut.getTime() - checkIn.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  calculateTotal(): number {
    const nights = this.calculateNights();
    const roomPrice = this.room()?.price || 0;
    return nights * roomPrice;
  }

  onSubmit(): void {
    if (!this.bookingData.checkIn || !this.bookingData.checkOut || !this.bookingData.guests) {
      this.error.set('Please fill in all fields');
      return;
    }

    const checkIn = new Date(this.bookingData.checkIn);
    const checkOut = new Date(this.bookingData.checkOut);
    
    if (checkOut <= checkIn) {
      this.error.set('Check-out date must be after check-in date');
      return;
    }

    this.submitting.set(true);
    this.error.set('');

    this.bookingService.createBooking(this.bookingData).subscribe({
      next: (booking) => {
        this.submitting.set(false);
        this.router.navigate(['/dashboard'], { 
          queryParams: { bookingSuccess: true } 
        });
      },
      error: (error) => {
        this.submitting.set(false);
        this.error.set('Failed to create booking. Please try again.');
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/rooms']);
  }
}