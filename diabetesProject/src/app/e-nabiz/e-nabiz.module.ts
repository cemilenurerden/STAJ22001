import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ENabizPageRoutingModule } from './e-nabiz-routing.module';

import { ENabizPage } from './e-nabiz.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ENabizPageRoutingModule
  ],
  declarations: [ENabizPage]
})
export class ENabizPageModule {}
