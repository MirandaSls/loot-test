export interface ProdutoXLSX {
    SKU: string;
    EAN: string;
    DESCRICAO: string;
    PRECO_UNITARIO: number;
    QTDE_MINIMA: number;
    NCM: string;
    MVA: number;
    IMPORTADO: string;
    URL_PRODUTO: string;
    URL_IMAGEM: string;
}
export declare function lerArquivoXLSX(caminhoArquivo: string): ProdutoXLSX[];
