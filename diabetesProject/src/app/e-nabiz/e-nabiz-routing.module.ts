import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ENabizPage } from './e-nabiz.page';

const routes: Routes = [
  {
    path: '',
    component: ENabizPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ENabizPageRoutingModule {}
