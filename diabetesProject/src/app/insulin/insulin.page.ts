import { Component, OnInit } from '@angular/core';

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

  // Kısa etkili
  shortOptions = ['Actrapid', 'Humulin R'];
  shortInsulin: string = '';
  shortDose: number | null = null;
  shortRegion: string = '';

  // Ortak uygulama bölgeleri
  regions = ['Karın', 'Kol', 'Bacak', 'Kalça'];

  constructor() {}

  saveInsulin() {
    console.log('--- Hızlı Etkili ---');
    console.log('İnsülin:', this.rapidInsulin);
    console.log('Doz:', this.rapidDose);
    console.log('Bölge:', this.rapidRegion);

    console.log('--- Kısa Etkili ---');
    console.log('İnsülin:', this.shortInsulin);
    console.log('Doz:', this.shortDose);
    console.log('Bölge:', this.shortRegion);

    // Burada veriyi LocalStorage, API ya da başka bir servise yollayabilirsin
  }

  ngOnInit() {
  }

}
