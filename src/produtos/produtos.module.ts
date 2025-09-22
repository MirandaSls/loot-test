import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProdutosService } from './produtos.service';
import { Produto } from './models/produto';

@Module({
    imports: [TypeOrmModule.forFeature([Produto])],
    providers: [ProdutosService],
    exports: [ProdutosService]
})
export class ProdutosModule { }
