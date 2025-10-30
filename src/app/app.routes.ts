import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'direitos',
    pathMatch: 'full'
  },
  {
    path: 'direitos',
    loadComponent: () => import('./pages/direitos/direitos.page').then(m => m.DireitosPage)
  },
  {
    path: 'relatar',
    loadComponent: () => import('./pages/relatar/relatar.page').then(m => m.RelatarPage)
  },
  {
    path: 'indicadores',
    loadComponent: () => import('./pages/indicadores/indicadores.page').then(m => m.IndicadoresPage)
  },
  {
    path: 'guia',
    loadComponent: () => import('./pages/guia/guia.page').then(m => m.GuiaPage)
  },
  {
    path: '**',
    redirectTo: 'direitos'
  }
];
