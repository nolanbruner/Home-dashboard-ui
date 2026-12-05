import { ErrorHandler, Injectable } from '@angular/core';

@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  handleError(error: unknown): void {
    if (typeof ngDevMode !== 'undefined' && ngDevMode) {
      console.error('Unhandled application error', error);
    }
  }
}
