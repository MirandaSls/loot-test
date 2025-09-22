import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FornecedoresController } from './fornecedores/fornecedores.controller';
import { FornecedoresModule } from './fornecedores/fornecedores.module';
import { ProdutosController } from './produtos/produtos.controller';
import { ProdutosModule } from './produtos/produtos.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Fornecedor } from './fornecedores/models/fornecedor';
import { Produto } from './produtos/models/produto';

@Module({
  imports: [
    FornecedoresModule,
    ProdutosModule,
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db/sqlite.db',
      entities: [Fornecedor, Produto],
      synchronize: true,
      logging: true,
      autoLoadEntities: true,
    })
  ],
  controllers: [AppController, FornecedoresController, ProdutosController],
  providers: [AppService],
})
export class AppModule { }
