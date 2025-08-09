import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/landing/landing.component').then(m => m.LandingComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'batch',
    loadComponent: () => import('./pages/create-batch/create-batch.component').then(m => m.CreateBatchComponent)
  },
  {
    path: 'transport',
    loadComponent: () => import('./pages/transport/transport.component').then(m => m.TransportComponent)
  },
  {
    path: 'retail',
    loadComponent: () => import('./pages/retail/retail.component').then(m => m.RetailComponent)
  },
  {
    path: 'certificates',
    loadComponent: () => import('./pages/certificates/certificates.component').then(m => m.CertificatesComponent)
  },
  {
    path: 'api',
    loadComponent: () => import('./pages/api-explorer/api-explorer.component').then(m => m.ApiExplorerComponent)
  },
  {
    path: 'batch/:id',
    loadComponent: () => import('./pages/batch-detail/batch-detail.component').then(m => m.BatchDetailComponent)
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];