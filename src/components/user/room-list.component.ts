import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RoomService } from '../../services/room.service';
import { Room } from '../../models/room.model';

@Component({
  selector: 'app-room-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Available Rooms</h1>
        <p>Choose from our selection of luxury accommodations</p>
      </div>

      @if (loading()) {
        <div class="loading-container">
          <div class="loading-spinner-large"></div>
          <p>Loading rooms...</p>
        </div>
      } @else {
        <div class="rooms-grid">
          @for (room of rooms(); track room.id) {
            <div class="room-card" [class.unavailable]="!room.available">
              <div class="room-image">
                <img [src]="room.imageUrl" [alt]="room.name" />
                <div class="room-status" [class.available]="room.available" [class.unavailable]="!room.available">
                  {{ room.available ? 'Available' : 'Booked' }}
                </div>
              </div>
              
              <div class="room-content">
                <div class="room-header">
                  <h3>{{ room.name }}</h3>
                  <div class="room-type">{{ room.type }}</div>
                </div>
                
                <p class="room-description">{{ room.description }}</p>
                
                <div class="room-details">
                  <div class="detail-item">
                    <span class="detail-icon">👥</span>
                    <span>{{ room.capacity }} guests</span>
                  </div>
                  <div class="detail-item">
                    <span class="detail-icon">💰</span>
                    <span>\${{ room.price }}/night</span>
                  </div>
                </div>
                
                <div class="room-amenities">
                  <h4>Amenities</h4>
                  <div class="amenities-list">
                    @for (amenity of room.amenities; track amenity) {
                      <span class="amenity-tag">{{ amenity }}</span>
                    }
                  </div>
                </div>
                
                <div class="room-actions">
                  @if (room.available) {
                    <button (click)="bookRoom(room)" class="btn-primary">
                      Book Now
                    </button>
                  } @else {
                    <button disabled class="btn-disabled">
                      Not Available
                    </button>
                  }
                </div>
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
      text-align: center;
      margin-bottom: 3rem;
    }

    .page-header h1 {
      color: #1f2937;
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
    }

    .page-header p {
      color: #6b7280;
      font-size: 1.125rem;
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

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    .rooms-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 2rem;
    }

    .room-card {
      background: white;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      transition: all 0.3s ease;
      animation: fadeInUp 0.6s ease-out;
    }

    .room-card:hover:not(.unavailable) {
      transform: translateY(-8px);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
    }

    .room-card.unavailable {
      opacity: 0.7;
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

    .room-image {
      position: relative;
      height: 220px;
      overflow: hidden;
    }

    .room-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s ease;
    }

    .room-card:hover .room-image img {
      transform: scale(1.05);
    }

    .room-status {
      position: absolute;
      top: 1rem;
      right: 1rem;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .room-status.available {
      background: #10b981;
      color: white;
    }

    .room-status.unavailable {
      background: #ef4444;
      color: white;
    }

    .room-content {
      padding: 1.5rem;
    }

    .room-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      margin-bottom: 1rem;
    }

    .room-header h3 {
      color: #1f2937;
      font-size: 1.25rem;
      font-weight: 700;
      margin: 0;
    }

    .room-type {
      background: #e0e7ff;
      color: #4f46e5;
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 600;
    }

    .room-description {
      color: #6b7280;
      line-height: 1.6;
      margin-bottom: 1rem;
    }

    .room-details {
      display: flex;
      gap: 1.5rem;
      margin-bottom: 1.5rem;
    }

    .detail-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: #374151;
      font-weight: 500;
    }

    .detail-icon {
      font-size: 1.125rem;
    }

    .room-amenities h4 {
      color: #1f2937;
      font-size: 0.875rem;
      font-weight: 600;
      margin: 0 0 0.5rem 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .amenities-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
    }

    .amenity-tag {
      background: #f3f4f6;
      color: #374151;
      padding: 0.25rem 0.75rem;
      border-radius: 16px;
      font-size: 0.75rem;
      font-weight: 500;
    }

    .room-actions {
      display: flex;
      gap: 0.75rem;
    }

    .btn-primary {
      flex: 1;
      background: linear-gradient(135deg, #2563eb, #1d4ed8);
      color: white;
      padding: 0.75rem 1.5rem;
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

    .btn-disabled {
      flex: 1;
      background: #9ca3af;
      color: white;
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: not-allowed;
    }

    @media (max-width: 768px) {
      .rooms-grid {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }
      
      .page-header h1 {
        font-size: 2rem;
      }
      
      .room-details {
        flex-direction: column;
        gap: 0.75rem;
      }
    }
  `]
})
export class RoomListComponent implements OnInit {
  rooms = signal<Room[]>([]);
  loading = signal(true);

  constructor(
    private roomService: RoomService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadRooms();
  }

  loadRooms(): void {
    this.roomService.getRooms().subscribe({
      next: (rooms) => {
        this.rooms.set(rooms);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading rooms:', error);
        this.loading.set(false);
      }
    });
  }

  bookRoom(room: Room): void {
    this.router.navigate(['/book', room.id]);
  }
}