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
exports.FornecedoresService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const fornecedor_1 = require("./models/fornecedor");
const readFile_1 = require("./helpers/readFile");
const produto_1 = require("../produtos/models/produto");
const createUUID_1 = require("./helpers/createUUID");
let FornecedoresService = class FornecedoresService {
    fornecedorRepository;
    produtoRepository;
    constructor(fornecedorRepository, produtoRepository) {
        this.fornecedorRepository = fornecedorRepository;
        this.produtoRepository = produtoRepository;
    }
    async getFornecedores() {
        return await this.fornecedorRepository.find();
    }
    async getFornecedorById(id) {
        return await this.fornecedorRepository.findOne({ where: { id } });
    }
    async createFornecedor(data) {
        const fornecedor = this.fornecedorRepository.create(data);
        return await this.fornecedorRepository.save(fornecedor);
    }
    async deleteFornecedor(id) {
        return await this.fornecedorRepository.delete(id);
    }
    async updateFornecedor(id, data) {
        await this.fornecedorRepository.update(id, data);
        return await this.getFornecedorById(id);
    }
    async uploadPlanilha(file, fornecedorid) {
        try {
            const fornecedor = await this.getFornecedorById(fornecedorid);
            if (!fornecedor) {
                throw new Error('Fornecedor não encontrado');
            }
            const data = (0, readFile_1.lerArquivoXLSX)(file.path);
            if (!data || data.length === 0) {
                throw new Error('Nenhum produto encontrado no arquivo');
            }
            const produtos = data.map((produto, index) => {
                let precoUnitario = 0;
                if (produto.PRECO_UNITARIO) {
                    const precoStr = String(produto.PRECO_UNITARIO).replace(',', '.');
                    precoUnitario = parseFloat(precoStr) || 0;
                }
                const qtdeMinima = produto.QTDE_MINIMA;
                const mva = produto.MVA ? parseFloat(String(produto.MVA)) : 0;
                const importado = produto.IMPORTADO ?
                    String(produto.IMPORTADO).toLowerCase() === 'sim' : false;
                return {
                    sku: String(produto.SKU || `SKU-${index + 1}`),
                    ean: String(produto.EAN || ''),
                    descricao: String(produto.DESCRICAO || ''),
                    precoUnitario: precoUnitario,
                    qtdeMinima: qtdeMinima,
                    ncm: String(produto.NCM || ''),
                    mva: mva,
                    importado: importado,
                    urlProduto: String(produto.URL_PRODUTO || ''),
                    urlImagem: String(produto.URL_IMAGEM || ''),
                    fornecedorIds: [fornecedorid],
                    planilhaID: (0, createUUID_1.createUUID)(),
                };
            }).filter(produto => produto.ean && produto.descricao && produto.precoUnitario);
            console.log('Produtos processados:', produtos.length);
            if (produtos.length === 0) {
                throw new Error('Nenhum produto válido encontrado no arquivo');
            }
            const produtosExistentes = await this.produtoRepository.find({
                where: { fornecedorIds: fornecedorid }
            });
            const eansExistentes = new Set(produtosExistentes.map(p => p.ean));
            const produtosNovos = produtos.filter(produto => produto.ean && !eansExistentes.has(produto.ean));
            if (produtosNovos.length === 0) {
                console.log('Todos os produtos já existem para este fornecedor');
                return produtosExistentes;
            }
            const createdProdutos = this.produtoRepository.create(produtosNovos);
            const savedProdutos = await this.produtoRepository.save(createdProdutos);
            fornecedor.productsLength = (fornecedor.productsLength || 0) + savedProdutos.length;
            fornecedor.numArquivos = (fornecedor.numArquivos || 0) + 1;
            await this.fornecedorRepository.save(fornecedor);
            console.log('Produtos salvos com sucesso:', savedProdutos.length);
            return savedProdutos;
        }
        catch (error) {
            console.error('Erro ao processar arquivo:', error);
            throw new Error(`Erro ao processar arquivo: ${error.message}`);
        }
    }
    getProductsByFornecedorId(id) {
        return this.produtoRepository.createQueryBuilder('produto')
            .where("produto.fornecedorIds LIKE :id", { id: `%${id}%` })
            .getMany();
    }
    async deletePlanilha(id) {
        return await this.produtoRepository.delete({ planilhaID: id });
    }
};
exports.FornecedoresService = FornecedoresService;
exports.FornecedoresService = FornecedoresService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(fornecedor_1.Fornecedor)),
    __param(1, (0, typeorm_1.InjectRepository)(produto_1.Produto)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], FornecedoresService);
//# sourceMappingURL=fornecedores.service.js.map