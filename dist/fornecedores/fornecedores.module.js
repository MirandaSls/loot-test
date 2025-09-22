"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FornecedoresModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const fornecedores_service_1 = require("./fornecedores.service");
const fornecedor_1 = require("./models/fornecedor");
const produto_1 = require("../produtos/models/produto");
let FornecedoresModule = class FornecedoresModule {
};
exports.FornecedoresModule = FornecedoresModule;
exports.FornecedoresModule = FornecedoresModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([fornecedor_1.Fornecedor, produto_1.Produto])],
        providers: [fornecedores_service_1.FornecedoresService],
        exports: [fornecedores_service_1.FornecedoresService]
    })
], FornecedoresModule);
//# sourceMappingURL=fornecedores.module.js.map