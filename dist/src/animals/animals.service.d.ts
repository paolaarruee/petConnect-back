import { PrismaService } from '../database/prisma.service';
import { CreateAnimalDto } from './dto/create-animal.dto';
import { UpdateAnimalDto } from './dto/update-animal.dto';
export declare class AnimalsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(organizationId: string, data: CreateAnimalDto): Promise<{
        id: string;
        name: string;
        description: string;
        createdAt: Date;
        organizationId: string;
        species: string;
        breed: string | null;
        sex: string;
        size: string;
        age: string | null;
        imageUrl: string | null;
        status: string;
    }>;
    findAll(organizationId: string, filters?: {
        species?: string;
        size?: string;
        status?: string;
    }): Promise<{
        id: string;
        name: string;
        description: string;
        createdAt: Date;
        organizationId: string;
        species: string;
        breed: string | null;
        sex: string;
        size: string;
        age: string | null;
        imageUrl: string | null;
        status: string;
    }[]>;
    findOne(id: string, organizationId: string): Promise<{
        id: string;
        name: string;
        description: string;
        createdAt: Date;
        organizationId: string;
        species: string;
        breed: string | null;
        sex: string;
        size: string;
        age: string | null;
        imageUrl: string | null;
        status: string;
    }>;
    update(id: string, organizationId: string, data: UpdateAnimalDto): Promise<{
        id: string;
        name: string;
        description: string;
        createdAt: Date;
        organizationId: string;
        species: string;
        breed: string | null;
        sex: string;
        size: string;
        age: string | null;
        imageUrl: string | null;
        status: string;
    }>;
    remove(id: string, organizationId: string): Promise<{
        message: string;
    }>;
}
