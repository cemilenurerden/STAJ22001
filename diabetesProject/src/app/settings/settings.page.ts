import { Component, OnInit } from '@angular/core';
import { NavController, AlertController, ToastController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
import { ThemeService, ThemeSettings } from '../service/theme.service';
import { ExportService } from '../service/export.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: false
  
})
export class SettingsPage implements OnInit {

  selectedLanguage: string = 'tr';
  themeSettings!: ThemeSettings;
  startDate: string = '';
  endDate: string = '';

  constructor(
    private translate: TranslateService,
    private navCtrl: NavController,
    private themeService: ThemeService,
    private exportService: ExportService,
    private alertController: AlertController,
    private toastController: ToastController
  ) {
    // Uygulama açıldığında mevcut dili seçili göstermek için
    const savedLang = localStorage.getItem('selectedLanguage');
    if (savedLang) {
      this.selectedLanguage = savedLang;
      this.translate.use(savedLang);
    } else {
      this.translate.use('tr'); // varsayılan
    }
  }

  ngOnInit() {
    this.themeSettings = this.themeService.getCurrentSettings();
    // Varsayılan değerleri ayarla
    if (!this.themeSettings) {
      this.themeSettings = {
        isDarkMode: false,
        fontSize: 'medium',
        colorTheme: 'blue'
      };
    }
  }

  changeLanguage(event: any) {
    const lang = event.detail.value;
    this.translate.use(lang);
    localStorage.setItem('selectedLanguage', lang);
    this.selectedLanguage = lang;
  }

  goHome(){
   this.navCtrl.navigateRoot('/tabs/home'); 
  }

  // Tema ayarları
  toggleDarkMode(event: any) {
    this.themeService.updateThemeSettings({ isDarkMode: event.detail.checked });
    this.themeSettings = this.themeService.getCurrentSettings();
  }

  changeFontSize(event: any) {
    this.themeService.updateThemeSettings({ fontSize: event.detail.value });
    this.themeSettings = this.themeService.getCurrentSettings();
  }

  changeColorTheme(event: any) {
    this.themeService.updateThemeSettings({ colorTheme: event.detail.value });
    this.themeSettings = this.themeService.getCurrentSettings();
  }

  // Veri dışa aktarma
  async showExportOptions() {
    const alert = await this.alertController.create({
      header: this.translate.instant('EXPORT_DATA'),
      inputs: [
        {
          name: 'startDate',
          type: 'date',
          label: this.translate.instant('START_DATE'),
          value: this.startDate
        },
        {
          name: 'endDate',
          type: 'date',
          label: this.translate.instant('END_DATE'),
          value: this.endDate
        }
      ],
      buttons: [
        {
          text: this.translate.instant('CANCEL'),
          role: 'cancel'
        },
        {
          text: this.translate.instant('EXPORT_PDF'),
          handler: (data) => {
            this.exportToPDF(new Date(data.startDate), new Date(data.endDate));
          }
        },
        {
          text: this.translate.instant('EXPORT_EXCEL'),
          handler: (data) => {
            this.exportToExcel(new Date(data.startDate), new Date(data.endDate));
          }
        }
      ]
    });

    await alert.present();
  }

  async exportToPDF(startDate: Date, endDate: Date) {
    try {
      await this.exportService.exportToPDF(startDate, endDate);
      this.showToast(this.translate.instant('EXPORT_SUCCESS'));
    } catch (error) {
      this.showToast(this.translate.instant('EXPORT_ERROR'));
    }
  }

  async exportToExcel(startDate: Date, endDate: Date) {
    try {
      await this.exportService.exportToExcel(startDate, endDate);
      this.showToast(this.translate.instant('EXPORT_SUCCESS'));
    } catch (error) {
      this.showToast(this.translate.instant('EXPORT_ERROR'));
    }
  }

  async showToast(message: string) {
    const toast = await this.toastController.create({
      message: message,
      duration: 2000,
      position: 'bottom'
    });
    toast.present();
  }
}
