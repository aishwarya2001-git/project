import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { Room, CreateRoomRequest } from '../models/room.model';

@Injectable({
  providedIn: 'root'
})
export class RoomService {
  private roomsSubject = new BehaviorSubject<Room[]>([]);
  public rooms$ = this.roomsSubject.asObservable();

  constructor() {
    // Initialize with mock data
    const mockRooms: Room[] = [
      {
        id: '1',
        name: 'Deluxe Ocean View',
        type: 'Deluxe',
        description: 'Spacious room with stunning ocean views and modern amenities.',
        price: 299,
        capacity: 2,
        amenities: ['Ocean View', 'King Bed', 'WiFi', 'Mini Bar', 'Air Conditioning'],
        imageUrl: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg',
        available: true,
        createdAt: new Date()
      },
      {
        id: '2',
        name: 'Executive Suite',
        type: 'Suite',
        description: 'Luxurious suite with separate living area and premium amenities.',
        price: 499,
        capacity: 4,
        amenities: ['City View', 'King Bed', 'Living Room', 'WiFi', 'Kitchenette'],
        imageUrl: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg',
        available: true,
        createdAt: new Date()
      },
      {
        id: '3',
        name: 'Standard Twin Room',
        type: 'Standard',
        description: 'Comfortable room with twin beds, perfect for business travelers.',
        price: 149,
        capacity: 2,
        amenities: ['Twin Beds', 'WiFi', 'Work Desk', 'Air Conditioning'],
        imageUrl: 'https://images.pexels.com/photos/271618/pexels-photo-271618.jpeg',
        available: true,
        createdAt: new Date()
      },
      {
        id: '4',
        name: 'Family Room',
        type: 'Family',
        description: 'Spacious room designed for families with children.',
        price: 259,
        capacity: 6,
        amenities: ['Double Bed', 'Sofa Bed', 'WiFi', 'Mini Fridge', 'Kids Area'],
        imageUrl: 'https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg',
        available: false,
        createdAt: new Date()
      }
    ];

    this.roomsSubject.next(mockRooms);
  }

  getRooms(): Observable<Room[]> {
    return this.rooms$;
  }

  getRoomById(id: string): Observable<Room | undefined> {
    const room = this.roomsSubject.value.find(r => r.id === id);
    return of(room);
  }

  createRoom(roomData: CreateRoomRequest): Observable<Room> {
    return new Observable(observer => {
      setTimeout(() => {
        const newRoom: Room = {
          id: Math.random().toString(36).substr(2, 9),
          ...roomData,
          available: true,
          createdAt: new Date()
        };
        
        const currentRooms = this.roomsSubject.value;
        this.roomsSubject.next([...currentRooms, newRoom]);
        observer.next(newRoom);
        observer.complete();
      }, 1000);
    });
  }

  updateRoom(id: string, roomData: Partial<Room>): Observable<Room> {
    return new Observable(observer => {
      setTimeout(() => {
        const currentRooms = this.roomsSubject.value;
        const roomIndex = currentRooms.findIndex(r => r.id === id);
        
        if (roomIndex !== -1) {
          const updatedRoom = { ...currentRooms[roomIndex], ...roomData };
          const updatedRooms = [...currentRooms];
          updatedRooms[roomIndex] = updatedRoom;
          this.roomsSubject.next(updatedRooms);
          observer.next(updatedRoom);
        } else {
          observer.error('Room not found');
        }
        observer.complete();
      }, 1000);
    });
  }

  deleteRoom(id: string): Observable<boolean> {
    return new Observable(observer => {
      setTimeout(() => {
        const currentRooms = this.roomsSubject.value;
        const updatedRooms = currentRooms.filter(r => r.id !== id);
        this.roomsSubject.next(updatedRooms);
        observer.next(true);
        observer.complete();
      }, 1000);
    });
  }
}