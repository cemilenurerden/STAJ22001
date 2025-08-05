import { Component, OnInit } from '@angular/core';
import { NavController, ToastController } from '@ionic/angular';
import { InsulinService, InsulinEntry } from '../service/insulin.service';

@Component({
  selector: 'app-insulin',
  templateUrl: './insulin.page.html',
  styleUrls: ['./insulin.page.scss'],
  standalone: false
})
export class InsulinPage implements OnInit {

  rapidOptions = ['Novorapid', 'Humalog', 'Apidra'];
  rapidInsulin: string = '';
  rapidDose: number | null = null;
  rapidRegion: string = '';
  rapidMealTiming: string = '';
  mealTimes = [
    'Kahvaltıdan Önce',
    'Kahvaltıdan Sonra',
    'Öğle Yemeğinden Önce',
    'Öğle Yemeğinden Sonra',
    'Akşam Yemeğinden Önce',
    'Akşam Yemeğinden Sonra',
    'Ara Öğün',
    'Yatmadan Önce'
  ];

  // Kısa etkili
  shortOptions = ['Actrapid', 'Humulin R'];
  shortInsulin: string = '';
  shortDose: number | null = null;
  shortRegion: string = '';

  // Ortak uygulama bölgeleri
  regions = ['Karın', 'Kol', 'Bacak', 'Kalça'];

  constructor(
    private navCtrl: NavController,
    private insulinService: InsulinService,
    private toastController: ToastController
  ) {}

  async saveInsulin() {
    // En az bir insülin türü seçilmiş olmalı
    if (!this.rapidInsulin && !this.shortInsulin) {
      const toast = await this.toastController.create({
        message: 'En az bir insülin türü seçmelisiniz.',
        duration: 2000,
        color: 'danger'
      });
      toast.present();
      return;
    }

    // Hızlı etkili seçilmişse doz kontrolü
    if (this.rapidInsulin && (!this.rapidDose || this.rapidDose <= 0)) {
      const toast = await this.toastController.create({
        message: 'Hızlı etkili insülin için geçerli bir doz giriniz.',
        duration: 2000,
        color: 'danger'
      });
      toast.present();
      return;
    }

    // Kısa etkili seçilmişse doz kontrolü
    if (this.shortInsulin && (!this.shortDose || this.shortDose <= 0)) {
      const toast = await this.toastController.create({
        message: 'Kısa etkili insülin için geçerli bir doz giriniz.',
        duration: 2000,
        color: 'danger'
      });
      toast.present();
      return;
    }

    const entry: InsulinEntry = {
      rapidInsulin: this.rapidInsulin || undefined,
      rapidDose: this.rapidDose || undefined,
      rapidRegion: this.rapidRegion || undefined,
      rapidMealTiming: this.rapidMealTiming || undefined,
      shortInsulin: this.shortInsulin || undefined,
      shortDose: this.shortDose || undefined,
      shortRegion: this.shortRegion || undefined,
      createdAt: new Date().toISOString()
    };

    this.insulinService.saveEntry(entry);
    
    const toast = await this.toastController.create({
      message: 'İnsülin kaydı başarıyla oluşturuldu.',
      duration: 2000,
      color: 'success'
    });
    toast.present();

    this.navCtrl.navigateRoot('/logbook');
  }

  ngOnInit() {
  }

  goHome(){
    this.navCtrl.navigateRoot('/tabs/home');
  }

}
