export declare enum OrganizationType {
    ONG = "ONG",
    PROTETOR_INDEPENDENTE = "PROTETOR_INDEPENDENTE"
}
export declare class RegisterOrganizationDto {
    name: string;
    type: OrganizationType;
    email: string;
    password: string;
    phone: string;
    whatsapp: string;
    city: string;
    state: string;
    description?: string;
}
