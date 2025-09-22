import { EFornecedoresCategoria } from "../enum/EFornecedoresCategoria";
import { ApiProperty, ApiHideProperty } from "@nestjs/swagger"
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Fornecedor {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    nome: string;

    @Column()
    email: string;

    @Column()
    telefone: string;

    @Column()
    endereco: string;

    @Column()
    site: string;

    @Column()
    CNPJ: string;

    @Column({ type: "varchar" })
    categoria: EFornecedoresCategoria;

    @Column({ default: 0 })
    productsLength: number;

    @Column({ nullable: true })
    numArquivos: number;

    @Column("simple-array", { nullable: true })
    notas: string[];
}