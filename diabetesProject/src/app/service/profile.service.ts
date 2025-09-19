import { Injectable } from '@angular/core';
import { UserService } from './user.service';

export interface ProfileSettings {
  weightKg: number; // user weight for calorie calc
}

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private keyBase = 'profile_settings';
  constructor(private userService: UserService) {}

  get(): ProfileSettings {
    const key = this.key();
    const stored = localStorage.getItem(key);
    if (stored) return JSON.parse(stored);
    const def: ProfileSettings = { weightKg: 70 };
    localStorage.setItem(key, JSON.stringify(def));
    return def;
  }

  update(partial: Partial<ProfileSettings>) {
    const cur = this.get();
    const next = { ...cur, ...partial };
    localStorage.setItem(this.key(), JSON.stringify(next));
  }

  private key(): string {
    return `${this.keyBase}_${this.userService.getCurrentUserId()}`;
  }
}


