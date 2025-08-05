import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: false,
})
export class TabsPage implements OnInit {
  fabOpened = false;
  isPremiumUser = false; 

  constructor(
    private router: Router,
    private alertController: AlertController,
    private translate: TranslateService
  ) { }

  toggleFab() {
    this.fabOpened = !this.fabOpened;
    
    // Animasyon için setTimeout kullanarak sınıfları ekle
    if (this.fabOpened) {
      // FAB açıldığında animasyon sınıflarını ekle
      setTimeout(() => {
        const fabButtons = document.querySelectorAll('.fab-btn');
        fabButtons.forEach((button, index) => {
          setTimeout(() => {
            button.classList.add('show');
          }, index * 100); // Her buton için 100ms gecikme
        });
      }, 50);
    } else {
      // FAB kapandığında animasyon sınıflarını kaldır
      const fabButtons = document.querySelectorAll('.fab-btn');
      fabButtons.forEach(button => {
        button.classList.remove('show');
      });
    }
  }

  goToGlucosePage() {
    this.router.navigate(['/glucose']);
  }

  goToInsulinPage() {
    this.router.navigate(['/insulin']);
  }

  async showPremiumAlert() {
    this.translate.get([
      'PREMIUM_HEADER',
      'PREMIUM_MESSAGE',
      'OK_BUTTON'
    ]).subscribe((translations: any) => {
      this.alertController.create({
        header: translations['PREMIUM_HEADER'],
        message: translations['PREMIUM_MESSAGE'],
        buttons: [translations['OK_BUTTON']]
      }).then(alert => alert.present());
    });
  }

  onChartsClick(event: Event) {
    event.preventDefault(); // Tab yönlenmesini engeller
    this.router.navigate(['/charts']);
  }

  goToFoodPage(event: Event) {
    this.router.navigate(['/food']);
  }

  goToActivityPage(event: Event) {
    this.router.navigate(['/activity']);
  }

  ngOnInit() { }
}