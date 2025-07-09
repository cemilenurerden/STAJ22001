import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import lottie from 'lottie-web';
import { Router } from '@angular/router';

@Component({
  selector: 'app-splash',
  templateUrl: './splash.page.html',
  styleUrls: ['./splash.page.scss'],
  standalone:false
})

export class SplashPage implements AfterViewInit {

  @ViewChild('lottieContainer', { static: true }) lottieContainer!: ElementRef;

  constructor(private router: Router) {}

  ngAfterViewInit() {
    lottie.loadAnimation({
      container: this.lottieContainer.nativeElement,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: 'assets/icon/Animation - 1751228473236.json'  
  });

    setTimeout(() => {
      this.router.navigate(['/tabs/home']);
    }, 5000); // Navigate after 3 seconds
}





}
