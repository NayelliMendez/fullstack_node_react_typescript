import { Link, useLoaderData} from "react-router-dom"
import { ProductDetails } from "../components/ProductDetails"
import type { Product } from "../types"

export const Products = () => {

    const products = useLoaderData() as Product[];

    return (
        <>
            <div className="flex justify-between">
                <h2 className="font-extrabold text-gray-500 text-4xl ">Productos</h2>
                <Link
                    to="productos/nuevo"
                    className="bg-blue-700 p-3 text-white rounded-md text-xs font-bold"
                >
                    Agregar Producto
                </Link>
            </div>
            <div className="p-2">
                <table className="w-full mt-5 table-auto">
                    <thead className="bg-slate-800 text-white">
                        <tr>
                            <th className="p-2">Producto</th>
                            <th className="p-2">Precio</th>
                            <th className="p-2">Disponibilidad</th>
                            <th className="p-2">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            products.map(produc => (
                                <ProductDetails 
                                key={produc.id}
                                produc={produc}/>
                            ))
                        }
                    </tbody>
                </table>
            </div>
        </>

    )
}
