import * as XLSX from 'xlsx';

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

export function lerArquivoXLSX(caminhoArquivo: string): ProdutoXLSX[] {
    const workbook = XLSX.readFile(caminhoArquivo);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const data: ProdutoXLSX[] = XLSX.utils.sheet_to_json(sheet, { defval: '' });
    return data;
}