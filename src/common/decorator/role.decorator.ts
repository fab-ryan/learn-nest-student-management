import { Role } from '@/enums/role.enum';
import { CurrentUserType } from '@/types';
import {
  createParamDecorator,
  ExecutionContext,
  SetMetadata,
} from '@nestjs/common';
export const ROLEKE = 'role';
export const RoleDecodator = (...Role: Role[]) => SetMetadata(ROLEKE, Role);

export const currentUser = createParamDecorator(
  (data: any, ctx: ExecutionContext) => {
    const user = ctx.switchToHttp().getRequest();
    return user?.user as  CurrentUserType;
  },
);
