import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone:false
})
export class SettingsPage implements OnInit {

  constructor(private translate: TranslateService) {
    this.translate.setDefaultLang('tr'); // Varsayılan dil Türkçe
  }

  changeLanguage(event: CustomEvent) {
    const lang = event.detail.value;
    console.log('Seçilen dil:', lang);
    this.translate.use(lang);  // Seçilen dili uygula
    // İstersen storage’a da yazabilirsin ki kalıcı olsun
    // localStorage.setItem('appLanguage', lang);
  }

  ngOnInit() {
  }

}
