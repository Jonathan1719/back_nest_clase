import { ConfigService } from "@nestjs/config";
import { DataSource } from "typeorm"

export const databaseProvider=[
    {
        provide: 'DATABASE_CONECCTION',
        inject: [ConfigService],
        useFactory:(config :ConfigService)=>{
            const dataSource= new DataSource({
                type:'postgres',
                host: config.get('HOST')||'localhost',
                port: +config.get('PORT_BD'),
                username: config.get('USERNAME')||'root',
                password: config.get('PASSWORD_BD')||'prueba',
                database: config.get('DATABASE')
            });

            return dataSource.initialize();
        }

    }
]