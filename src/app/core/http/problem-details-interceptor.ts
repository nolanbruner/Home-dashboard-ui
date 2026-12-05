import { HttpInterceptorFn } from '@angular/common/http';

/** Stub for future RFC 9457 problem-details mapping; no section HTTP in v1. */
export const problemDetailsInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req);
};
