import { EFornecedoresCategoria } from "../enum/EFornecedoresCategoria";
export declare class CreateFornecedoresDto {
    id: string;
    nome: string;
    email: string;
    telefone: string;
    endereco: string;
    site: string;
    CNPJ: string;
    categoria: EFornecedoresCategoria;
    produtsLength: number;
    numArquivos: number;
    notas: string[];
}
