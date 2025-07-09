import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { InsulinPageRoutingModule } from './insulin-routing.module';

import { InsulinPage } from './insulin.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    InsulinPageRoutingModule
  ],
  declarations: [InsulinPage]
})
export class InsulinPageModule {}
