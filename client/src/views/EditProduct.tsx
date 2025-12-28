import { Link, Form, useActionData, useLoaderData } from "react-router-dom"
import ErrorMessage from "../components/ErrorMessage"
import type { Product } from "../types"
import { ProductForm } from "../components/ProductForm"


const availabilityOptions = [
    { name: 'Disponible', value: true },
    { name: 'No Disponible', value: false }
]

export const EditProduct = () => {

    //puedes extraer con useActionData todo lo que action retorne un formulario
    const error = useActionData() as string | null
    //puedes extraer con useLoaderData todo lo que Loader retorne una api
    const product = useLoaderData() as Product



    return (
        <>
            <div className="flex justify-between">
                <h2 className="font-extrabold text-gray-500 text-4xl ">Editar Producto</h2>
                <Link
                    to="/"
                    className="bg-blue-700 p-3 text-white rounded-md text-xs font-bold"
                >
                    Volver a Productos
                </Link>
            </div>
            {
                error && <ErrorMessage>{error}</ErrorMessage>
            }
            <Form
                className="mt-10"
                method="POST"

            >
                <ProductForm
                    product={product} />

                <div className="mb-4">
                    <label
                        className="text-gray-800"
                        htmlFor="availability"
                    >Disponibilidad:</label>
                    <select
                        id="availability"
                        className="mt-2 block w-full p-3 bg-gray-50"
                        name="availability"
                        defaultValue={product?.availability.toString()}
                    >
                        {availabilityOptions.map(option => (
                            <option key={option.name} value={option.value.toString()}>{option.name}</option>
                        ))}
                    </select>
                </div>

                <input
                    type="submit"
                    className="mt-5 w-full bg-indigo-600 p-2 text-white font-bold text-lg cursor-pointer rounded"
                    value="Guardar Cambios"
                />
            </Form>
        </>

    )
}
