import { Injectable } from '@angular/core';
import { UserService } from './user.service';

export interface InsulinEntry {
  userId?: string;
  rapidInsulin?: string;
  rapidDose?: number;
  rapidRegion?: string;
  rapidMealTiming?: string;
  shortInsulin?: string;
  shortDose?: number;
  shortRegion?: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class InsulinService {
  private storageKey = 'insulin_entries';
  constructor(private userService: UserService) {}

  saveEntry(entry: InsulinEntry): void {
    const stored = localStorage.getItem(this.storageKey);
    const entries: InsulinEntry[] = stored ? JSON.parse(stored) : [];
    const userId = this.userService.getCurrentUserId();
    entries.push({ ...entry, userId });
    localStorage.setItem(this.storageKey, JSON.stringify(entries));
  }

  getEntries(): InsulinEntry[] {
    const stored = localStorage.getItem(this.storageKey);
    const all: InsulinEntry[] = stored ? JSON.parse(stored) : [];
    const userId = this.userService.getCurrentUserId();
    return all.filter(e => e.userId === userId);
  }

  deleteEntry(index: number): void {
    const entries = this.getEntries();
    entries.splice(index, 1);
    localStorage.setItem(this.storageKey, JSON.stringify(entries));
  }
}