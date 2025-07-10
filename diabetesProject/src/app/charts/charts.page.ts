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


}
