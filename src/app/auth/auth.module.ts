// src/app/auth/auth.module.ts
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necesario para *ngIf
import { LoginComponent } from './login/login.component'; 
import { RouterModule } from '@angular/router'; // Importar RouterModule
import { ReactiveFormsModule} from '@angular/forms'; // Importar formularios

import { AUTH_ROUTES } from './auth.routes'; // Importar las rutas definidas

@NgModule({ 
  imports: [
    CommonModule, // Soporte para directivas de Angular (*ngIf, *ngFor)
    ReactiveFormsModule, // Para usar [formGroup] (Soluciona NG8002)           
    RouterModule.forChild(AUTH_ROUTES), // Configurar las rutas hijas
    LoginComponent
  ],
  
})
export class AuthModule { }