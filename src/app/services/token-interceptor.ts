import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from './auth-service';
import { inject } from '@angular/core';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);  // inject your service
  const token = authService.getToken();     // get JWT from service/localStorage

  // Clone request and add Authorization header if token exists
  if (req.url.includes('api/auth')){
    return next(req)
  }
  const clonedReq = token
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      })
    : req;

  return next(clonedReq);
};
