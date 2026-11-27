import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: '/product/1' },
  {
    path: 'product/create',
    loadComponent: () =>
      import('./pages/product-create.page/product-create.page').then((c) => c.ProductCreatePage),
  },
  {
    path: 'product/:id',
    loadComponent: () =>
      import('./pages/product-details.page/product-details.page').then((c) => c.ProductDetailsPage),
  },
];
