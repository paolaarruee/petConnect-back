
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../database/prisma.service';
import { CreateAnimalDto } from './dto/create-animal.dto';
import { UpdateAnimalDto } from './dto/update-animal.dto';

@Injectable()
export class AnimalsService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  // Cadastrar animal
  async create(
    organizationId: string,
    data: CreateAnimalDto,
  ) {
    return this.prisma.animal.create({
      data: {
        organizationId,
        name: data.name,
        species: data.species,
        breed: data.breed,
        sex: data.sex,
        size: data.size,
        age: data.age,
        description: data.description,
        imageUrl: data.imageUrl,
        status: data.status ?? 'DISPONIVEL',
      },
    });
  }

  // Listar animais da organização autenticada
  async findAll(
    organizationId: string,
    filters?: {
      species?: string;
      size?: string;
      status?: string;
    },
  ) {
    return this.prisma.animal.findMany({
      where: {
        organizationId,
        ...(filters?.species && {
          species: filters.species,
        }),
        ...(filters?.size && {
          size: filters.size,
        }),
        ...(filters?.status && {
          status: filters.status,
        }),
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  // Consultar um animal específico
  async findOne(
    id: string,
    organizationId: string,
  ) {
    const animal = await this.prisma.animal.findFirst({
      where: {
        id,
        organizationId,
      },
    });

    if (!animal) {
      throw new NotFoundException(
        'Animal não encontrado.',
      );
    }

    return animal;
  }

  // Atualizar animal
  async update(
    id: string,
    organizationId: string,
    data: UpdateAnimalDto,
  ) {
    await this.findOne(id, organizationId);

    return this.prisma.animal.update({
      where: {
        id,
      },
      data: {
        ...data,
      },
    });
  }

  // Excluir animal
  async remove(
    id: string,
    organizationId: string,
  ) {
    const result = await this.prisma.animal.deleteMany({
      where: {
        id,
        organizationId,
      },
    });

    if (result.count === 0) {
      throw new NotFoundException(
        'Animal não encontrado.',
      );
    }

    return {
      message: 'Animal excluído com sucesso.',
    };
  }
}
