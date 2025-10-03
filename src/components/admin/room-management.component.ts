import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RoomService } from '../../services/room.service';
import { Room, CreateRoomRequest } from '../../models/room.model';

@Component({
  selector: 'app-room-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Room Management</h1>
        <button (click)="openAddModal()" class="btn-primary">
          <span class="icon">➕</span>
          Add New Room
        </button>
      </div>

      @if (loading()) {
        <div class="loading-container">
          <div class="loading-spinner-large"></div>
          <p>Loading rooms...</p>
        </div>
      } @else {
        <div class="rooms-grid">
          @for (room of rooms(); track room.id) {
            <div class="room-card">
              <div class="room-image">
                <img [src]="room.imageUrl" [alt]="room.name" />
                <div class="room-status" [class.available]="room.available" [class.unavailable]="!room.available">
                  {{ room.available ? 'Available' : 'Unavailable' }}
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
                  <div class="amenities-list">
                    @for (amenity of room.amenities; track amenity) {
                      <span class="amenity-tag">{{ amenity }}</span>
                    }
                  </div>
                </div>
                
                <div class="room-actions">
                  <button (click)="editRoom(room)" class="btn-secondary">
                    Edit
                  </button>
                  <button (click)="toggleAvailability(room)" class="btn-warning">
                    {{ room.available ? 'Disable' : 'Enable' }}
                  </button>
                  <button (click)="deleteRoom(room)" class="btn-danger">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          }
        </div>
      }

      <!-- Add/Edit Room Modal -->
      @if (showModal()) {
        <div class="modal-overlay" (click)="closeModal()">
          <div class="modal-content" (click)="$event.stopPropagation()">
            <div class="modal-header">
              <h2>{{ isEditing() ? 'Edit Room' : 'Add New Room' }}</h2>
              <button (click)="closeModal()" class="modal-close">&times;</button>
            </div>
            
            <form (ngSubmit)="onSubmit()" class="room-form">
              @if (error()) {
                <div class="error-message">{{ error() }}</div>
              }
              
              <div class="form-row">
                <div class="form-group">
                  <label for="name">Room Name</label>
                  <input
                    type="text"
                    id="name"
                    [(ngModel)]="roomData.name"
                    name="name"
                    required
                    class="form-input"
                    placeholder="e.g., Deluxe Ocean View"
                  />
                </div>
                
                <div class="form-group">
                  <label for="type">Room Type</label>
                  <select
                    id="type"
                    [(ngModel)]="roomData.type"
                    name="type"
                    required
                    class="form-input"
                  >
                    <option value="">Select type</option>
                    <option value="Standard">Standard</option>
                    <option value="Deluxe">Deluxe</option>
                    <option value="Suite">Suite</option>
                    <option value="Family">Family</option>
                    <option value="Presidential">Presidential</option>
                  </select>
                </div>
              </div>
              
              <div class="form-group">
                <label for="description">Description</label>
                <textarea
                  id="description"
                  [(ngModel)]="roomData.description"
                  name="description"
                  required
                  class="form-input"
                  rows="3"
                  placeholder="Describe the room features and amenities..."
                ></textarea>
              </div>
              
              <div class="form-row">
                <div class="form-group">
                  <label for="price">Price per Night (\$)</label>
                  <input
                    type="number"
                    id="price"
                    [(ngModel)]="roomData.price"
                    name="price"
                    required
                    min="1"
                    class="form-input"
                    placeholder="299"
                  />
                </div>
                
                <div class="form-group">
                  <label for="capacity">Capacity (guests)</label>
                  <input
                    type="number"
                    id="capacity"
                    [(ngModel)]="roomData.capacity"
                    name="capacity"
                    required
                    min="1"
                    max="10"
                    class="form-input"
                    placeholder="2"
                  />
                </div>
              </div>
              
              <div class="form-group">
                <label for="imageUrl">Image URL</label>
                <input
                  type="url"
                  id="imageUrl"
                  [(ngModel)]="roomData.imageUrl"
                  name="imageUrl"
                  required
                  class="form-input"
                  placeholder="https://images.pexels.com/photos/..."
                />
              </div>
              
              <div class="form-group">
                <label for="amenities">Amenities (one per line)</label>
                <textarea
                  id="amenities"
                  [(ngModel)]="amenitiesText"
                  name="amenities"
                  class="form-input"
                  rows="4"
                  placeholder="King Bed&#10;Ocean View&#10;WiFi&#10;Mini Bar"
                ></textarea>
              </div>
              
              <div class="form-actions">
                <button type="button" (click)="closeModal()" class="btn-secondary">
                  Cancel
                </button>
                <button type="submit" [disabled]="submitting()" class="btn-primary">
                  @if (submitting()) {
                    <span class="loading-spinner"></span>
                    {{ isEditing() ? 'Updating...' : 'Adding...' }}
                  } @else {
                    {{ isEditing() ? 'Update Room' : 'Add Room' }}
                  }
                </button>
              </div>
            </form>
          </div>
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
      align-items: center;
      margin-bottom: 3rem;
    }

    .page-header h1 {
      color: #1f2937;
      font-size: 2rem;
      font-weight: 700;
    }

    .btn-primary {
      background: linear-gradient(135deg, #2563eb, #1d4ed8);
      color: white;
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

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 6px 20px rgba(37, 99, 235, 0.3);
    }

    .icon {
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

    .room-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
    }

    .room-image {
      position: relative;
      height: 200px;
      overflow: hidden;
    }

    .room-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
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
      font-size: 1.125rem;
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
      font-size: 0.875rem;
    }

    .room-details {
      display: flex;
      gap: 1.5rem;
      margin-bottom: 1rem;
    }

    .detail-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: #374151;
      font-weight: 500;
      font-size: 0.875rem;
    }

    .detail-icon {
      font-size: 1rem;
    }

    .room-amenities {
      margin-bottom: 1.5rem;
    }

    .amenities-list {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .amenity-tag {
      background: #f3f4f6;
      color: #374151;
      padding: 0.25rem 0.5rem;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 500;
    }

    .room-actions {
      display: flex;
      gap: 0.5rem;
    }

    .btn-secondary, .btn-warning, .btn-danger {
      flex: 1;
      padding: 0.5rem 0.75rem;
      border: none;
      border-radius: 6px;
      font-size: 0.875rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
    }

    .btn-secondary {
      background: #f3f4f6;
      color: #374151;
    }

    .btn-secondary:hover {
      background: #e5e7eb;
    }

    .btn-warning {
      background: #f59e0b;
      color: white;
    }

    .btn-warning:hover {
      background: #d97706;
    }

    .btn-danger {
      background: #dc2626;
      color: white;
    }

    .btn-danger:hover {
      background: #b91c1c;
    }

    .modal-overlay {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      animation: fadeIn 0.2s ease-out;
    }

    .modal-content {
      background: white;
      border-radius: 16px;
      width: 90%;
      max-width: 600px;
      max-height: 90vh;
      overflow-y: auto;
      animation: slideInUp 0.3s ease-out;
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 2rem 2rem 0 2rem;
      margin-bottom: 1.5rem;
    }

    .modal-header h2 {
      color: #1f2937;
      font-size: 1.5rem;
      font-weight: 700;
      margin: 0;
    }

    .modal-close {
      background: none;
      border: none;
      font-size: 2rem;
      color: #6b7280;
      cursor: pointer;
      padding: 0;
      line-height: 1;
    }

    .modal-close:hover {
      color: #374151;
    }

    .room-form {
      padding: 0 2rem 2rem 2rem;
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
      font-size: 0.875rem;
      transition: all 0.2s;
      background: #f9fafb;
    }

    .form-input:focus {
      outline: none;
      border-color: #2563eb;
      background: white;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    }

    .form-input textarea {
      resize: vertical;
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      margin-top: 1rem;
    }

    .form-actions button {
      flex: 1;
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }

    .loading-spinner {
      width: 16px;
      height: 16px;
      border: 2px solid transparent;
      border-top: 2px solid white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
    }

    .error-message {
      background: #fef2f2;
      color: #dc2626;
      padding: 0.75rem 1rem;
      border-radius: 8px;
      border: 1px solid #fecaca;
      font-size: 0.875rem;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    @keyframes slideInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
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

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }

    @media (max-width: 768px) {
      .page-header {
        flex-direction: column;
        gap: 1rem;
        align-items: flex-start;
      }
      
      .rooms-grid {
        grid-template-columns: 1fr;
      }
      
      .form-row {
        grid-template-columns: 1fr;
      }
      
      .room-actions {
        flex-direction: column;
      }
    }
  `]
})
export class RoomManagementComponent implements OnInit {
  rooms = signal<Room[]>([]);
  loading = signal(true);
  showModal = signal(false);
  isEditing = signal(false);
  submitting = signal(false);
  error = signal('');

  roomData: CreateRoomRequest = {
    name: '',
    type: '',
    description: '',
    price: 0,
    capacity: 1,
    amenities: [],
    imageUrl: ''
  };

  amenitiesText = '';
  editingRoomId = '';

  constructor(private roomService: RoomService) {}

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

  openAddModal(): void {
    this.resetForm();
    this.isEditing.set(false);
    this.showModal.set(true);
  }

  editRoom(room: Room): void {
    this.roomData = {
      name: room.name,
      type: room.type,
      description: room.description,
      price: room.price,
      capacity: room.capacity,
      amenities: [...room.amenities],
      imageUrl: room.imageUrl
    };
    this.amenitiesText = room.amenities.join('\n');
    this.editingRoomId = room.id;
    this.isEditing.set(true);
    this.showModal.set(true);
  }

  toggleAvailability(room: Room): void {
    const action = room.available ? 'disable' : 'enable';
    if (confirm(`Are you sure you want to ${action} this room?`)) {
      this.roomService.updateRoom(room.id, { available: !room.available }).subscribe({
        next: () => {
          this.loadRooms();
        },
        error: (error) => {
          console.error('Error updating room:', error);
        }
      });
    }
  }

  deleteRoom(room: Room): void {
    if (confirm(`Are you sure you want to delete "${room.name}"? This action cannot be undone.`)) {
      this.roomService.deleteRoom(room.id).subscribe({
        next: () => {
          this.loadRooms();
        },
        error: (error) => {
          console.error('Error deleting room:', error);
        }
      });
    }
  }

  closeModal(): void {
    this.showModal.set(false);
    this.resetForm();
  }

  resetForm(): void {
    this.roomData = {
      name: '',
      type: '',
      description: '',
      price: 0,
      capacity: 1,
      amenities: [],
      imageUrl: ''
    };
    this.amenitiesText = '';
    this.editingRoomId = '';
    this.error.set('');
  }

  onSubmit(): void {
    if (!this.roomData.name || !this.roomData.type || !this.roomData.description || 
        !this.roomData.price || !this.roomData.imageUrl) {
      this.error.set('Please fill in all required fields');
      return;
    }

    this.roomData.amenities = this.amenitiesText
      .split('\n')
      .map(a => a.trim())
      .filter(a => a.length > 0);

    this.submitting.set(true);
    this.error.set('');

    const operation = this.isEditing() 
      ? this.roomService.updateRoom(this.editingRoomId, this.roomData)
      : this.roomService.createRoom(this.roomData);

    operation.subscribe({
      next: () => {
        this.submitting.set(false);
        this.closeModal();
        this.loadRooms();
      },
      error: (error) => {
        this.submitting.set(false);
        this.error.set('Failed to save room. Please try again.');
      }
    });
  }
}