import { IsNotEmpty, IsInt, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class GuessGameDto {
  @ApiProperty({ example: 50, description: 'Foydalanuvchi taxmin qilgan son' })
  @IsInt({ message: 'Taxmin butun son bolishi kerak' })
  @Min(1, { message: 'Son 1 dan kichik bolishi mumkin emas' })
  @Max(100, { message: 'Son 100 dan katta bolishi mumkin emas' })
  @IsNotEmpty({ message: 'Taxmin bosh bolmasligi kerak' })
  value: number;
}
