import { Form, Link, redirect, type ActionFunctionArgs, useFetcher } from "react-router-dom"
import type { Product } from "../types"
import { formatCurrency } from "../utils"
import { deleteProduct} from "../services/ProductService"

type ProductDetailsType = {
    produc: Product

}

export async function action({ params }: ActionFunctionArgs) {
    if (params.id !== undefined) {
        await deleteProduct(+params.id)
    }
    return redirect('/')
}
export const ProductDetails = ({ produc }: ProductDetailsType) => {
    const fetcher = useFetcher()
    const disponibilidad = produc.availability 
    return (
        <tr className="border-b ">
            <td className="p-3 text-lg text-gray-800">
                {produc.name}
            </td>
            <td className="p-3 text-lg text-gray-800">
                {formatCurrency(produc.price)}
            </td>
            <td className="p-3 text-lg text-gray-800">
                <fetcher.Form
                    method="POST"
                >
                    <button
                        type="submit"
                        name="id"
                        value={produc.id}
                        className={`${disponibilidad ? 'text-black' : 'text-red-600'}
                    rounded-lg text-xs uppercase font-bold w-full border ${disponibilidad ? ' border-b-gray-500' : 'border-red-300'} hover:cursor-pointer p-2`}
                    >
                        {disponibilidad? 'Disponible' : 'No Disponible'}
                    </button>

                </fetcher.Form>
            </td>
            <td className="p-3 text-lg text-gray-800 ">
                <div className="flex gap-2 items-center">
                    <Link
                        to={`/productos/${produc.id}/editar`}
                        className="bg-blue-700 p-2 w-full text-center text-white rounded-md text-xs font-bold uppercase"
                    >
                        Editar
                    </Link>
                    <Form
                        className="w-full"
                        action={`productos/${produc.id}/eliminar`}
                        method="POST"
                        onSubmit={(e) => {
                            if (!confirm('¿Estas seguro de querer eliminar eso?')) {
                                e.preventDefault()
                            }
                        }}
                    >
                        <input
                            type="submit"
                            value='Eliminar'
                            className="bg-red-700 p-2 w-full text-center text-white rounded-md text-xs font-bold uppercase cursor-pointer"
                        />

                    </Form>
                </div>
            </td>
        </tr>
    )
}
