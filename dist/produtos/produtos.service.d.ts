import { Repository } from 'typeorm';
import { Produto } from './models/produto';
export declare class ProdutosService {
    private produtoRepository;
    constructor(produtoRepository: Repository<Produto>);
    getAllProdutos(): Promise<Produto[]>;
    getProdutoById(id: string): Promise<Produto | null>;
    createProduto(data: Partial<Produto>): Promise<Produto>;
    deleteProduto(id: string): Promise<import("typeorm").DeleteResult>;
}
