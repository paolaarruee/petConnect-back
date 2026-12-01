import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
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
    getProfile(request: {
        user: {
            organizationId: string;
            email: string;
        };
    }): Promise<{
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
