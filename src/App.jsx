import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Homepage from './Pages/Homepage'
import Layout from './Components/Layout'
import ErrorPage from './UI/ErrorPage'
import CartPage from './Pages/Cart/CartPage'
import MenuPage, { loader as MenuLoader } from './Pages/Menu/MenuPage'
import OrderSuccessPage from './Pages/OrderSuccessPage'
import ProtectedRoute from './Components/ProtectedRoute'


function App() {
  const router = createBrowserRouter([
    {
      element: <Layout />,
      errorElement: <ErrorPage />,
      children: [
        { path: "/", element: <Homepage /> },
        {
          path: "/menu",
          element: (
            <ProtectedRoute>
              <MenuPage />
            </ProtectedRoute>
          ), loader: MenuLoader
        },
        {
          path: "/cart", element: (
            <ProtectedRoute>
              <CartPage />
            </ProtectedRoute>
          )
        },
        {
          path: "/cart/OrderSucces", element: (
            <ProtectedRoute>
              <OrderSuccessPage />
            </ProtectedRoute>
          )
        }
      ]
    }
  ]);

  return (
    <RouterProvider router={router} />
  )
}

export default App
