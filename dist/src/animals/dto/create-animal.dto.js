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
exports.CreateAnimalDto = exports.AnimalStatus = exports.AnimalSize = exports.AnimalSex = exports.AnimalSpecies = void 0;
const class_validator_1 = require("class-validator");
var AnimalSpecies;
(function (AnimalSpecies) {
    AnimalSpecies["CACHORRO"] = "CACHORRO";
    AnimalSpecies["GATO"] = "GATO";
    AnimalSpecies["OUTRO"] = "OUTRO";
})(AnimalSpecies || (exports.AnimalSpecies = AnimalSpecies = {}));
var AnimalSex;
(function (AnimalSex) {
    AnimalSex["MACHO"] = "MACHO";
    AnimalSex["FEMEA"] = "FEMEA";
    AnimalSex["NAO_INFORMADO"] = "NAO_INFORMADO";
})(AnimalSex || (exports.AnimalSex = AnimalSex = {}));
var AnimalSize;
(function (AnimalSize) {
    AnimalSize["PEQUENO"] = "PEQUENO";
    AnimalSize["MEDIO"] = "MEDIO";
    AnimalSize["GRANDE"] = "GRANDE";
})(AnimalSize || (exports.AnimalSize = AnimalSize = {}));
var AnimalStatus;
(function (AnimalStatus) {
    AnimalStatus["DISPONIVEL"] = "DISPONIVEL";
    AnimalStatus["EM_TRATAMENTO"] = "EM_TRATAMENTO";
    AnimalStatus["ADOTADO"] = "ADOTADO";
})(AnimalStatus || (exports.AnimalStatus = AnimalStatus = {}));
class CreateAnimalDto {
}
exports.CreateAnimalDto = CreateAnimalDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], CreateAnimalDto.prototype, "name", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(AnimalSpecies),
    __metadata("design:type", String)
], CreateAnimalDto.prototype, "species", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], CreateAnimalDto.prototype, "breed", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(AnimalSex),
    __metadata("design:type", String)
], CreateAnimalDto.prototype, "sex", void 0);
__decorate([
    (0, class_validator_1.IsEnum)(AnimalSize),
    __metadata("design:type", String)
], CreateAnimalDto.prototype, "size", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(50),
    __metadata("design:type", String)
], CreateAnimalDto.prototype, "age", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateAnimalDto.prototype, "description", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsUrl)({}, { message: 'Informe uma URL de imagem válida.' }),
    __metadata("design:type", String)
], CreateAnimalDto.prototype, "imageUrl", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(AnimalStatus),
    __metadata("design:type", String)
], CreateAnimalDto.prototype, "status", void 0);
//# sourceMappingURL=create-animal.dto.js.map