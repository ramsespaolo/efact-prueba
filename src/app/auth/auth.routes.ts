// src/app/auth/auth.routes.ts
import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';

export const AUTH_ROUTES: Routes = [
  // Ruta para cargar el LoginComponent en /auth/login
  { path: 'login', component: LoginComponent },
  // Redirección si solo se navega a /auth
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];