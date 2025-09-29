import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam } from '@nestjs/swagger';
import { GameService } from './game.service';
import { StartGameDto } from './dto/start-game.dto';
import { GuessGameDto } from './dto/guess-game.dto';

@ApiTags('Games')
@Controller('games')
export class GameController {
  constructor(private readonly gameService: GameService) {}

  @Post('start/:userId')
  @ApiOperation({ summary: 'Yangi oyin boshlash' })
  @ApiParam({ name: 'userId', type: Number, description: 'Foydalanuvchi ID' })
  async startGame(@Param('userId') userId: number) {
    return this.gameService.startGame(Number(userId));
  }

  @Post('guess/:gameId')
  @ApiOperation({ summary: 'Oyinda taxmin qilish' })
  @ApiParam({ name: 'gameId', type: Number, description: 'Oyin ID' })
  async makeGuess(
    @Param('gameId') gameId: number,
    @Body() guessGameDto: GuessGameDto,
  ) {
    return this.gameService.makeGuess(Number(gameId), guessGameDto.value);
  }

  @Get(':gameId')
  @ApiOperation({ summary: 'Oyin tarixini olish' })
  @ApiParam({ name: 'gameId', type: Number, description: 'Oyin ID' })
  async getGameHistory(@Param('gameId') gameId: number) {
    return this.gameService.getGameHistory(Number(gameId));
  }
}
