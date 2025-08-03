import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { FruitMenuComponent } from './fruit-menu/fruit-menu.component';
import { DashboardComponent } from './dashboard/dashboard.component'; // optional

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'fruits', component: FruitMenuComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];
