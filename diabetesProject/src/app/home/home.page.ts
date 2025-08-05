import { Component, AfterViewInit, ViewChild, ElementRef, OnInit } from '@angular/core';
import { Chart, registerables, ChartDataset } from 'chart.js';
import { Router } from '@angular/router';
import { NavController } from '@ionic/angular';
import { ToastController } from '@ionic/angular';
import { GlucoseService, GlucoseEntry } from '../service/glucose.service';
import { InsulinService, InsulinEntry } from '../service/insulin.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false
})
export class HomePage implements AfterViewInit, OnInit {

  @ViewChild('lineCanvas') lineCanvas!: ElementRef<HTMLCanvasElement>;
  lineChart: Chart | null = null;

  chartData = {
    labels: [] as string[],
    datasets: [] as ChartDataset<'line'>[]
  };

  // Grafik tipi ve başlık
  chartType: 'daily' | 'weekly' = 'daily';
  currentChartType: string = 'Günlük';

  // Yeni özellikler
  searchTerm: string = '';
  averageGlucose: number = 0;
  totalInsulin: number = 0;
  mealsCount: number = 0;

  constructor(
    private router: Router,
    private navCtrl: NavController,
    private toastController: ToastController,
    private glucoseService: GlucoseService,
    private insulinService: InsulinService
  ) {
    Chart.register(...registerables);
  }

  ngOnInit() {
    this.loadDailyStats();
  }

  eNabizClick() {
    this.navCtrl.navigateForward('/eNabiz');
  }

  // Yeni metodlar
  onSearch(event: any) {
    const value = event.target.value;
    console.log('Arama:', value);
    // Arama fonksiyonalitesi burada implement edilebilir
  }

  async connectDevice() {
    // Cihaz bağlantı simülasyonu
    const toast = await this.toastController.create({
      message: 'Cihaz bağlantısı deneniyor...',
      duration: 2000,
      position: 'bottom'
    });
    toast.present();

    // Gerçek cihaz bağlantısı burada implement edilebilir
    setTimeout(() => {
      this.showConnectionStatus();
    }, 2000);
  }

  async showConnectionStatus() {
    const toast = await this.toastController.create({
      message: 'Cihaz başarıyla bağlandı!',
      duration: 3000,
      position: 'bottom',
      color: 'success'
    });
    toast.present();
  }

  // Grafik tipi değiştirme metodları
  switchToDaily() {
    this.chartType = 'daily';
    this.currentChartType = 'Günlük';
    this.loadDailyChartData();
  }

  switchToWeekly() {
    this.chartType = 'weekly';
    this.currentChartType = 'Haftalık';
    this.loadWeeklyChartData();
  }

  // Gerçek veri yükleme metodları
  loadDailyStats() {
    this.calculateAverageGlucose();
    this.calculateTotalInsulin();
    this.calculateMealsCount();
  }

  calculateAverageGlucose() {
    const glucoseEntries = this.glucoseService.getEntries();
    const today = new Date().toDateString();
    
    // Bugünkü kan şekeri ölçümlerini filtrele
    const todayEntries = glucoseEntries.filter(entry => {
      const entryDate = new Date(entry.createdAt).toDateString();
      return entryDate === today;
    });

    if (todayEntries.length > 0) {
      const totalGlucose = todayEntries.reduce((sum, entry) => sum + entry.glucose, 0);
      this.averageGlucose = Math.round(totalGlucose / todayEntries.length);
    } else {
      this.averageGlucose = 0;
    }
  }

  calculateTotalInsulin() {
    const insulinEntries = this.insulinService.getEntries();
    const today = new Date().toDateString();
    
    // Bugünkü insülin kayıtlarını filtrele
    const todayEntries = insulinEntries.filter(entry => {
      const entryDate = new Date(entry.createdAt).toDateString();
      return entryDate === today;
    });

    if (todayEntries.length > 0) {
      this.totalInsulin = todayEntries.reduce((total, entry) => {
        const rapidDose = entry.rapidDose || 0;
        const shortDose = entry.shortDose || 0;
        return total + rapidDose + shortDose;
      }, 0);
    } else {
      this.totalInsulin = 0;
    }
  }

  calculateMealsCount() {
    const glucoseEntries = this.glucoseService.getEntries();
    const today = new Date().toDateString();
    
    // Bugünkü öğün sayısını hesapla
    const todayEntries = glucoseEntries.filter(entry => {
      const entryDate = new Date(entry.createdAt).toDateString();
      return entryDate === today && entry.mealType && entry.mealType.trim() !== '';
    });

    this.mealsCount = todayEntries.length;
  }

  // Veri güncelleme metodları
  updateDailyStats() {
    this.loadDailyStats();
  }

  ngAfterViewInit() {
    // Varsayılan olarak günlük grafik yükle
    this.loadDailyChartData();
  }

