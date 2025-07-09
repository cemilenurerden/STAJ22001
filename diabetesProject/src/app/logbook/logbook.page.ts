import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-logbook',
  templateUrl: './logbook.page.html',
  styleUrls: ['./logbook.page.scss'],
  standalone: false,
})
export class LogbookPage implements OnInit {

  constructor(private navCtrl: NavController) { }
  entries: any[] = [];

  ionViewWillEnter() {
    const stored = localStorage.getItem('glucose_entries');
    this.entries = stored ? JSON.parse(stored) : [];
  }

  deleteEntry(index: number) {
  this.entries.splice(index, 1);
  localStorage.setItem('glucose_entries', JSON.stringify(this.entries));
}
  ngOnInit() {
  }

  goHome(){
    this.navCtrl.navigateRoot('/tabs/home');
  }
}
