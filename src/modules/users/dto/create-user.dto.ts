import { Role } from '@/enums/role.enum';
import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  isString,
  IsString,
  Matches,
  Max,
  Min,
} from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    name: 'firstName',
  })
  @IsString()
  firstName: string;

  @ApiProperty({
    name: 'lastName',
  })
  @IsString({ message: 'this last name is required' })
  lastName: string;

  @ApiProperty({
    name: 'email',
  })
  @IsEmail()
  @IsString()
  email: string;

  @ApiProperty({
    name: 'password',
  })
  @IsString()
  password: string;
  // @Matches(
  //   new RegExp('^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*\W)(?!.* ).{8,16}$'),
  //   {},
  // )
  @ApiProperty({
    type: 'string',
    default: Role.STUDENT,
    enum: Role,
    name: 'role',
  })
  @IsString()
  role: Role;
}
