import {
  HttpException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { LoginDto } from './dto/auth.dto';
import { UsersService } from '../users/users.service';
import { comparePassword, generateToken, hashPassword } from '@/utils';
import { JwtService } from '@nestjs/jwt';
import { Role } from '@/enums/role.enum';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async login(loginData: LoginDto) {
    const userExist = await this.userService.emailExists(loginData.email);
    if (!userExist) {
      throw new UnauthorizedException('Email or Possword is Wrong');
    }
    const user = await this.userService.findByEmail(loginData.email);
    if (!user) {
      throw new UnauthorizedException('Email or Possword is Wrong');
    }
    const passwordMatch = await comparePassword(
      user.password,
      loginData.password,
    );
    if (!passwordMatch) {
      throw new UnauthorizedException('Email or Possword is Wrong');
    }
    const token = this.jwtService.signAsync({
      sub: user.id,
      role: user.role,
    });
    return token;
  }
}
