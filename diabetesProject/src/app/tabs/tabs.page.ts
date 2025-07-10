import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';


@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: false,
})
export class TabsPage implements OnInit {
  fabOpened = false;

  constructor(private router: Router,
    private alertController: AlertController) { }

  toggleFab() {
    this.fabOpened = !this.fabOpened;
  }

  goToGlucosePage() {
    this.router.navigate(['/glucose']);
  }

  goToFoodPage() {
    this.router.navigate(['/food']);
  }

  goToInsulinPage() {
    this.router.navigate(['/insulin']);
  }

  goToActivityPage() {
    this.router.navigate(['/activity']);
  }

    onChartsClick(event: Event) {
   event.preventDefault(); // Sayfaya yönlenmeyi engeller

   this.alertController.create({
    header: 'Premium Özellik',
    message: 'Bu alana sadece premium kullanıcılar erişebilir.',
    buttons: ['Tamam']
  }).then(alert => alert.present());
}

  ngOnInit() {
  }

}
