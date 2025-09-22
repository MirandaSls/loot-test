import { type Fornecedor } from './models/fornecedor';
import { FornecedoresService } from './fornecedores.service';
import { CreateFornecedoresDto } from './dto/createFornecedores.dto';
export declare class FornecedoresController {
    private service;
    constructor(service: FornecedoresService);
    getFornecedores(): Promise<Fornecedor[]>;
    getFornecedorById(id: string): Promise<Fornecedor | null>;
    createFornecedor(data: CreateFornecedoresDto): Promise<Fornecedor>;
    deleteFornecedor(id: string): Promise<import("typeorm").DeleteResult>;
    updateFornecedor(id: string, data: Partial<CreateFornecedoresDto>): Promise<Fornecedor | null>;
    uploadFile(file: Express.Multer.File, body: {
        fornecedorid: string;
    }): Promise<{
        success: boolean;
        message: string;
        totalProdutos: number;
        fornecedor: string;
        detalhes: string;
    }>;
    getProductsByFornecedorId(id: string): Promise<import("../produtos/models/produto").Produto[]>;
    deletePlanilha(id: string): Promise<import("typeorm").DeleteResult>;
}
