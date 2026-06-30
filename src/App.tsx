import { createBrowserRouter } from 'react-router-dom'

import Cart from './pages/cart'
import Home from './pages/home'
import Layout from './components/layout'
import Details from './pages/details'


const router = createBrowserRouter([{
  /* É o componente que contém o Header e o Outlet */
  element: <Layout />,

  /* todas as páginas que podem aparecer no Outlet */
  children: [
    {
      path: '/',
      element: <Home />
    },

    {
      path: '/cart',
      element: <Cart />
    },
    {
      path: '/details',
      element: <Details />
    },
    {
      path: '/item/:id',
      element: <Details />
    }
  ]
}])

export { router }
