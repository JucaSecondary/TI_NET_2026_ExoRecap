import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: '/product/1' },
  {
    path: 'product/:id',
    loadComponent: () =>
      import('./pages/product-details.page/product-details.page').then((c) => c.ProductDetailsPage),
  },
];
