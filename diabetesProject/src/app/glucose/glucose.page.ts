import { Component, OnInit } from '@angular/core';
import { NavController, ToastController } from '@ionic/angular';
import { GlucoseService, GlucoseEntry } from '../service/glucose.service';

@Component({
  selector: 'app-glucose',
  templateUrl: './glucose.page.html',
  styleUrls: ['./glucose.page.scss'],
  standalone: false,
})
export class GlucosePage implements OnInit {
  glucose!: number;
  mealType: string = '';
  selectedMood: string | null = null;

  moods = [
    { label: 'Happy', value: 'happy', image: 'assets/icon/laugh.png' },
    { label: 'Sad', value: 'sad', image: 'assets/icon/frown.png' },
    { label: 'Angry', value: 'angry', image: 'assets/icon/angry.png' },
    { label: 'Stress', value: 'stress', image: 'assets/icon/stress.png' },
    { label: 'Neutral', value: 'neutral', image: 'assets/icon/neutral.png' }
  ];

  constructor(
    private navCtrl: NavController,
    private glucoseService: GlucoseService,
    private toastController: ToastController
  ) {}

  selectMood(value: string) {
    this.selectedMood = value;
  }

  async saveGlucose() {
    if (!this.glucose || this.glucose < 40 || this.glucose > 500) {
      const toast = await this.toastController.create({
        message: 'Geçerli bir kan şekeri değeri girin (40-500 mg/dL).',
        duration: 2000,
        color: 'danger'
      });
      toast.present();
      return;
    }

    const entry: GlucoseEntry = {
      glucose: this.glucose,
      mealType: this.mealType,
      mood: this.selectedMood,
      createdAt: new Date().toISOString()
    };

    this.glucoseService.saveEntry(entry);
    this.navCtrl.navigateRoot('/logbook');
  }

  ngOnInit() {}

  goHome() {
    this.navCtrl.navigateRoot('/tabs/home');
  }
}