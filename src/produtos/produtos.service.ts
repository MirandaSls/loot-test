import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Produto } from './models/produto';

@Injectable()
export class ProdutosService {
    constructor(
        @InjectRepository(Produto)
        private produtoRepository: Repository<Produto>,
    ) { }

    async getAllProdutos() {
        return await this.produtoRepository.find();
    }

    async getProdutoById(id: string) {
        return await this.produtoRepository.findOne({ where: { ean: id } });
    }

    async createProduto(data: Partial<Produto>) {
        const produto = this.produtoRepository.create(data);
        return await this.produtoRepository.save(produto);
    }

    async deleteProduto(id: string) {
        return await this.produtoRepository.delete({ ean: id });
    }
}
