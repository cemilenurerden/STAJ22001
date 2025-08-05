import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { GlucoseService, GlucoseEntry } from '../service/glucose.service';
import { InsulinService, InsulinEntry } from '../service/insulin.service';

@Component({
  selector: 'app-logbook',
  templateUrl: './logbook.page.html',
  styleUrls: ['./logbook.page.scss'],
  standalone: false,
})
export class LogbookPage implements OnInit {
  glucoseEntries: GlucoseEntry[] = [];
  insulinEntries: InsulinEntry[] = [];
  allEntries: any[] = [];

  constructor(
    private navCtrl: NavController,
    private glucoseService: GlucoseService,
    private insulinService: InsulinService
  ) {}

  ionViewWillEnter() {
    this.loadEntries();
  }

  loadEntries() {
    this.glucoseEntries = this.glucoseService.getEntries();
    this.insulinEntries = this.insulinService.getEntries();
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

    this.allEntries = [...glucoseWithType, ...insulinWithType]
      .sort((a, b) => b.displayDate.getTime() - a.displayDate.getTime());
  }

  deleteEntry(index: number, type: string) {
    if (type === 'glucose') {
      this.glucoseService.deleteEntry(index);
    } else if (type === 'insulin') {
      this.insulinService.deleteEntry(index);
    }
    this.loadEntries();
  }

  ngOnInit() {}
}