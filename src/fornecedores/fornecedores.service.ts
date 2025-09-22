import { Injectable, Param } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Fornecedor } from './models/fornecedor';
import { lerArquivoXLSX } from './helpers/readFile';
import { Produto } from 'src/produtos/models/produto';
import { create } from 'domain';
import { createUUID } from './helpers/createUUID';

@Injectable()
export class FornecedoresService {
    constructor(
        @InjectRepository(Fornecedor)
        private fornecedorRepository: Repository<Fornecedor>,
        @InjectRepository(Produto)
        private produtoRepository: Repository<Produto>,
    ) { }

    async getFornecedores() {
        return await this.fornecedorRepository.find();
    }

    async getFornecedorById(id: string) {
        return await this.fornecedorRepository.findOne({ where: { id } });
    }

    async createFornecedor(data: Partial<Fornecedor>) {
        const fornecedor = this.fornecedorRepository.create(data);
        return await this.fornecedorRepository.save(fornecedor);
    }

    async deleteFornecedor(id: string) {
        return await this.fornecedorRepository.delete(id);
    }

    async updateFornecedor(id: string, data: Partial<Fornecedor>) {
        await this.fornecedorRepository.update(id, data);
        return await this.getFornecedorById(id);
    }

    async uploadPlanilha(file: Express.Multer.File, fornecedorid: string) {
        try {
            const fornecedor = await this.getFornecedorById(fornecedorid);
            if (!fornecedor) {
                throw new Error('Fornecedor não encontrado');
            }

            const data = lerArquivoXLSX(file.path);
            if (!data || data.length === 0) {
                throw new Error('Nenhum produto encontrado no arquivo');
            }

            const produtos: Partial<Produto>[] = data.map((produto, index) => {
                // Processar preço (converter vírgula para ponto)
                let precoUnitario = 0;
                if (produto.PRECO_UNITARIO) {
                    const precoStr = String(produto.PRECO_UNITARIO).replace(',', '.');
                    precoUnitario = parseFloat(precoStr) || 0;
                }

                const qtdeMinima = produto.QTDE_MINIMA

                // Processar MVA (padrão: 0)
                const mva = produto.MVA ? parseFloat(String(produto.MVA)) : 0;

                // Processar importado (padrão: false)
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
                    planilhaID: createUUID(),
                };
            }).filter(produto => produto.ean && produto.descricao && produto.precoUnitario); // Filtrar produtos válidos

            console.log('Produtos processados:', produtos.length);

            if (produtos.length === 0) {
                throw new Error('Nenhum produto válido encontrado no arquivo');
            }

            // Verificar se já existem produtos deste fornecedor para evitar duplicatas do mesmo fornecedor
            const produtosExistentes = await this.produtoRepository.find({
                where: { fornecedorIds: fornecedorid }
            });

            const eansExistentes = new Set(produtosExistentes.map(p => p.ean));

            // Filtrar apenas produtos que ainda não existem para este fornecedor
            const produtosNovos = produtos.filter(produto => produto.ean && !eansExistentes.has(produto.ean));

            if (produtosNovos.length === 0) {
                console.log('Todos os produtos já existem para este fornecedor');
                return produtosExistentes;
            }

            // Criar e salvar apenas os produtos novos
            const createdProdutos = this.produtoRepository.create(produtosNovos);
            const savedProdutos = await this.produtoRepository.save(createdProdutos);

            // Atualizar contador de produtos do fornecedor
            fornecedor.productsLength = (fornecedor.productsLength || 0) + savedProdutos.length;
            fornecedor.numArquivos = (fornecedor.numArquivos || 0) + 1;
            await this.fornecedorRepository.save(fornecedor);

            console.log('Produtos salvos com sucesso:', savedProdutos.length);
            return savedProdutos;

        } catch (error) {
            console.error('Erro ao processar arquivo:', error);
            throw new Error(`Erro ao processar arquivo: ${error.message}`);
        }
    }

    getProductsByFornecedorId(id: string) {
        return this.produtoRepository.createQueryBuilder('produto')
            .where("produto.fornecedorIds LIKE :id", { id: `%${id}%` })
            .getMany();
    }

    async deletePlanilha(id: string) {
        return await this.produtoRepository.delete({ planilhaID: id });
    }

}
