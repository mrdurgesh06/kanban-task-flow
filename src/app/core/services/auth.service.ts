import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly USERS_KEY = 'tf_users';
  private readonly LOGGED_KEY = 'tf_logged_user';

  currentUser = signal<User | null>(this.getLoggedUser());

  constructor(private router: Router) {}

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  }

  private getUsers(): User[] {
    const raw = localStorage.getItem(this.USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  }

  private saveUsers(users: User[]): void {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  }

  private getLoggedUser(): User | null {
    const raw = localStorage.getItem(this.LOGGED_KEY);
    return raw ? JSON.parse(raw) : null;
  }

  signup(name: string, email: string, password: string): { success: boolean; error?: string } {
    const users = this.getUsers();
    if (users.find(u => u.email === email)) {
      return { success: false, error: 'Email already registered.' };
    }
    const user: User = {
      id: this.generateId(),
      name,
      email,
      password,
      createdAt: new Date().toISOString()
    };
    users.push(user);
    this.saveUsers(users);
    return { success: true };
  }

  login(email: string, password: string): { success: boolean; error?: string } {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) {
      return { success: false, error: 'Invalid email or password.' };
    }
    localStorage.setItem(this.LOGGED_KEY, JSON.stringify(user));
    this.currentUser.set(user);
    return { success: true };
  }

  logout(): void {
    localStorage.removeItem(this.LOGGED_KEY);
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return this.currentUser() !== null;
  }
}
