import {
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { RegisterOrganizationDto } from './dto/register-organization.dto';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class OrganizationsService {
  constructor(private readonly prisma: PrismaService) {}

  async register(data: RegisterOrganizationDto) {
    const existingOrganization = await this.prisma.organization.findUnique({
      where: {
        email: data.email,
      },
    });

    if (existingOrganization) {
      throw new ConflictException('Este e-mail já está cadastrado.');
    }

    const passwordHash = await bcrypt.hash(data.password, 10);

    const organization = await this.prisma.organization.create({
      data: {
        name: data.name,
        type: data.type,
        email: data.email,
        passwordHash,
        phone: data.phone,
        whatsapp: data.whatsapp,
        city: data.city,
        state: data.state.toUpperCase(),
        description: data.description,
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

    return {
      message: 'Organização cadastrada com sucesso.',
      organization,
    };
  }
}