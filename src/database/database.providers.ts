import { DataSource } from 'typeorm';
import { ConfigService } from '../config/config.service';

export const databaseProvider = [
  {
    provide: 'DATABASE_CONECTION_POSTSGRES',
    inject: [ConfigService],
    useFactory: (config: ConfigService) => {
      const dataSource = new DataSource({
        type: 'postgres',
        host: config.get('HOST'),
        port: +config.get('PORT_BD'),
        username: config.get('USERNAME'),
        password: config.get('PASSWORD_BD'),
        database: config.get('DATABASE'),
        entities: [
            __dirname + '/../**/*.entity{.ts,.js}',
        ]
      });

      return dataSource.initialize();
    },
  },
];