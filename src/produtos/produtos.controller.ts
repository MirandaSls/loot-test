import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { ProdutosService } from './produtos.service';
import type { Produto } from './models/produto';

@Controller('produtos')
export class ProdutosController {
    constructor(private service: ProdutosService) { }

    @Get()
    async getAllProdutos(): Promise<Produto[]> {
        return await this.service.getAllProdutos();
    }

    @Get('/:id')
    async getProdutoById(@Param('id') id: string) {
        return await this.service.getProdutoById(id);
    }

    @Post()
    async createProduto(@Body() data: Partial<Produto>) {
        return await this.service.createProduto(data);
    }

    @Delete('/:id')
    async deleteProduto(@Param('id') id: string) {
        return await this.service.deleteProduto(id);
    }
}
