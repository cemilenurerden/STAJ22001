import { Injectable } from '@angular/core';

export interface InsulinEntry {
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

  saveEntry(entry: InsulinEntry): void {
    const stored = localStorage.getItem(this.storageKey);
    const entries: InsulinEntry[] = stored ? JSON.parse(stored) : [];
    entries.push(entry);
    localStorage.setItem(this.storageKey, JSON.stringify(entries));
  }

  getEntries(): InsulinEntry[] {
    const stored = localStorage.getItem(this.storageKey);
    return stored ? JSON.parse(stored) : [];
  }

  deleteEntry(index: number): void {
    const entries = this.getEntries();
    entries.splice(index, 1);
    localStorage.setItem(this.storageKey, JSON.stringify(entries));
  }
}