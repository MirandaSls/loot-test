import { ApiProperty, ApiHideProperty } from "@nestjs/swagger"

export class GetProdutosDto {
    @ApiProperty()
    sku: string;

    @ApiProperty()
    ean: string;

    @ApiProperty()
    descricao: string;

    @ApiProperty()
    precoUnitario: number;

    @ApiProperty()
    qtdeMinima: number;

    @ApiProperty()
    ncm: string;

    @ApiProperty()
    mva: number;

    @ApiProperty()
    importado: boolean;

    @ApiProperty()
    urlProduto: string;

    @ApiProperty()
    urlImagem: string;

    @ApiProperty()
    fornecedorIds: number[];

    @ApiProperty()
    planilhaID: string;
}