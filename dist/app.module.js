"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const fornecedores_controller_1 = require("./fornecedores/fornecedores.controller");
const fornecedores_module_1 = require("./fornecedores/fornecedores.module");
const produtos_controller_1 = require("./produtos/produtos.controller");
const produtos_module_1 = require("./produtos/produtos.module");
const typeorm_1 = require("@nestjs/typeorm");
const fornecedor_1 = require("./fornecedores/models/fornecedor");
const produto_1 = require("./produtos/models/produto");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            fornecedores_module_1.FornecedoresModule,
            produtos_module_1.ProdutosModule,
            typeorm_1.TypeOrmModule.forRoot({
                type: 'sqlite',
                database: 'db/sqlite.db',
                entities: [fornecedor_1.Fornecedor, produto_1.Produto],
                synchronize: true,
                logging: true,
                autoLoadEntities: true,
            })
        ],
        controllers: [app_controller_1.AppController, fornecedores_controller_1.FornecedoresController, produtos_controller_1.ProdutosController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map