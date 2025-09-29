import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async createUser(name: string) {
    try {
      return await this.prisma.user.create({ data: { name } });
    } catch (error) {
      throw new Error(`User yaratishda xatolik: ${error.message}`);
    }
  }
}
