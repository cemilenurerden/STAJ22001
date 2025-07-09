import { Component, OnInit } from '@angular/core';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-charts',
  templateUrl: './charts.page.html',
  styleUrls: ['./charts.page.scss'],
  standalone: false
})
export class ChartsPage implements OnInit {

  constructor(private alertController: AlertController) { }

  ngOnInit() {
  }

  onChartsClick(event: Event) {
   event.preventDefault(); // Sayfaya yönlenmeyi engeller

   this.alertController.create({
    header: 'Premium Özellik',
    message: 'Bu alana sadece premium kullanıcılar erişebilir.',
    buttons: ['Tamam']
  }).then(alert => alert.present());
}

}
