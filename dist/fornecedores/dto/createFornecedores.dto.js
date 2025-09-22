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
exports.CreateFornecedoresDto = void 0;
const openapi = require("@nestjs/swagger");
const EFornecedoresCategoria_1 = require("../enum/EFornecedoresCategoria");
const swagger_1 = require("@nestjs/swagger");
class CreateFornecedoresDto {
    id;
    nome;
    email;
    telefone;
    endereco;
    site;
    CNPJ;
    categoria;
    produtsLength;
    numArquivos;
    notas;
    static _OPENAPI_METADATA_FACTORY() {
        return { id: { required: true, type: () => String }, nome: { required: true, type: () => String }, email: { required: true, type: () => String }, telefone: { required: true, type: () => String }, endereco: { required: true, type: () => String }, site: { required: true, type: () => String }, CNPJ: { required: true, type: () => String }, categoria: { required: true, enum: require("../enum/EFornecedoresCategoria").EFornecedoresCategoria }, produtsLength: { required: true, type: () => Number }, numArquivos: { required: true, type: () => Number }, notas: { required: true, type: () => [String] } };
    }
}
exports.CreateFornecedoresDto = CreateFornecedoresDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateFornecedoresDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateFornecedoresDto.prototype, "nome", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateFornecedoresDto.prototype, "email", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateFornecedoresDto.prototype, "telefone", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateFornecedoresDto.prototype, "endereco", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateFornecedoresDto.prototype, "site", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateFornecedoresDto.prototype, "CNPJ", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CreateFornecedoresDto.prototype, "categoria", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], CreateFornecedoresDto.prototype, "produtsLength", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], CreateFornecedoresDto.prototype, "numArquivos", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Array)
], CreateFornecedoresDto.prototype, "notas", void 0);
//# sourceMappingURL=createFornecedores.dto.js.map