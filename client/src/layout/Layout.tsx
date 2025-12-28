import {Outlet} from 'react-router-dom'

export const Layout = () => {
  return (
    //outlet para que sean los hijos
    <>
     <header className='bg-slate-800'>
        <div className='max-w-6xl ml-20 py-6'>
            <h1 className='text-white text-4xl mx-auto font-bold'>
                Administrador de Productos
            </h1>
        </div>
        </header>
        <main className='shadow m-10 p-10 max-w-6xl bg-white  '>
        <Outlet />
        </main>
     
    </>
   
  )
}
