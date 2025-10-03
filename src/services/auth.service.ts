import { Injectable, signal } from '@angular/core';
import { User, LoginRequest, RegisterRequest } from '../models/user.model';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  public isLoggedIn = signal(false);

  constructor() {
    // Check for stored user on service initialization
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      this.currentUserSubject.next(user);
      this.isLoggedIn.set(true);
    }
  }

  login(loginData: LoginRequest): Observable<User> {
    // Simulate API call
    return new Observable(observer => {
      setTimeout(() => {
        // Mock users for demo
        const mockUsers: User[] = [
          {
            id: '1',
            email: 'admin@hotel.com',
            firstName: 'Admin',
            lastName: 'User',
            role: 'admin',
            createdAt: new Date()
          },
          {
            id: '2',
            email: 'user@hotel.com',
            firstName: 'John',
            lastName: 'Doe',
            role: 'user',
            createdAt: new Date()
          }
        ];

        const user = mockUsers.find(u => u.email === loginData.email);
        if (user && loginData.password === 'password') {
          localStorage.setItem('currentUser', JSON.stringify(user));
          this.currentUserSubject.next(user);
          this.isLoggedIn.set(true);
          observer.next(user);
        } else {
          observer.error('Invalid email or password');
        }
        observer.complete();
      }, 1000);
    });
  }

  register(registerData: RegisterRequest): Observable<User> {
    // Simulate API call
    return new Observable(observer => {
      setTimeout(() => {
        const newUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          email: registerData.email,
          firstName: registerData.firstName,
          lastName: registerData.lastName,
          role: 'user',
          createdAt: new Date()
        };
        
        localStorage.setItem('currentUser', JSON.stringify(newUser));
        this.currentUserSubject.next(newUser);
        this.isLoggedIn.set(true);
        observer.next(newUser);
        observer.complete();
      }, 1000);
    });
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
    this.isLoggedIn.set(false);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isAdmin(): boolean {
    const user = this.getCurrentUser();
    return user?.role === 'admin';
  }
}