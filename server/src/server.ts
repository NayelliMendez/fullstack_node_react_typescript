import express from 'express'
import router  from './router'
import db from './config/db'
import colors  from "colors";
import swaggerUi from "swagger-ui-express";
import swaggerSpec, { swaggerUiOptions } from './config/swagger';
import cors, { CorsOptions } from 'cors';
import morgan from "morgan";


//Conectar a la base de datos
export async function connectDB() {
    try {
        await db.authenticate()
        db.sync()
        console.log(colors.blue('Conexión exitosa con la BD'))
    } catch (error) {
        console.log(error)
        console.log(colors.red.bold('Hubo un error al conectar a la BD'))
    }
}
connectDB()

//Instancia de express
const server = express()

//Permite conexiones del servio y cliente
const corsOptions: CorsOptions = {
origin: function(origin, callback){
   if(origin == process.env.FRONTEND_URL){
    callback(null, true)
   }
   else{
    callback(new Error('Error de CORS'))
   }
}
}
server.use(cors(corsOptions))


//Leer datos de formularios que manda la base de datos
server.use(express.json())

//middleware para registrar solicitudes http
server.use(morgan('dev'))

//ruta principal
server.use('/api/products', router)

//Documentar api //swaggerUiOptions funcion que creamos para cambiar logo y nombre
server.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, swaggerUiOptions ))

export default server