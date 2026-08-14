import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayout from './Layout/RootLayout'
import Home from './Components/Home/Home'
import AllProduct from './Components/AllProducts/AllProduct'
import AuthProvider from './Contexts/AuthProvider'
import Register from './Components/SocialLogin/Register'
import Login from './Components/SocialLogin/Login'
import MyProduct from './Components/MyProduct/MyProduct'
import MyBids from './Components/MyBids/MyBids'
import ProductDetails from './Components/LatestProduct/ProductDetails'
import PrivateRoute from './Contexts/PrivateRoute'
import CreateAproduct from './Components/CreateAproduct/CreateAproduct'
import Edit from './Components/MyProduct/Edit'


const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout/>,
    children: [
      {
        index: true,
        element: <Home/>
      },
      {
        path: 'allProducts',
        element: <AllProduct/>
      },
      {
        path: 'register',
        element: <Register/>
      },
      {
        path :'login',
        element: <Login/>
      },
      {
        path: 'myproducts',
        element: <MyProduct/>
      },
      {
        path: 'myBids',
        element: <MyBids/>
      },
      {
        path: 'product-details/:id',
        loader: ({params}) => fetch(`http://localhost:3000/products/${params.id}`) ,
        element: <PrivateRoute> <ProductDetails/> </PrivateRoute>
      },
      {
        path: 'createproduct',
        element: <PrivateRoute> <CreateAproduct/> </PrivateRoute>
      },
      {
        path: 'update/:id',
        loader: ({params}) => fetch(`http://localhost:3000/products/${params.id}`),
        element: <Edit/>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
