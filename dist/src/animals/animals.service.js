"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimalsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../database/prisma.service");
let AnimalsService = class AnimalsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(organizationId, data) {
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
    async findAll(organizationId, filters) {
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
    async findOne(id, organizationId) {
        const animal = await this.prisma.animal.findFirst({
            where: {
                id,
                organizationId,
            },
        });
        if (!animal) {
            throw new common_1.NotFoundException('Animal não encontrado.');
        }
        return animal;
    }
    async update(id, organizationId, data) {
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
    async remove(id, organizationId) {
        const result = await this.prisma.animal.deleteMany({
            where: {
                id,
                organizationId,
            },
        });
        if (result.count === 0) {
            throw new common_1.NotFoundException('Animal não encontrado.');
        }
        return {
            message: 'Animal excluído com sucesso.',
        };
    }
};
exports.AnimalsService = AnimalsService;
exports.AnimalsService = AnimalsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AnimalsService);
//# sourceMappingURL=animals.service.js.map