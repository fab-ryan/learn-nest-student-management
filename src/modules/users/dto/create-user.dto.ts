import { ApiProperty } from '@nestjs/swagger';
import { IsString, Max, Min } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({
    name: 'firstName',
  })
  @IsString()
  @Min(4)
@Max(40)
  firstName: string;
}
