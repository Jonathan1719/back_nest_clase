import { Injectable } from '@nestjs/common';
import { parse } from 'dotenv';
import * as fs from 'fs';

@Injectable()
export class ConfigService {
    private readonly envConfig: {[key:string]:string}
    constructor(){
        const env= process.env.NODE_ENV || 'development'
        const envFilePath= `${__dirname}/../../../.env${env}`
        console.log("*********", envFilePath)
        if(env === 'development'){
            const envFilePath= __dirname +'/../../.env.development'
            const existsPath = fs.existsSync(envFilePath)
            if(!existsPath){
                console.log('.env.development no existe DEVELOPMENT')
                process.exit(0)
            }
            this.envConfig=parse(fs.readFileSync(envFilePath))
        }
        else
        {
            const envFilePath= __dirname +'/../../.env.prodution'
            const existsPath = fs.existsSync(envFilePath)
            if(!existsPath){
                console.log('.env.production no existe PRODUCTION')
                process.exit(0)
            }
            this.envConfig=parse(fs.readFileSync(envFilePath))
        }
    }
    get(key: string):string{
        return this.envConfig[key];
    }
}
