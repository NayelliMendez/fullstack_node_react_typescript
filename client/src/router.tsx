import {createBrowserRouter} from 'react-router-dom'
import { Layout } from './layout/Layout'
import {  Products } from './views/Products'
import { NewProduct } from './views/NewProduct'
import { productPatchAction, productAction} from './actions/productActions'
import { EditProduct } from './views/EditProduct'
import {  action as deleteProduct } from './components/ProductDetails'
import { getProductByIdLoader, getproductsLoader } from './actions/productLoader'

export const router = createBrowserRouter([

    //index porque se mostrara en el path principal
    //Layout para que se muestren las paginas hijos con el formato de layout
    //loader y action son las funciones de cada componente respectivamente
    {
        path: '/',
        element: <Layout />,
        children:[
            {
                index: true,
                element: <Products/>,
                loader: getproductsLoader,
                action: productPatchAction,
                
            },
            {
                path:'/productos/nuevo',
                element: <NewProduct/>,
                action: productAction
            },

            {
                path:'productos/:id/editar',
                element: <EditProduct />,
                loader: getProductByIdLoader,
                action: productAction
            },
            {
                path:'productos/:id/eliminar',
                action: deleteProduct
            }
        ]
    }
])