import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FornecedoresService } from './fornecedores.service';
import { Fornecedor } from './models/fornecedor';
import { Produto } from '../produtos/models/produto';

@Module({
  imports: [TypeOrmModule.forFeature([Fornecedor, Produto])],
  providers: [FornecedoresService],
  exports: [FornecedoresService]
})
export class FornecedoresModule { }
