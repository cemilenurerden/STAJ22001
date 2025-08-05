import { Injectable } from '@angular/core';
import { GlucoseService } from './glucose.service';
import { InsulinService } from './insulin.service';

@Injectable({
  providedIn: 'root'
})
export class ExportService {

  constructor(
    private glucoseService: GlucoseService,
    private insulinService: InsulinService
  ) {}

  exportToPDF(startDate: Date, endDate: Date): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        // Glikoz verilerini al
        const glucoseData = this.glucoseService.getEntries();
        const filteredGlucose = glucoseData.filter((data: any) => 
          new Date(data.createdAt) >= startDate && new Date(data.createdAt) <= endDate
        );

        // Insulin verilerini al
        const insulinData = this.insulinService.getEntries();
        const filteredInsulin = insulinData.filter((data: any) => 
          new Date(data.createdAt) >= startDate && new Date(data.createdAt) <= endDate
        );

        // PDF oluştur
        const pdfContent = this.generatePDFContent(filteredGlucose, filteredInsulin, startDate, endDate);
        
        // PDF'i indir
        this.downloadPDF(pdfContent, `diabetes_report_${startDate.toISOString().split('T')[0]}_${endDate.toISOString().split('T')[0]}.pdf`);
        
        resolve();
      } catch (error) {
        console.error('PDF export error:', error);
        reject(error);
      }
    });
  }

  exportToExcel(startDate: Date, endDate: Date): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        // Glikoz verilerini al
        const glucoseData = this.glucoseService.getEntries();
        const filteredGlucose = glucoseData.filter((data: any) => 
          new Date(data.createdAt) >= startDate && new Date(data.createdAt) <= endDate
        );

        // Insulin verilerini al
        const insulinData = this.insulinService.getEntries();
        const filteredInsulin = insulinData.filter((data: any) => 
          new Date(data.createdAt) >= startDate && new Date(data.createdAt) <= endDate
        );

        // Excel oluştur
        const excelContent = this.generateExcelContent(filteredGlucose, filteredInsulin, startDate, endDate);
        
        // Excel'i indir
        this.downloadExcel(excelContent, `diabetes_report_${startDate.toISOString().split('T')[0]}_${endDate.toISOString().split('T')[0]}.xlsx`);
        
        resolve();
      } catch (error) {
        console.error('Excel export error:', error);
        reject(error);
      }
    });
  }

  private generatePDFContent(glucoseData: any[], insulinData: any[], startDate: Date, endDate: Date): string {
    let content = `
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
            th { background-color: #f2f2f2; }
            h1, h2 { color: #333; }
          </style>
        </head>
        <body>
          <h1>Diyabet Takip Raporu</h1>
          <p>Tarih Aralığı: ${startDate.toLocaleDateString('tr-TR')} - ${endDate.toLocaleDateString('tr-TR')}</p>
          
          <h2>Glikoz Verileri</h2>
          <table>
            <tr>
              <th>Tarih</th>
              <th>Glikoz (mg/dL)</th>
              <th>Durum</th>
              <th>Ruh Hali</th>
            </tr>
    `;

    glucoseData.forEach((data: any) => {
      content += `
        <tr>
          <td>${new Date(data.createdAt).toLocaleDateString('tr-TR')}</td>
          <td>${data.glucose}</td>
          <td>${data.mealType}</td>
          <td>${data.mood || '-'}</td>
        </tr>
      `;
    });

    content += `
          </table>
          
          <h2>İnsülin Verileri</h2>
          <table>
            <tr>
              <th>Tarih</th>
              <th>İnsülin Dozu</th>
              <th>Tip</th>
            </tr>
    `;

    insulinData.forEach((data: any) => {
      content += `
        <tr>
          <td>${new Date(data.createdAt).toLocaleDateString('tr-TR')}</td>
          <td>${data.rapidDose || data.shortDose || '-'}</td>
          <td>${data.rapidInsulin || data.shortInsulin || '-'}</td>
        </tr>
      `;
    });

    content += `
          </table>
        </body>
      </html>
    `;

    return content;
  }

  private generateExcelContent(glucoseData: any[], insulinData: any[], startDate: Date, endDate: Date): string {
    // CSV formatında Excel benzeri dosya oluştur
    let content = 'Tarih,Glikoz (mg/dL),Durum,Ruh Hali\n';
    
    glucoseData.forEach((data: any) => {
      content += `${new Date(data.createdAt).toLocaleDateString('tr-TR')},${data.glucose},${data.mealType},${data.mood || '-'}\n`;
    });

    content += '\nTarih,İnsülin Dozu,Tip\n';
    
    insulinData.forEach((data: any) => {
      content += `${new Date(data.createdAt).toLocaleDateString('tr-TR')},${data.rapidDose || data.shortDose || '-'},${data.rapidInsulin || data.shortInsulin || '-'}\n`;
    });

    return content;
  }

  private downloadPDF(content: string, filename: string): void {
    const blob = new Blob([content], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  }

  private downloadExcel(content: string, filename: string): void {
    const blob = new Blob([content], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  }
} 