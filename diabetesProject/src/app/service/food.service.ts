import { Injectable } from '@angular/core';
import { UserService } from './user.service';

export interface FoodEntry {
  userId?: string;
  id?: string;
  foodName: string;
  carbohydrates: number;
  calories?: number;
  protein?: number;
  fat?: number;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  portion: string;
  notes?: string;
  createdAt: string;
  imageUrl?: string;
}

export interface MealType {
  value: string;
  label: string;
  icon: string;
}

@Injectable({
  providedIn: 'root'
})
export class FoodService {
  private storageKey = 'food_entries';
  constructor(private userService: UserService) {}

  // Öğün türleri
  mealTypes: MealType[] = [
    { value: 'breakfast', label: 'Kahvaltı', icon: 'sunny-outline' },
    { value: 'lunch', label: 'Öğle Yemeği', icon: 'restaurant-outline' },
    { value: 'dinner', label: 'Akşam Yemeği', icon: 'moon-outline' },
    { value: 'snack', label: 'Ara Öğün', icon: 'cafe-outline' }
  ];

  // Sık kullanılan yemekler
  commonFoods = [
    { name: 'Ekmek (1 dilim)', carbs: 15, calories: 80 },
    { name: 'Pirinç (1 bardak)', carbs: 45, calories: 200 },
    { name: 'Makarna (1 bardak)', carbs: 40, calories: 200 },
    { name: 'Patates (1 orta)', carbs: 30, calories: 110 },
    { name: 'Elma (1 adet)', carbs: 25, calories: 95 },
    { name: 'Muz (1 adet)', carbs: 30, calories: 105 },
    { name: 'Süt (1 bardak)', carbs: 12, calories: 120 },
    { name: 'Yoğurt (1 bardak)', carbs: 15, calories: 150 }
  ];

  saveEntry(entry: FoodEntry): void {
    const entries = this.getEntries();
    entry.id = this.generateId();
    entry.createdAt = new Date().toISOString();
    const userId = this.userService.getCurrentUserId();
    entries.unshift({ ...entry, userId });
    localStorage.setItem(this.storageKey, JSON.stringify(entries));
  }

  getEntries(): FoodEntry[] {
    const stored = localStorage.getItem(this.storageKey);
    const all: FoodEntry[] = stored ? JSON.parse(stored) : [];
    const userId = this.userService.getCurrentUserId();
    return all.filter(e => e.userId === userId);
  }

  getEntriesByDate(date: Date): FoodEntry[] {
    const entries = this.getEntries();
    const targetDate = date.toDateString();
    return entries.filter(entry => 
      new Date(entry.createdAt).toDateString() === targetDate
    );
  }

  getTodayEntries(): FoodEntry[] {
    return this.getEntriesByDate(new Date());
  }

  deleteEntry(id: string): void {
    const entries = this.getEntries();
    const filtered = entries.filter(entry => entry.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(filtered));
  }

  updateEntry(updatedEntry: FoodEntry): void {
    const entries = this.getEntries();
    const index = entries.findIndex(entry => entry.id === updatedEntry.id);
    if (index !== -1) {
      entries[index] = updatedEntry;
      localStorage.setItem(this.storageKey, JSON.stringify(entries));
    }
  }

  getTotalCarbsToday(): number {
    const todayEntries = this.getTodayEntries();
    return todayEntries.reduce((total, entry) => total + entry.carbohydrates, 0);
  }

  getTotalCaloriesToday(): number {
    const todayEntries = this.getTodayEntries();
    return todayEntries.reduce((total, entry) => total + (entry.calories || 0), 0);
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  // Karbonhidrat hesaplama yardımcı fonksiyonu
  calculateCarbsFromCommonFood(foodName: string, portion: string): number {
    const commonFood = this.commonFoods.find(food => food.name === foodName);
    if (commonFood) {
      // Basit hesaplama - gerçek uygulamada daha karmaşık olabilir
      const portionMultiplier = this.getPortionMultiplier(portion);
      return Math.round(commonFood.carbs * portionMultiplier);
    }
    return 0;
  }

  private getPortionMultiplier(portion: string): number {
    const portionMap: { [key: string]: number } = {
      '0.5': 0.5,
      '1': 1,
      '1.5': 1.5,
      '2': 2,
      '3': 3
    };
    return portionMap[portion] || 1;
  }
} 