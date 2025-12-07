// src/app/document/document.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necesario para *ngIf y *ngFor
import { ViewerComponent } from './viewer.component'; 
import { RouterModule } from '@angular/router'; 

import { DOCUMENT_ROUTES } from './document.routes'; // Importar las rutas

@NgModule({
  
  imports: [
    CommonModule,
    RouterModule.forChild(DOCUMENT_ROUTES), // Configurar las rutas hijas
    // ❌ IMPORTANTE: No se importa ViewerComponent si está en declarations.
    ViewerComponent
  ]
})
export class DocumentModule { }