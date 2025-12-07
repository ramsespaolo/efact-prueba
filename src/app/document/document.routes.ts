// src/app/document/document.routes.ts
import { Routes } from '@angular/router';
import { ViewerComponent } from './viewer.component'; // Importar el componente visor

export const DOCUMENT_ROUTES: Routes = [
  // Carga el ViewerComponent en la ruta /documents/viewer
  { path: 'viewer', component: ViewerComponent }, 
  // Redirección si solo se navega a /documents
  { path: '', redirectTo: 'viewer', pathMatch: 'full' }
];