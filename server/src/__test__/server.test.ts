import { connectDB } from "../server";
import db from "../config/db";


jest.mock('../config/db')
describe('connectDB', () => {
    it('should handle database connectin error', async () => {
        //spyOn: para revisar una funccion, necesita el objeto y metodo, entra a authenticate y con mock niega la promesa lo que hace que brinque del try al catch 
        jest.spyOn(db, 'authenticate')
        .mockRejectedValueOnce(new Error('Hubo un error al conectar a la BD'))
        //segundo espia para el catch
        const consoleSpy = jest.spyOn(console, 'log')

        //ya creados llamas la función
        await connectDB()


        //se espera que nuestro espia 2 contenga eso
        expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('Hubo un error al conectar a la B'))

       

    })
})