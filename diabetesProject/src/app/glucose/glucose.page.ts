import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';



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

  constructor(private navCtrl: NavController) {}

  selectMood(value: string) {
    this.selectedMood = value;
    console.log('Seçilen mood:', value);
  }

  saveGlucose() {
    if (!this.glucose || this.glucose < 40 || this.glucose > 500) {
      alert('Geçerli bir kan şekeri değeri girin (40-500 mg/dL).');
      return;
    }

    const entry = {
      glucose: this.glucose,
      mealType: this.mealType,
      mood:this.selectMood,
      createdAt: new Date().toISOString()  // Kaydetme anındaki tarih
    };

    const stored = localStorage.getItem('glucose_entries');
    const entries = stored ? JSON.parse(stored) : [];
    entries.push(entry);
    localStorage.setItem('glucose_entries', JSON.stringify(entries));

    this.navCtrl.navigateRoot('/logbook');
  }

  ngOnInit() {
  }

  goHome(){
    this.navCtrl.navigateRoot('/tabs/home');
  }
  
  

  
}
  

