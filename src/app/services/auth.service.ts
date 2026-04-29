import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface User {
  nombre: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userSubject = new BehaviorSubject<User | null>(null);
  user$ = this.userSubject.asObservable();

  constructor() {
    const savedUser = localStorage.getItem('user_session');
    if (savedUser) {
      this.userSubject.next(JSON.parse(savedUser));
    }
  }

  register(userData: User) {
    const users = JSON.parse(localStorage.getItem('users_db') || '[]');
    users.push(userData);
    localStorage.setItem('users_db', JSON.stringify(users));
  }

  login(email: string, password?: string) {
    const users = JSON.parse(localStorage.getItem('users_db') || '[]');
    const user = users.find((u: any) => u.email === email) || { nombre: 'Usuario', email };
    
    localStorage.setItem('user_session', JSON.stringify(user));
    this.userSubject.next(user);
    return true;
  }

  logout() {
    localStorage.removeItem('user_session');
    this.userSubject.next(null);
  }
}
