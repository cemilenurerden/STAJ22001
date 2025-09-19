import { Injectable } from '@angular/core';
import { UserService } from './user.service';

export interface GlucoseEntry {
  userId?: string;
  glucose: number;
  mealType: string;
  mood: string | null;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class GlucoseService {
  private storageKey = 'glucose_entries';
  constructor(private userService: UserService) {}

  saveEntry(entry: GlucoseEntry): void {
    const stored = localStorage.getItem(this.storageKey);
    const entries: GlucoseEntry[] = stored ? JSON.parse(stored) : [];
    const userId = this.userService.getCurrentUserId();
    entries.push({ ...entry, userId });
    localStorage.setItem(this.storageKey, JSON.stringify(entries));
  }
  getEntries(): GlucoseEntry[] {
    const stored = localStorage.getItem(this.storageKey);
    const all: GlucoseEntry[] = stored ? JSON.parse(stored) : [];
    const userId = this.userService.getCurrentUserId();
    return all.filter(e => e.userId === userId);
  }

  deleteEntry(index: number): void {
    const entries = this.getEntries();
    entries.splice(index, 1);
    localStorage.setItem(this.storageKey, JSON.stringify(entries));
  }

}