import { Component, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { Chart, registerables, ChartDataset } from 'chart.js';
import { Router } from '@angular/router';
import { NavController } from '@ionic/angular';


@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage implements AfterViewInit {

  @ViewChild('lineCanvas') lineCanvas!: ElementRef<HTMLCanvasElement>;
  lineChart: Chart | null = null;

  chartData = {
    labels: [] as string[],
    datasets: [] as ChartDataset<'line'>[]
  };

  constructor(private router: Router,private navCtrl: NavController) {
    
     Chart.register(...registerables);


  }
  
  eNabizClick() {
  this.navCtrl.navigateForward('/eNabiz');
}

  ngAfterViewInit() {
    // İlk grafik oluştur
    this.updateChart(
      ['00:00', '03:00', '06:00', '09:00', '12:00', '15:00', '18:00', '21:00'],
      [
        {
          label: 'Kan Şekeri (mg/dL)',
          data: [110, 95, 130, 120, 105, 100, 115, 108],
          borderColor: 'rgb(113, 142, 142)',
          backgroundColor: 'rgba(47, 43, 68, 0.2)',
          tension: 0.3,
          fill: false,
          yAxisID: 'y1'
        },
        {
          label: 'İnsülin (Ünite)',
          data: [5, 6, 4, 5, 7, 6, 5, 4],
          borderColor: 'rgb(59, 43, 46)',
          backgroundColor: 'rgba(255, 99, 132, 0.2)',
          borderDash: [5, 5],
          tension: 0.3,
          fill: false,
          yAxisID: 'y2'
        }
      ]
    );
  }

  createLineChart() {
    this.lineChart = new Chart(this.lineCanvas.nativeElement, {
      type: 'line',
      data: this.chartData,
      options: {
        responsive: true,
        interaction: {
          mode: 'index',
          intersect: false
        },
        plugins: {
          legend: { display: false },
          title: { display: false }
        },
        scales: {
          x: {
            type: 'category',
            ticks: { autoSkip: false }
          },
          y1: {
            type: 'linear',
            position: 'left'
          },
          y2: {
            type: 'linear',
            position: 'right',
            grid: { drawOnChartArea: false }
          }
        }
      }
    });
  }

  updateChart(newLabels: string[], newDatasets: ChartDataset<'line'>[]) {
    this.chartData.labels = newLabels;
    this.chartData.datasets = newDatasets;

    // Dinamik genişlik ayarla (ör. her label için 100px)
    const width = newLabels.length * 100;
    const canvas = this.lineCanvas.nativeElement;
    canvas.style.minWidth = `${width}px`;

    if (this.lineChart) {
      this.lineChart.update();
    } else {
      this.createLineChart();
    }
  }
}

