import { DataSource } from "typeorm";
import { Categoria } from "./entities/categoria.entity";
import { Inject } from "@nestjs/common";

export const categoriaProviders=[
    {
        provide:'Categoria_Repository',
        useFactory: (dataSource:DataSource)=>dataSource.getRepository(Categoria),
        inject:['DATABASE_CONECTION_POSTSGRES']
    }
]