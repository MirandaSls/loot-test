import { EFornecedoresCategoria } from "../enum/EFornecedoresCategoria";
export declare class Fornecedor {
    id: string;
    nome: string;
    email: string;
    telefone: string;
    endereco: string;
    site: string;
    CNPJ: string;
    categoria: EFornecedoresCategoria;
    productsLength: number;
    numArquivos: number;
    notas: string[];
}
