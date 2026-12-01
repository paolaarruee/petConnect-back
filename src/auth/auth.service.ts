
import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../database/prisma.service';
import { LoginDto } from './dto/login.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  async login(data: LoginDto) {
    // Busca a organização pelo e-mail
    const organization = await this.prisma.organization.findUnique({
      where: {
        email: data.email,
      },
    });

    // Verifica se a organização existe
    if (!organization) {
      throw new UnauthorizedException(
        'E-mail ou senha inválidos.',
      );
    }

    // Compara a senha com o hash salvo no banco
    const passwordIsValid = await bcrypt.compare(
      data.password,
      organization.passwordHash,
    );

    if (!passwordIsValid) {
      throw new UnauthorizedException(
        'E-mail ou senha inválidos.',
      );
    }

    // Dados que serão armazenados no token
    const payload = {
      sub: organization.id,
      email: organization.email,
    };

    // Gera o JWT
    const accessToken = await this.jwtService.signAsync(payload);

    return {
      message: 'Login realizado com sucesso.',
      access_token: accessToken,
      organization: {
        id: organization.id,
        name: organization.name,
        type: organization.type,
        email: organization.email,
      },
    };
  }

  async getProfile(organizationId: string) {
    const organization = await this.prisma.organization.findUnique({
      where: {
        id: organizationId,
      },
      select: {
        id: true,
        name: true,
        type: true,
        email: true,
        phone: true,
        whatsapp: true,
        city: true,
        state: true,
        description: true,
        createdAt: true,
      },
    });

    if (!organization) {
      throw new UnauthorizedException(
        'Organização não encontrada.',
      );
    }

    return organization;
  }
}
