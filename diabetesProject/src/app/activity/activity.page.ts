import { Component, OnInit } from '@angular/core';
import { ActivityService, ActivityEntry } from '../service/activity.service';
import { ProfileService } from '../service/profile.service';

@Component({
  selector: 'app-activity',
  templateUrl: './activity.page.html',
  styleUrls: ['./activity.page.scss'],
  standalone: false
})
export class ActivityPage implements OnInit {

  form: Partial<ActivityEntry> = {
    type: 'walk',
    durationMin: 20,
    intensity: 'moderate',
    startedAt: new Date().toISOString(),
    notes: ''
  };

  constructor(private activityService: ActivityService, private profileService: ProfileService) { }

  ngOnInit() {}

  save() {
    if (!this.form.durationMin || this.form.durationMin <= 0) return;
    const entry = {
      type: this.form.type || 'walk',
      durationMin: this.form.durationMin!,
      intensity: this.form.intensity || 'moderate',
      startedAt: this.form.startedAt || new Date().toISOString(),
      calories: this.estimatedCalories,
      notes: undefined,
      preGlucoseMgDl: this.form.preGlucoseMgDl,
      lastInsulinAt: this.form.lastInsulinAt,
      afterMeal: this.form.afterMeal,
      mealName: this.form.mealName,
      remindAfter1h: this.form.remindAfter1h,
    };
    this.activityService.saveEntry(entry);
  }

  get estimatedCalories(): number {
    const weight = this.profileService.get().weightKg || 70;
    const met = this.getMetValue(this.form.intensity || 'moderate', this.form.type || 'walk');
    const hours = (this.form.durationMin || 0) / 60;
    return Math.round(met * weight * hours);
  }

  private getMetValue(intensity: ActivityEntry['intensity'], type: string): number {
    const base: Record<string, { low: number; moderate: number; high: number }> = {
      walk: { low: 3.0, moderate: 3.8, high: 4.3 },
      run: { low: 7.0, moderate: 8.0, high: 9.0 },
      bike: { low: 4.0, moderate: 5.0, high: 6.0 },
      swim: { low: 6.0, moderate: 7.0, high: 8.0 },
      yoga: { low: 2.5, moderate: 3.0, high: 3.5 },
      resistance: { low: 3.5, moderate: 5.0, high: 6.0 },
      other: { low: 3.0, moderate: 4.0, high: 5.0 },
    };
    const k = (base as any)[type] || (base as any)['other'];
    return k[intensity];
  }

  get weightKg(): number {
    return this.profileService.get().weightKg;
  }

  set weightKg(v: number) {
    if (!v || v <= 0) return;
    this.profileService.update({ weightKg: v });
  }

  saveWeight() {
    const v = this.weightKg;
    if (!v || v <= 0) return;
    this.profileService.update({ weightKg: v });
  }

  get lowGlucoseRisk(): boolean {
    return !!this.form.preGlucoseMgDl && this.form.preGlucoseMgDl! < 90;
  }

}
