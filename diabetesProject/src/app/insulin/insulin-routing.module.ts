import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { InsulinPage } from './insulin.page';

const routes: Routes = [
  {
    path: '',
    component: InsulinPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class InsulinPageRoutingModule {}
