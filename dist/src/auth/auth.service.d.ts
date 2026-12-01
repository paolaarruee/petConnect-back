import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../database/prisma.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private readonly prisma;
    private readonly jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    login(data: LoginDto): Promise<{
        message: string;
        access_token: string;
        organization: {
            id: string;
            name: string;
            type: string;
            email: string;
        };
    }>;
    getProfile(organizationId: string): Promise<{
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
    }>;
}
