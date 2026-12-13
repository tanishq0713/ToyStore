import ReactDOM from "react-dom/client";
import "./index.css";

import { CartContextProvider } from "./Feature/Cart/Context/CartContext.jsx";
import App from "./App.jsx";
import { RouterProvider } from "react-router-dom";
import { router } from "./app/routes.jsx";
import React from "react";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CartContextProvider>
   <RouterProvider router={router}/>
  </CartContextProvider>
  </React.StrictMode>
);