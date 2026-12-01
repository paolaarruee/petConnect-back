
import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
} from 'class-validator';

export enum AnimalSpecies {
  CACHORRO = 'CACHORRO',
  GATO = 'GATO',
  OUTRO = 'OUTRO',
}

export enum AnimalSex {
  MACHO = 'MACHO',
  FEMEA = 'FEMEA',
  NAO_INFORMADO = 'NAO_INFORMADO',
}

export enum AnimalSize {
  PEQUENO = 'PEQUENO',
  MEDIO = 'MEDIO',
  GRANDE = 'GRANDE',
}

export enum AnimalStatus {
  DISPONIVEL = 'DISPONIVEL',
  EM_TRATAMENTO = 'EM_TRATAMENTO',
  ADOTADO = 'ADOTADO',
}

export class CreateAnimalDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name!: string;

  @IsEnum(AnimalSpecies)
  species!: AnimalSpecies;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  breed?: string;

  @IsEnum(AnimalSex)
  sex!: AnimalSex;

  @IsEnum(AnimalSize)
  size!: AnimalSize;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  age?: string;

  @IsString()
  @IsNotEmpty()
  description!: string;

  @IsOptional()
  @IsUrl({}, { message: 'Informe uma URL de imagem válida.' })
  imageUrl?: string;

  @IsOptional()
  @IsEnum(AnimalStatus)
  status?: AnimalStatus;
}
