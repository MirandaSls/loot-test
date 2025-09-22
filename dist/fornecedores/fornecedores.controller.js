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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FornecedoresController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const multer_1 = require("multer");
const path_1 = require("path");
const fornecedores_service_1 = require("./fornecedores.service");
const createFornecedores_dto_1 = require("./dto/createFornecedores.dto");
let FornecedoresController = class FornecedoresController {
    service;
    constructor(service) {
        this.service = service;
    }
    async getFornecedores() {
        return await this.service.getFornecedores();
    }
    async getFornecedorById(id) {
        return await this.service.getFornecedorById(id);
    }
    async createFornecedor(data) {
        return await this.service.createFornecedor(data);
    }
    async deleteFornecedor(id) {
        return await this.service.deleteFornecedor(id);
    }
    async updateFornecedor(id, data) {
        return await this.service.updateFornecedor(id, data);
    }
    async uploadFile(file, body) {
        try {
            console.log('=== INÍCIO DO UPLOAD ===');
            console.log('Arquivo recebido:', file ? file.originalname : 'NENHUM');
            console.log('Body recebido:', body);
            if (!file) {
                console.log('ERRO: Nenhum arquivo foi enviado');
                throw new Error('Nenhum arquivo foi enviado. Certifique-se de enviar o arquivo no campo "file"');
            }
            if (!body.fornecedorid) {
                console.log('ERRO: fornecedorid não fornecido');
                throw new Error('fornecedorid é obrigatório');
            }
            console.log('Arquivo válido:', file.originalname);
            console.log('Tamanho do arquivo:', file.size, 'bytes');
            console.log('MIME type:', file.mimetype);
            console.log('Fornecedor ID:', body.fornecedorid);
            const fornecedor = await this.service.getFornecedorById(body.fornecedorid);
            if (!fornecedor) {
                throw new Error('Fornecedor não encontrado');
            }
            console.log('Fornecedor encontrado:', fornecedor.nome);
            const resultado = await this.service.uploadPlanilha(file, body.fornecedorid);
            console.log('Upload concluído com sucesso!');
            return {
                success: true,
                message: `${resultado.length} produtos processados com sucesso`,
                totalProdutos: resultado.length,
                fornecedor: fornecedor.nome,
                detalhes: "Produtos novos foram criados e produtos existentes foram atualizados"
            };
        }
        catch (error) {
            console.error('=== ERRO NO UPLOAD ===');
            console.error('Erro:', error.message);
            console.error('Stack:', error.stack);
            throw new Error(`Erro no upload: ${error.message}`);
        }
    }
    async getProductsByFornecedorId(id) {
        return await this.service.getProductsByFornecedorId(id);
    }
    async deletePlanilha(id) {
        return await this.service.deletePlanilha(id);
    }
};
exports.FornecedoresController = FornecedoresController;
__decorate([
    (0, common_1.Get)(),
    openapi.ApiResponse({ status: 200, type: [require("./models/fornecedor").Fornecedor] }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], FornecedoresController.prototype, "getFornecedores", null);
__decorate([
    (0, common_1.Get)('/:id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FornecedoresController.prototype, "getFornecedorById", null);
__decorate([
    (0, common_1.Post)(),
    openapi.ApiResponse({ status: 201, type: require("./models/fornecedor").Fornecedor }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [createFornecedores_dto_1.CreateFornecedoresDto]),
    __metadata("design:returntype", Promise)
], FornecedoresController.prototype, "createFornecedor", null);
__decorate([
    (0, common_1.Delete)('/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FornecedoresController.prototype, "deleteFornecedor", null);
__decorate([
    (0, common_1.Put)('/:id'),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], FornecedoresController.prototype, "updateFornecedor", null);
__decorate([
    (0, common_1.Post)('upload'),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('file', {
        storage: (0, multer_1.diskStorage)({
            destination: './uploads',
            filename: (req, file, callback) => {
                const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
                const ext = (0, path_1.extname)(file.originalname);
                const filename = `file-${uniqueSuffix}${ext}`;
                callback(null, filename);
            },
        }),
        fileFilter: (req, file, callback) => {
            console.log('Arquivo recebido:', file.originalname, 'MIME:', file.mimetype);
            if (file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
                file.mimetype === 'application/vnd.ms-excel' ||
                file.originalname.endsWith('.xlsx') ||
                file.originalname.endsWith('.xls') ||
                file.originalname.endsWith('.csv')) {
                callback(null, true);
            }
            else {
                console.log('Tipo de arquivo não permitido:', file.mimetype);
                callback(new Error('Apenas arquivos Excel (.xlsx, .xls) ou CSV são permitidos'), false);
            }
        },
        limits: {
            fileSize: 10 * 1024 * 1024,
        },
    })),
    openapi.ApiResponse({ status: 201 }),
    __param(0, (0, common_1.UploadedFile)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], FornecedoresController.prototype, "uploadFile", null);
__decorate([
    (0, common_1.Get)('/:id/produtos'),
    openapi.ApiResponse({ status: 200, type: [require("../produtos/models/produto").Produto] }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FornecedoresController.prototype, "getProductsByFornecedorId", null);
__decorate([
    (0, common_1.Delete)('upload/:id'),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], FornecedoresController.prototype, "deletePlanilha", null);
exports.FornecedoresController = FornecedoresController = __decorate([
    (0, common_1.Controller)('fornecedores'),
    __metadata("design:paramtypes", [fornecedores_service_1.FornecedoresService])
], FornecedoresController);
//# sourceMappingURL=fornecedores.controller.js.map