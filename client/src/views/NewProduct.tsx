import { Link, Form, useActionData } from "react-router-dom"
import ErrorMessage from "../components/ErrorMessage"
import { ProductForm } from "../components/ProductForm"

export const NewProduct = () => {
    //puedes extraer con useActionData todo lo que action retorne: return
    const error = useActionData() as string | null

    return (
        <>
            <div className="flex justify-between">
                <h2 className="font-extrabold text-gray-500 text-4xl ">Registrar Producto</h2>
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
                <ProductForm />
                
                <input
                    type="submit"
                    className="mt-5 w-full bg-indigo-600 p-2 text-white font-bold text-lg cursor-pointer rounded"
                    value="Registrar Producto"
                />
            </Form>
        </>

    )
}
