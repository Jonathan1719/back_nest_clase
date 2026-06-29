import { Injectable } from '@nestjs/common';
import { parse } from 'dotenv';
import * as fs from 'fs';

@Injectable()
export class ConfigService {
  private readonly envConfig: { [key: string]: string };

  constructor() {
    const env = process.env.NODE_ENV || 'development';

    let envFilePath = '';

    if (env === 'development') {
      envFilePath = __dirname + '/../../../.env.development';
    } else {
      envFilePath = __dirname + '/../../../.env.production';
    }

    console.log('Ruta del .env:', envFilePath);

    if (!fs.existsSync(envFilePath)) {
      console.log(`${envFilePath} no existe`);
      process.exit(1);
    }

    this.envConfig = parse(fs.readFileSync(envFilePath));
  }

  get(key: string): string {
    return this.envConfig[key];
  }
}
