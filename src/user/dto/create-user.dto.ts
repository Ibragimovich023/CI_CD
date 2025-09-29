import { IsNotEmpty, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({ example: 'Ali', description: 'Foydalanuvchi ismi' })
  @IsString({ message: 'Ism string bolishi kerak' })
  @IsNotEmpty({ message: 'Ism bosh bolmasligi kerak' })
  @MinLength(2, { message: 'Ism kamida 2 ta belgidan iborat bolishi kerak' })
  name: string;
}
