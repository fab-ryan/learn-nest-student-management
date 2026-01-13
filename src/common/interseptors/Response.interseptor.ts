import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { NestContainer } from '@nestjs/core';
import { HttpStatus } from '@nestjs/common';
import { Observable, map } from 'rxjs';
import { Request, Response } from 'express';

@Injectable()
export class ResponseInterceptor implements NestInterceptor {
  intercept(
    context: ExecutionContext,
    next: CallHandler<any>,
  ): Observable<any> {
    const ctx = context.switchToHttp();
    const req = ctx.getRequest<Request>();
    const res = ctx.getResponse<Response>();

    return next.handle().pipe(
      map((data) => {
        const statusCode = res.statusCode;
        const message = (data as Record<string, string>).message;
        //   const responseData =
        return {
          statusCode,
          data,
          message: message || this.defaulftMessage(Number(statusCode)),
          success: this.getSuccess(Number(statusCode || 200)),
        };
      }),
    );
  }
  getSuccess(statusCode: number): boolean {
    if (statusCode > 300) {
      return false;
    }
    return true;
  }
  defaulftMessage(statusCode: number) {
    return HttpStatus[statusCode];
  }
}
