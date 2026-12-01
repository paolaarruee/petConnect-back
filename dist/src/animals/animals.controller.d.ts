import { AnimalsService } from './animals.service';
import { CreateAnimalDto } from './dto/create-animal.dto';
import { UpdateAnimalDto } from './dto/update-animal.dto';
export declare class AnimalsController {
    private readonly animalsService;
    constructor(animalsService: AnimalsService);
    create(data: CreateAnimalDto, request: any): Promise<{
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
    findAll(request: any, species?: string, size?: string, status?: string): Promise<{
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
    findOne(id: string, request: any): Promise<{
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
    update(id: string, data: UpdateAnimalDto, request: any): Promise<{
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
    remove(id: string, request: any): Promise<{
        message: string;
    }>;
}
