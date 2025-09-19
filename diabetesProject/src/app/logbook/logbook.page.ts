import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { GlucoseService, GlucoseEntry } from '../service/glucose.service';
import { InsulinService, InsulinEntry } from '../service/insulin.service';
import { FoodService, FoodEntry } from '../service/food.service';
import { ActivityService, ActivityEntry } from '../service/activity.service';

@Component({
  selector: 'app-logbook',
  templateUrl: './logbook.page.html',
  styleUrls: ['./logbook.page.scss'],
  standalone: false,
})
export class LogbookPage implements OnInit {
  glucoseEntries: GlucoseEntry[] = [];
  insulinEntries: InsulinEntry[] = [];
  foodEntries: FoodEntry[] = [];
  activityEntries: ActivityEntry[] = [];
  allEntries: any[] = [];

  constructor(
    private navCtrl: NavController,
    private glucoseService: GlucoseService,
    private insulinService: InsulinService,
    private foodService: FoodService,
    private activityService: ActivityService
  ) {}

  ionViewWillEnter() {
    this.loadEntries();
  }

  loadEntries() {
    this.glucoseEntries = this.glucoseService.getEntries();
    this.insulinEntries = this.insulinService.getEntries();
    this.foodEntries = this.foodService.getEntries();
    this.activityEntries = this.activityService.getEntries();
    this.combineAndSortEntries();
  }

  combineAndSortEntries() {
    const glucoseWithType = this.glucoseEntries.map(entry => ({
      ...entry,
      type: 'glucose',
      displayDate: new Date(entry.createdAt)
    }));

    const insulinWithType = this.insulinEntries.map(entry => ({
      ...entry,
      type: 'insulin',
      displayDate: new Date(entry.createdAt)
    }));

    const foodWithType = this.foodEntries.map(entry => ({
      ...entry,
      type: 'food',
      displayDate: new Date(entry.createdAt)
    }));

    const activityWithType = this.activityEntries.map(entry => ({
      ...entry,
      type: 'activity',
      displayDate: new Date(entry.startedAt)
    }));

    this.allEntries = [...glucoseWithType, ...insulinWithType, ...foodWithType, ...activityWithType]
      .sort((a, b) => b.displayDate.getTime() - a.displayDate.getTime());
  }

  deleteEntry(index: number, type: string, entry?: any) {
    if (type === 'glucose') {
      this.glucoseService.deleteEntry(index);
    } else if (type === 'insulin') {
      this.insulinService.deleteEntry(index);
    } else if (type === 'food' && entry && entry.id) {
      this.foodService.deleteEntry(entry.id);
    } else if (type === 'activity' && entry && entry.id) {
      this.activityService.deleteEntry(entry.id);
    }
    this.loadEntries();
  }

  ngOnInit() {}
}