export declare enum AnimalSpecies {
    CACHORRO = "CACHORRO",
    GATO = "GATO",
    OUTRO = "OUTRO"
}
export declare enum AnimalSex {
    MACHO = "MACHO",
    FEMEA = "FEMEA",
    NAO_INFORMADO = "NAO_INFORMADO"
}
export declare enum AnimalSize {
    PEQUENO = "PEQUENO",
    MEDIO = "MEDIO",
    GRANDE = "GRANDE"
}
export declare enum AnimalStatus {
    DISPONIVEL = "DISPONIVEL",
    EM_TRATAMENTO = "EM_TRATAMENTO",
    ADOTADO = "ADOTADO"
}
export declare class CreateAnimalDto {
    name: string;
    species: AnimalSpecies;
    breed?: string;
    sex: AnimalSex;
    size: AnimalSize;
    age?: string;
    description: string;
    imageUrl?: string;
    status?: AnimalStatus;
}
