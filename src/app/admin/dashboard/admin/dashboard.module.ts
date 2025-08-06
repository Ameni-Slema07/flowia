import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';

@NgModule({
  declarations: [
    DashboardComponent // et autres composants si nécessaire ],
  imports: [
    CommonModule,
    DashboardRoutingModule // import du routing
  ]
})
export class DashboardModule { }