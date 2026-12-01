import { Controller, Get } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Controller('database')
export class DatabaseController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('health')
  async checkConnection() {
    try {
      await this.prisma.$queryRaw`SELECT 1`;

      return {
        status: 'ok',
        database: 'connected',
        message: 'Conexão com PostgreSQL realizada com sucesso.',
      };
    } catch (error) {
      return {
        status: 'error',
        database: 'disconnected',
        message: 'Não foi possível conectar ao banco de dados.',
      };
    }
  }
}