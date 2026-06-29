import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { databaseProvider } from './database.providers';
import { ConfigModule } from '../config/config.module';
import { ConfigService } from '../config/config.service';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('HOST') || 'localhost',
        port: +config.get('PORT_BD'),
        username: config.get('USERNAME') || 'postgres',
        password: config.get('PASSWORD_BD') || '',
        database: config.get('DATABASE'),
        entities: [__dirname + '/../**/*.entity{.ts,.js}'],
        synchronize: false,
      }),
    }),
    ConfigModule,
  ],
  providers: [...databaseProvider],
  exports: [...databaseProvider],
})
export class DatabaseModule {}