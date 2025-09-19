import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly storageKey = 'currentUserId';

  getCurrentUserId(): string {
    let userId = localStorage.getItem(this.storageKey);
    if (!userId) {
      userId = this.generateId();
      localStorage.setItem(this.storageKey, userId);
    }
    return userId;
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  }
}


