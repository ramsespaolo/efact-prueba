import { Routes } from '@angular/router';

export const routes: Routes = [
  // Carga perezosa de las rutas del módulo de Autenticación
  {
    path: 'auth',
    loadChildren: () => import('./auth/auth.routes').then(m => m.AUTH_ROUTES) 
  },
  // Carga perezosa de las rutas del módulo de Documentos
  {
    path: 'documents',
    loadChildren: () => import('./document/document.routes').then(m => m.DOCUMENT_ROUTES)
  },
  // Redirección por defecto: Si la URL está vacía, va a /auth/login
  {
    path: '',
    redirectTo: 'auth/login',
    pathMatch: 'full'
  }
];