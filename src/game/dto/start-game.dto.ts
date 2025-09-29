import { IsNotEmpty, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class StartGameDto {
  @ApiProperty({ example: 1, description: 'Oyinni boshlaydigan user ID' })
  @IsInt({ message: 'userId butun son bolishi kerak' })
  @IsNotEmpty({ message: 'userId bosh bolmasligi kerak' })
  userId: number;
}
