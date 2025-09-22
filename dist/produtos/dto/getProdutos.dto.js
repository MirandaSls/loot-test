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
exports.GetProdutosDto = void 0;
const openapi = require("@nestjs/swagger");
const swagger_1 = require("@nestjs/swagger");
class GetProdutosDto {
    sku;
    ean;
    descricao;
    precoUnitario;
    qtdeMinima;
    ncm;
    mva;
    importado;
    urlProduto;
    urlImagem;
    fornecedorIds;
    planilhaID;
    static _OPENAPI_METADATA_FACTORY() {
        return { sku: { required: true, type: () => String }, ean: { required: true, type: () => String }, descricao: { required: true, type: () => String }, precoUnitario: { required: true, type: () => Number }, qtdeMinima: { required: true, type: () => Number }, ncm: { required: true, type: () => String }, mva: { required: true, type: () => Number }, importado: { required: true, type: () => Boolean }, urlProduto: { required: true, type: () => String }, urlImagem: { required: true, type: () => String }, fornecedorIds: { required: true, type: () => [Number] }, planilhaID: { required: true, type: () => String } };
    }
}
exports.GetProdutosDto = GetProdutosDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], GetProdutosDto.prototype, "sku", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], GetProdutosDto.prototype, "ean", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], GetProdutosDto.prototype, "descricao", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], GetProdutosDto.prototype, "precoUnitario", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], GetProdutosDto.prototype, "qtdeMinima", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], GetProdutosDto.prototype, "ncm", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], GetProdutosDto.prototype, "mva", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Boolean)
], GetProdutosDto.prototype, "importado", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], GetProdutosDto.prototype, "urlProduto", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], GetProdutosDto.prototype, "urlImagem", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Array)
], GetProdutosDto.prototype, "fornecedorIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], GetProdutosDto.prototype, "planilhaID", void 0);
//# sourceMappingURL=getProdutos.dto.js.map