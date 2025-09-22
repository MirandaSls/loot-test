import { ProdutosService } from './produtos.service';
import type { Produto } from './models/produto';
export declare class ProdutosController {
    private service;
    constructor(service: ProdutosService);
    getAllProdutos(): Promise<Produto[]>;
    getProdutoById(id: string): Promise<Produto | null>;
    createProduto(data: Partial<Produto>): Promise<Produto>;
    deleteProduto(id: string): Promise<import("typeorm").DeleteResult>;
}
