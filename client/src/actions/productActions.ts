import { redirect, type ActionFunctionArgs } from "react-router-dom"
import { addProduct,   patchProduct, productPatch } from "../services/ProductService"

// se usa action cuando quieres extraer datos de un formulario
//esto esta conectado con NewProduct
export async function productAction({ request, params }: ActionFunctionArgs) {
    //recuperar los datos del formulario
    const data = Object.fromEntries(await request.formData())

    let error = ''
    if (Object.values(data).includes('')) {
        error = "Todos los campos son obligatorios"
    }
    if (error.length) {
        return error
    }
    if (data.availability) {
        if(params.id !== undefined){
            await patchProduct(data, +params.id)
        }
    }
    else {
        await addProduct(data)

    }


    //redirect es una funcion que redirecciona en este caso a nuestra pagina principal
    return redirect('/')

}


export async function productPatchAction ({ request }: ActionFunctionArgs) {
    const data = Object.fromEntries(await request.formData())
        await productPatch(+data.id)
        console.log(+data.id)
        return {}
}

