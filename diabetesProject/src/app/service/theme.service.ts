import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { UserService } from './user.service';

export interface ThemeSettings {
  isDarkMode: boolean;
  fontSize: 'small' | 'medium' | 'large';
  colorTheme: 'blue' | 'green' | 'purple' | 'orange';
}

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private themeSettings = new BehaviorSubject<ThemeSettings>({
    isDarkMode: false,
    fontSize: 'medium',
    colorTheme: 'blue'
  });

  themeSettings$ = this.themeSettings.asObservable();

  constructor(private userService: UserService) {
    this.loadThemeSettings();
  }

  private loadThemeSettings() {
    const savedSettings = localStorage.getItem(this.getThemeKey());
    if (savedSettings) {
      const settings = JSON.parse(savedSettings);
      this.themeSettings.next(settings);
      this.applyTheme(settings);
    }
  }

  updateThemeSettings(settings: Partial<ThemeSettings>) {
    const currentSettings = this.themeSettings.value;
    const newSettings = { ...currentSettings, ...settings };
    
    this.themeSettings.next(newSettings);
    localStorage.setItem(this.getThemeKey(), JSON.stringify(newSettings));
    this.applyTheme(newSettings);
  }

  private applyTheme(settings: ThemeSettings) {
    // Dark mode uygulama
    document.body.classList.toggle('dark', settings.isDarkMode);
    
    // Font boyutu uygulama
    document.body.classList.remove('font-small', 'font-medium', 'font-large');
    document.body.classList.add(`font-${settings.fontSize}`);
    
    // Renk teması uygulama
    document.body.classList.remove('theme-blue', 'theme-green', 'theme-purple', 'theme-orange');
    document.body.classList.add(`theme-${settings.colorTheme}`);
  }

  getCurrentSettings(): ThemeSettings {
    return this.themeSettings.value;
  }

  private getThemeKey(): string {
    const userId = this.userService.getCurrentUserId();
    return `themeSettings_${userId}`;
  }
} 