import { db, User } from './database';

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
}

class AuthService {
  private currentUser: User | null = null;

  constructor() {
    // Load user from localStorage on initialization
    const userId = localStorage.getItem('currentUserId');
    if (userId) {
      this.currentUser = db.getUserById(userId) || null;
    }
  }

  signup(name: string, email: string, password: string, phone: string): { success: boolean; error?: string } {
    // Check if user already exists
    if (db.getUserByEmail(email)) {
      return { success: false, error: 'Email already registered' };
    }

    // Simple password encryption (in production, use proper hashing)
    const encryptedPassword = btoa(password);

    const user = db.createUser({
      name,
      email,
      phone,
      password: encryptedPassword,
    });

    this.currentUser = user;
    localStorage.setItem('currentUserId', user.id);

    return { success: true };
  }

  login(email: string, password: string): { success: boolean; error?: string } {
    const user = db.getUserByEmail(email);
    
    if (!user) {
      return { success: false, error: 'User not found' };
    }

    // Decrypt and verify password
    const decryptedPassword = atob(user.password);
    if (decryptedPassword !== password) {
      return { success: false, error: 'Invalid password' };
    }

    this.currentUser = user;
    localStorage.setItem('currentUserId', user.id);

    return { success: true };
  }

  logout(): void {
    this.currentUser = null;
    localStorage.removeItem('currentUserId');
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  isAuthenticated(): boolean {
    return this.currentUser !== null;
  }

  updateProfile(updates: Partial<User>): User | null {
    if (!this.currentUser) return null;

    const updated = db.updateUser(this.currentUser.id, updates);
    if (updated) {
      this.currentUser = updated;
    }
    return updated || null;
  }
}

export const authService = new AuthService();
