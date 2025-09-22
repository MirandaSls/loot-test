import { Repository } from 'typeorm';
import { Fornecedor } from './models/fornecedor';
import { Produto } from 'src/produtos/models/produto';
export declare class FornecedoresService {
    private fornecedorRepository;
    private produtoRepository;
    constructor(fornecedorRepository: Repository<Fornecedor>, produtoRepository: Repository<Produto>);
    getFornecedores(): Promise<Fornecedor[]>;
    getFornecedorById(id: string): Promise<Fornecedor | null>;
    createFornecedor(data: Partial<Fornecedor>): Promise<Fornecedor>;
    deleteFornecedor(id: string): Promise<import("typeorm").DeleteResult>;
    updateFornecedor(id: string, data: Partial<Fornecedor>): Promise<Fornecedor | null>;
    uploadPlanilha(file: Express.Multer.File, fornecedorid: string): Promise<Produto[]>;
    getProductsByFornecedorId(id: string): Promise<Produto[]>;
    deletePlanilha(id: string): Promise<import("typeorm").DeleteResult>;
}
