import { EFornecedoresCategoria } from "../enum/EFornecedoresCategoria";
import { ApiProperty, ApiHideProperty } from "@nestjs/swagger"

export class CreateFornecedoresDto {
    @ApiProperty()
    id: string;

    @ApiProperty()
    nome: string;

    @ApiProperty()
    email: string;

    @ApiProperty()
    telefone: string;

    @ApiProperty()
    endereco: string;

    @ApiProperty()
    site: string;

    @ApiProperty()
    CNPJ: string;

    @ApiProperty()
    categoria: EFornecedoresCategoria;

    @ApiProperty()
    produtsLength: number;

    @ApiProperty()
    numArquivos: number;

    @ApiProperty()
    notas: string[];
}   