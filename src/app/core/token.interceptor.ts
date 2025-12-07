// src/app/core/token.interceptor.ts
import { HttpInterceptorFn } from '@angular/common/http';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  // Si la URL es la del login, no hacemos nada y dejamos que la petición continúe como está.
  if (req.url.includes('/oauth/token')) {
    return next(req);
  }

  const token = localStorage.getItem('access_token');

  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}` // 
      }
    });
  }
  
  return next(req);
};