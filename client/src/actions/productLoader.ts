import { redirect, type LoaderFunctionArgs } from "react-router-dom"
import { getProductById, getProducts } from "../services/ProductService"

//loader se usa cuando quieres obtener informacion de un API
export async function getproductsLoader() {
    const products = await getProducts()
    return products
}

export async function getProductByIdLoader({ params }: LoaderFunctionArgs) {
    if (params.id !== undefined) {
       const product = await getProductById(+params.id)
      if(!product){
       /// throw new Response('', {status: 404, statusText:'No Encontrdo'})
       return redirect('/')
      }
      return product
    }
}