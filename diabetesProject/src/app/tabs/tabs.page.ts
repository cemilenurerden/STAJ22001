import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: false,
})
export class TabsPage implements OnInit {
  fabOpened = false;

  constructor(private router: Router) { }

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

  ngOnInit() {
  }

}