  // Günlük grafik verilerini yükle
  loadDailyChartData() {
    const glucoseEntries = this.glucoseService.getEntries();
    const insulinEntries = this.insulinService.getEntries();
    const today = new Date().toDateString();
    
    // Bugünkü verileri filtrele
    const todayGlucoseEntries = glucoseEntries.filter(entry => {
      const entryDate = new Date(entry.createdAt).toDateString();
      return entryDate === today;
    });

    const todayInsulinEntries = insulinEntries.filter(entry => {
      const entryDate = new Date(entry.createdAt).toDateString();
      return entryDate === today;
    });

    // Saatlik verileri hazırla (24 saat)
    const hours = Array.from({length: 24}, (_, i) => i);
    const glucoseData = hours.map(hour => {
      const hourEntries = todayGlucoseEntries.filter(entry => {
        const entryHour = new Date(entry.createdAt).getHours();
        return entryHour === hour;
      });
      
      if (hourEntries.length > 0) {
        const average = hourEntries.reduce((sum, entry) => sum + entry.glucose, 0) / hourEntries.length;
        return Math.round(average);
      }
      return null; // Veri yoksa null
    });

    const insulinData = hours.map(hour => {
      const hourEntries = todayInsulinEntries.filter(entry => {
        const entryHour = new Date(entry.createdAt).getHours();
        return entryHour === hour;
      });
      
      if (hourEntries.length > 0) {
        const total = hourEntries.reduce((sum, entry) => {
          const rapidDose = entry.rapidDose || 0;
          const shortDose = entry.shortDose || 0;
          return sum + rapidDose + shortDose;
        }, 0);
        return total;
      }
      return null; // Veri yoksa null
    });

    // Sadece veri olan saatleri göster
    const labels = hours.map(hour => `${hour}:00`);
    const filteredGlucoseData = glucoseData.filter(value => value !== null);
    const filteredInsulinData = insulinData.filter(value => value !== null);
    const filteredLabels = labels.filter((_, index) => glucoseData[index] !== null || insulinData[index] !== null);

    this.updateChart(filteredLabels, [
      {
        label: 'Kan Şekeri (mg/dL)',
        data: filteredGlucoseData,
        borderColor: 'rgb(113, 142, 142)',
        backgroundColor: 'rgba(47, 43, 68, 0.2)',
        tension: 0.3,
        fill: false,
        yAxisID: 'y1'
      },
      {
        label: 'İnsülin (Ünite)',
        data: filteredInsulinData,
        borderColor: 'rgb(59, 43, 46)',
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        borderDash: [5, 5],
        tension: 0.3,
        fill: false,
        yAxisID: 'y2'
      }
    ]);
  }

  // Haftalık grafik verilerini yükle
  loadWeeklyChartData() {
    const glucoseEntries = this.glucoseService.getEntries();
    const insulinEntries = this.insulinService.getEntries();
    
    // Son 7 günün verilerini al
    const last7Days = this.getLast7Days();
    
    // Glikoz verilerini hazırla
    const glucoseData = last7Days.map(date => {
      const dayEntries = glucoseEntries.filter(entry => {
        const entryDate = new Date(entry.createdAt).toDateString();
        return entryDate === date.toDateString();
      });
      
      if (dayEntries.length > 0) {
        const average = dayEntries.reduce((sum, entry) => sum + entry.glucose, 0) / dayEntries.length;
        return Math.round(average);
      }
      return 0;
    });

    // İnsülin verilerini hazırla
    const insulinData = last7Days.map(date => {
      const dayEntries = insulinEntries.filter(entry => {
        const entryDate = new Date(entry.createdAt).toDateString();
        return entryDate === date.toDateString();
      });
      
      if (dayEntries.length > 0) {
        const total = dayEntries.reduce((sum, entry) => {
          const rapidDose = entry.rapidDose || 0;
          const shortDose = entry.shortDose || 0;
          return sum + rapidDose + shortDose;
        }, 0);
        return total;
      }
      return 0;
    });

    // Tarih etiketlerini hazırla
    const labels = last7Days.map(date => {
      const day = date.getDate();
      const month = date.getMonth() + 1;
      return `${day}/${month}`;
    });

    this.updateChart(labels, [
      {
        label: 'Kan Şekeri (mg/dL)',
        data: glucoseData,
        borderColor: 'rgb(113, 142, 142)',
        backgroundColor: 'rgba(47, 43, 68, 0.2)',
        tension: 0.3,
        fill: false,
        yAxisID: 'y1'
      },
      {
        label: 'İnsülin (Ünite)',
        data: insulinData,
        borderColor: 'rgb(59, 43, 46)',
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        borderDash: [5, 5],
        tension: 0.3,
        fill: false,
        yAxisID: 'y2'
      }
    ]);
  }

  // Son 7 günün tarihlerini al
  getLast7Days(): Date[] {
    const dates = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      dates.push(date);
    }
    return dates;
  }

  // Grafik güncelleme
  updateChart(newLabels: string[], newDatasets: ChartDataset<'line'>[]) {
    this.chartData.labels = newLabels;
    this.chartData.datasets = newDatasets;

    if (this.lineChart) {
      this.lineChart.update();
    } else {
      this.createLineChart();
    }
  }

  // Grafik oluşturma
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
}

