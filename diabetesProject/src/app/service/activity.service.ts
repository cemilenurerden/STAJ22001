import { Injectable } from '@angular/core';
import { UserService } from './user.service';

export type ActivityIntensity = 'low' | 'moderate' | 'high';

export interface ActivityEntry {
  id: string;
  userId?: string;
  type: 'walk' | 'run' | 'bike' | 'swim' | 'resistance' | 'yoga' | 'other';
  durationMin: number;
  distanceKm?: number;
  steps?: number;
  intensity: ActivityIntensity;
  calories?: number;
  startedAt: string; // ISO
  endedAt?: string;  // ISO
  sessionId?: string; // link window for glucose/food etc.
  relatedGlucoseIds?: string[]; // future use if ids added
  notes?: string;
  preGlucoseMgDl?: number;
  lastInsulinAt?: string; // ISO
  afterMeal?: boolean;
  mealName?: string;
  remindAfter1h?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ActivityService {
  private storageKey = 'activity_entries';
  constructor(private userService: UserService) {}

  saveEntry(entry: Omit<ActivityEntry, 'id' | 'userId'>): void {
    const entries = this.getAllRaw();
    const id = this.generateId();
    const userId = this.userService.getCurrentUserId();
    const withMeta: ActivityEntry = { ...entry, id, userId };
    entries.unshift(withMeta);
    localStorage.setItem(this.storageKey, JSON.stringify(entries));
  }

  getEntries(): ActivityEntry[] {
    const all = this.getAllRaw();
    const userId = this.userService.getCurrentUserId();
    return all.filter(e => e.userId === userId);
  }

  deleteEntry(id: string): void {
    const all = this.getAllRaw();
    const filtered = all.filter(e => e.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(filtered));
  }

  private getAllRaw(): ActivityEntry[] {
    const stored = localStorage.getItem(this.storageKey);
    return stored ? JSON.parse(stored) : [];
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
  }
}


