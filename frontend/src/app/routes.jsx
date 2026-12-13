import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "../App";
import Home from "../Feature/Toys/Pages/Home";
import Block from "../Feature/Toys/Pages/Block";
import Board from "../Feature/Toys/Pages/Board";
import Electronics from "../Feature/Toys/Pages/Electronics";
import Softtoys from '../Feature/Toys/Pages/Softtoys';
import Cart from "../Feature/Cart/Pages/Cart";
import ProductDetails from "../Feature/Toys/Pages/ProductDetails";
import Admin from "../Feature/Toys/Pages/Admin";
import EditToy from "../Feature/Toys/Pages/edit";
import Login from "../Feature/Auth/Pages/Login";
import ProtectedRoute  from "../Feature/Auth/components/Protectedroute";
import Register from "../Feature/Toys/Pages/Register";





export const router = createBrowserRouter([


 

    {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "/block",
        element: <Block />,
      },
      {
        path: "/board",
        element: <Board />,
      },
      {
        path: "/electronics",
        element: <Electronics />,
      },
      {
        path: "/softtoys",
        element: <Softtoys />,
      },
      {
        path:"/cart",
        element:<Cart/>
      },
      {
     path:"/product/:id",
          element:<ProductDetails/>
      },
      {
        path:"/admin",
        element:(<ProtectedRoute><Admin/></ProtectedRoute>)
      },
      {
        path:"/admin/edit/:id",
        element:(<ProtectedRoute><EditToy/></ProtectedRoute>)
      },
      {
        path:"/login",
        element:<Login/>
      },
       {
        path:"/register",
        element:<Register/>
      }

    ],
  },


])


