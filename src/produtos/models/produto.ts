import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class Produto {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    ean: string;

    @Column()
    sku: string;

    @Column()
    descricao: string;

    @Column("float")
    precoUnitario: number;

    @Column("int")
    qtdeMinima: number;

    @Column()
    ncm: string;

    @Column("float")
    mva: number;

    @Column()
    importado: boolean;

    @Column()
    urlProduto: string;

    @Column()
    urlImagem: string;

    @Column("simple-array", { nullable: true })
    fornecedorIds: string[];

    @Column()
    planilhaID: string;
}