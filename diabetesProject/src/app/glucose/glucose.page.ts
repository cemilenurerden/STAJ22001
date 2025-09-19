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
  glucose: number = 100; // Default value in the middle of range
  mealType: string = '';
  selectedMood: string | null = null;

  // Range slider properties
  minGlucose: number = 55;
  maxGlucose: number = 400;
  step: number = 1;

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

  // Handle range slider changes
  onGlucoseRangeChange(event: any) {
    this.glucose = event.detail.value as number;
    console.log('Glucose value changed to:', this.glucose);
  }

  selectMood(value: string) {
    this.selectedMood = value;
  }

  // Yeni metod: Glikoz seviyesi sınıflandırması
  getGlucoseLevelClass(): string {
    if (!this.glucose) return 'normal';
    
    if (this.glucose < 70) return 'low';
    if (this.glucose >= 70 && this.glucose <= 140) return 'normal';
    return 'high';
  }

  // Yeni metod: Glikoz durumu metni
  getGlucoseStatusText(): string {
    if (!this.glucose) return 'Normal';
    
    if (this.glucose < 70) return 'Düşük';
    if (this.glucose >= 70 && this.glucose <= 140) return 'Normal';
    return 'Yüksek';
  }

  async saveGlucose() {
    if (!this.glucose || this.glucose < this.minGlucose || this.glucose > this.maxGlucose) {
      const toast = await this.toastController.create({
        message: `Geçerli bir kan şekeri değeri girin (${this.minGlucose}-${this.maxGlucose} mg/dL).`,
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