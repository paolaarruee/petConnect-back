import { PrismaService } from './prisma.service';
export declare class DatabaseController {
    private readonly prisma;
    constructor(prisma: PrismaService);
    checkConnection(): Promise<{
        status: string;
        database: string;
        message: string;
    }>;
}
