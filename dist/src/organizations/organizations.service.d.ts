import { PrismaService } from '../database/prisma.service';
import { RegisterOrganizationDto } from './dto/register-organization.dto';
export declare class OrganizationsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    register(data: RegisterOrganizationDto): Promise<{
        message: string;
        organization: {
            name: string;
            type: string;
            email: string;
            phone: string;
            whatsapp: string;
            city: string;
            state: string;
            description: string | null;
            id: string;
            createdAt: Date;
        };
    }>;
}
