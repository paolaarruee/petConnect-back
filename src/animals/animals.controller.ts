
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Request,
  UseGuards,
} from '@nestjs/common';

import { AnimalsService } from './animals.service';
import { CreateAnimalDto } from './dto/create-animal.dto';
import { UpdateAnimalDto } from './dto/update-animal.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('animals')
@UseGuards(JwtAuthGuard)
export class AnimalsController {
  constructor(
    private readonly animalsService: AnimalsService,
  ) {}

  // Cadastrar animal
  @Post()
  create(
    @Body() data: CreateAnimalDto,
    @Request() request: any,
  ) {
    return this.animalsService.create(
      request.user.organizationId,
      data,
    );
  }

  // Listar animais
  @Get()
  findAll(
    @Request() request: any,
    @Query('species') species?: string,
    @Query('size') size?: string,
    @Query('status') status?: string,
  ) {
    return this.animalsService.findAll(
      request.user.organizationId,
      { species, size, status },
    );
  }

  // Consultar animal por ID
  @Get(':id')
  findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @Request() request: any,
  ) {
    return this.animalsService.findOne(
      id,
      request.user.organizationId,
    );
  }

  // Atualizar animal
  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() data: UpdateAnimalDto,
    @Request() request: any,
  ) {
    return this.animalsService.update(
      id,
      request.user.organizationId,
      data,
    );
  }

  // Excluir animal
  @Delete(':id')
  remove(
    @Param('id', ParseUUIDPipe) id: string,
    @Request() request: any,
  ) {
    return this.animalsService.remove(
      id,
      request.user.organizationId,
    );
  }
}
