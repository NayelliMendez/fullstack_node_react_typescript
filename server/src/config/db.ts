import { Sequelize } from 'sequelize-typescript'
import dotenv from "dotenv";

dotenv.config()


//Configuracion con la base de datos, se agrega el External Database UR + ssl=true
 export const db = new Sequelize(process.env.DATABASE_URL!, {
    //se agrego en tsconfig experimentalDecorators": true, y emitDecoratorMetadata: true
    models:[__dirname + '/../models/**/*.ts'],
    logging: false
}
)

export default db