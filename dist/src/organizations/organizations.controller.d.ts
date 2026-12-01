import { OrganizationsService } from './organizations.service';
import { RegisterOrganizationDto } from './dto/register-organization.dto';
export declare class OrganizationsController {
    private readonly organizationsService;
    constructor(organizationsService: OrganizationsService);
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
