import server from "./server";
import colors from 'colors'
//el puerto en el que se abre la pagina

const port = process.env.PORT || 4000
server.listen(port, () => {
    console.log(colors.cyan.bold(`REST API en el puerto 4000`))
})