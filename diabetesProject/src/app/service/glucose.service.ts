import { Injectable } from '@angular/core';

export interface GlucoseEntry {
  glucose: number;
  mealType: string;
  mood: string | null;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class GlucoseService {
  private storageKey = 'glucose_entries';

  saveEntry(entry: GlucoseEntry): void {
    const stored = localStorage.getItem(this.storageKey);
    const entries: GlucoseEntry[] = stored ? JSON.parse(stored) : [];
    entries.push(entry);
    localStorage.setItem(this.storageKey, JSON.stringify(entries));
  }
  getEntries(): GlucoseEntry[] {
    const stored = localStorage.getItem(this.storageKey);
    return stored ? JSON.parse(stored) : [];
  }

  deleteEntry(index: number): void {
    const entries = this.getEntries();
    entries.splice(index, 1);
    localStorage.setItem(this.storageKey, JSON.stringify(entries));
  }

}