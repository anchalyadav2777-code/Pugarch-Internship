
import { Routes } from '@angular/router';

import { Dashboard } from './pages/dashboard/dashboard';
import { Facilities } from './pages/facilities/facilities';
import { Inspections } from './pages/inspections/inspections';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: Dashboard
  },
  {
    path: 'facilities',
    component: Facilities
  },
  {
    path: 'inspections',
    component: Inspections
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
