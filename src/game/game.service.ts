import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class GameService {
  constructor(private prisma: PrismaService) {}

  async startGame(userId: number) {
    try {
      const randomNumber = Math.floor(Math.random() * 100) + 1;

      return await this.prisma.game.create({
        data: {
          userId,
          number: randomNumber,
          finished: false,
        },
      });
    } catch (error) {
      throw new Error(`Oyin boshlashda xatolik: ${error.message}`);
    }
  }

  async makeGuess(gameId: number, value: number) {
    try {
      const game = await this.prisma.game.findUnique({
        where: { id: gameId },
        include: { guesses: true },
      });

      if (!game) {
        throw new Error('Oyin topilmadi');
      }
      if (game.finished) {
        throw new Error('Oyin allaqachon tugagan');
      }

      let result: string;
      if (value === game.number) {
        result = 'togri';
        await this.prisma.game.update({
          where: { id: gameId },
          data: { finished: true },
        });
      } else if (value < game.number) {
        result = 'kichik';
      } else {
        result = 'katta';
      }

      const guess = await this.prisma.guess.create({
        data: {
          gameId,
          value,
          result,
        },
      });

      return guess;
    } catch (error) {
      throw new Error(`Taxmin kiritishda xatolik: ${error.message}`);
    }
  }

  async getGameHistory(gameId: number) {
    try {
      return await this.prisma.game.findUnique({
        where: { id: gameId },
        include: { guesses: true, user: true },
      });
    } catch (error) {
      throw new Error(`Oyin tarixini olishda xatolik: ${error.message}`);
    }
  }
}
