import { exit } from 'node:process'
import db from '../config/db'

const clearDB = async () => {
    try {
        //borro los datos de la base de datos
        await db.sync({ force: true })
        console.log('Datos eliminados correctamente')
        //finaliza el programa con exito
        exit(0)
    } catch (error) {
        console.log(error)
        //para saber que finalizo con errores
        exit(1)
    }
}

//
if (process.argv[2] === '--clear') {
    clearDB()
}