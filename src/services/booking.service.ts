import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Booking, CreateBookingRequest } from '../models/booking.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private bookingsSubject = new BehaviorSubject<Booking[]>([]);
  public bookings$ = this.bookingsSubject.asObservable();

  constructor(private authService: AuthService) {
    // Initialize with mock data
    const mockBookings: Booking[] = [
      {
        id: '1',
        userId: '2',
        roomId: '1',
        checkIn: new Date('2024-02-15'),
        checkOut: new Date('2024-02-18'),
        guests: 2,
        totalPrice: 897,
        status: 'confirmed',
        createdAt: new Date(),
        user: { firstName: 'John', lastName: 'Doe', email: 'user@hotel.com' },
        room: { name: 'Deluxe Ocean View', type: 'Deluxe' }
      },
      {
        id: '2',
        userId: '2',
        roomId: '3',
        checkIn: new Date('2024-03-01'),
        checkOut: new Date('2024-03-03'),
        guests: 1,
        totalPrice: 298,
        status: 'pending',
        createdAt: new Date(),
        user: { firstName: 'John', lastName: 'Doe', email: 'user@hotel.com' },
        room: { name: 'Standard Twin Room', type: 'Standard' }
      }
    ];

    this.bookingsSubject.next(mockBookings);
  }

  getBookings(): Observable<Booking[]> {
    return this.bookings$;
  }

  getUserBookings(): Observable<Booking[]> {
    const currentUser = this.authService.getCurrentUser();
    return new Observable(observer => {
      const userBookings = this.bookingsSubject.value.filter(b => b.userId === currentUser?.id);
      observer.next(userBookings);
      observer.complete();
    });
  }

  createBooking(bookingData: CreateBookingRequest): Observable<Booking> {
    return new Observable(observer => {
      setTimeout(() => {
        const currentUser = this.authService.getCurrentUser();
        if (!currentUser) {
          observer.error('User not authenticated');
          return;
        }

        const checkIn = new Date(bookingData.checkIn);
        const checkOut = new Date(bookingData.checkOut);
        const nights = Math.ceil((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24));
        
        const newBooking: Booking = {
          id: Math.random().toString(36).substr(2, 9),
          userId: currentUser.id,
          roomId: bookingData.roomId,
          checkIn,
          checkOut,
          guests: bookingData.guests,
          totalPrice: nights * 299, // Mock price calculation
          status: 'pending',
          createdAt: new Date(),
          user: {
            firstName: currentUser.firstName,
            lastName: currentUser.lastName,
            email: currentUser.email
          }
        };
        
        const currentBookings = this.bookingsSubject.value;
        this.bookingsSubject.next([...currentBookings, newBooking]);
        observer.next(newBooking);
        observer.complete();
      }, 1000);
    });
  }

  updateBookingStatus(id: string, status: Booking['status']): Observable<Booking> {
    return new Observable(observer => {
      setTimeout(() => {
        const currentBookings = this.bookingsSubject.value;
        const bookingIndex = currentBookings.findIndex(b => b.id === id);
        
        if (bookingIndex !== -1) {
          const updatedBooking = { ...currentBookings[bookingIndex], status };
          const updatedBookings = [...currentBookings];
          updatedBookings[bookingIndex] = updatedBooking;
          this.bookingsSubject.next(updatedBookings);
          observer.next(updatedBooking);
        } else {
          observer.error('Booking not found');
        }
        observer.complete();
      }, 1000);
    });
  }

  cancelBooking(id: string): Observable<boolean> {
    return this.updateBookingStatus(id, 'cancelled').pipe() as Observable<any>;
  }
}