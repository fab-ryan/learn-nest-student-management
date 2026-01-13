import { Role } from '@/enums/role.enum';
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLEKE } from '../decorator/role.decorator';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private readonly jwtService: JwtService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLEKE, [
      context.getHandler(),
      context.getClass(),
    ]);
    const token = this.extractTokenFromHeader(request);
    if (!token) {
      throw new UnauthorizedException('Unauthorized Request');
    }
    const user = await this.jwtService.verifyAsync(token);

    if (!requiredRoles) {
      return true;
    }
    request['user'] = user;
    const matchRole = requiredRoles.some((role) => user.role?.includes(role));
    if (!matchRole) {
      throw new UnauthorizedException('Unauthorized Request');
    }
    return true;
  }

  private extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];
    return type === 'Bearer' ? token : undefined;
  }
}
