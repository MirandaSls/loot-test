import { Body, Controller, Delete, Get, Param, Post, Put, UseInterceptors, UploadedFile } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { type Fornecedor } from './models/fornecedor';
import { FornecedoresService } from './fornecedores.service';
import { CreateFornecedoresDto } from './dto/createFornecedores.dto';

@Controller('fornecedores')
export class FornecedoresController {
    constructor(private service: FornecedoresService) { }

    @Get()
    async getFornecedores(): Promise<Fornecedor[]> {
        return await this.service.getFornecedores();
    }

    @Get('/:id')
    async getFornecedorById(@Param('id') id: string) {
        return await this.service.getFornecedorById(id);
    }

    @Post()
    async createFornecedor(@Body() data: CreateFornecedoresDto) {
        return await this.service.createFornecedor(data);
    }

    @Delete('/:id')
    async deleteFornecedor(@Param('id') id: string) {
        return await this.service.deleteFornecedor(id);
    }

    @Put('/:id')
    async updateFornecedor(@Param('id') id: string, @Body() data: Partial<CreateFornecedoresDto>) {
        return await this.service.updateFornecedor(id, data);
    }

    @Post('upload')
    @UseInterceptors(
        FileInterceptor('file', {
            storage: diskStorage({
                destination: './uploads',
                filename: (req, file, callback) => {
                    const uniqueSuffix =
                        Date.now() + '-' + Math.round(Math.random() * 1e9);
                    const ext = extname(file.originalname);
                    const filename = `file-${uniqueSuffix}${ext}`;
                    callback(null, filename);
                },
            }),
            fileFilter: (req, file, callback) => {
                console.log('Arquivo recebido:', file.originalname, 'MIME:', file.mimetype);

                // Aceitar apenas arquivos Excel
                if (file.mimetype === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
                    file.mimetype === 'application/vnd.ms-excel' ||
                    file.originalname.endsWith('.xlsx') ||
                    file.originalname.endsWith('.xls') ||
                    file.originalname.endsWith('.csv')) {
                    callback(null, true);
                } else {
                    console.log('Tipo de arquivo não permitido:', file.mimetype);
                    callback(new Error('Apenas arquivos Excel (.xlsx, .xls) ou CSV são permitidos'), false);
                }
            },
            limits: {
                fileSize: 10 * 1024 * 1024, // 10MB
            },
        })
    )
    async uploadFile(
        @UploadedFile() file: Express.Multer.File,
        @Body() body: { fornecedorid: string }
    ) {
        try {
            console.log('=== INÍCIO DO UPLOAD ===');
            console.log('Arquivo recebido:', file ? file.originalname : 'NENHUM');
            console.log('Body recebido:', body);

            if (!file) {
                console.log('ERRO: Nenhum arquivo foi enviado');
                throw new Error('Nenhum arquivo foi enviado. Certifique-se de enviar o arquivo no campo "file"');
            }

            if (!body.fornecedorid) {
                console.log('ERRO: fornecedorid não fornecido');
                throw new Error('fornecedorid é obrigatório');
            }

            console.log('Arquivo válido:', file.originalname);
            console.log('Tamanho do arquivo:', file.size, 'bytes');
            console.log('MIME type:', file.mimetype);
            console.log('Fornecedor ID:', body.fornecedorid);

            // Verificar se o fornecedor existe
            const fornecedor = await this.service.getFornecedorById(body.fornecedorid);
            if (!fornecedor) {
                throw new Error('Fornecedor não encontrado');
            }

            console.log('Fornecedor encontrado:', fornecedor.nome);

            const resultado = await this.service.uploadPlanilha(file, body.fornecedorid);

            console.log('Upload concluído com sucesso!');

            return {
                success: true,
                message: `${resultado.length} produtos processados com sucesso`,
                totalProdutos: resultado.length,
                fornecedor: fornecedor.nome,
                detalhes: "Produtos novos foram criados e produtos existentes foram atualizados"
            };

        } catch (error) {
            console.error('=== ERRO NO UPLOAD ===');
            console.error('Erro:', error.message);
            console.error('Stack:', error.stack);
            throw new Error(`Erro no upload: ${error.message}`);
        }
    }

    @Get('/:id/produtos')
    async getProductsByFornecedorId(@Param('id') id: string) {
        return await this.service.getProductsByFornecedorId(id);
    }

    @Delete('upload/:id')
    async deletePlanilha(@Param('id') id: string) {
        return await this.service.deletePlanilha(id);
    }

}
