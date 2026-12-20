import { HttpErrorResponse } from '@angular/common/http';
import { ApiErrorResponse } from '../models/logistics.models';

export function extractApiErrorMessage(err: unknown, fallback = 'An unexpected error occurred.'): string {
  if (err instanceof HttpErrorResponse) {
    if (err.status === 0) {
      return 'Unable to reach the backend server (http://localhost:8080). Verify Spring Boot is running.';
    }
    const body = err.error as ApiErrorResponse | string | null;
    if (body && typeof body === 'object') {
      if (body.fieldErrors) {
        const firstFieldError = Object.values(body.fieldErrors)[0];
        if (firstFieldError) {
          return firstFieldError;
        }
      }
      if (body.message) {
        return body.message;
      }
    }
    if (typeof body === 'string' && body.trim().length > 0) {
      return body;
    }
    return err.message || fallback;
  }
  return fallback;
}
