import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import ProductDetails from "./pages/ProductDetails";
import ProductList from "./admin/ProductList";
import AddProduct from "./admin/AddProduct";
import EditProduct from "./admin/EditProduct";
import Layout from "../Layout";
import Cart from "./pages/Cart";
import CheckOut from "./pages/CheckOut";
import CheckOutAddress from "./pages/CheckOutAddress";
import OrderSuccess from "./pages/OrderSuccess";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <SignUp /> },
      { path: "/product/:id", element: <ProductDetails /> },

      //! Admin  pages..
      { path: "/admin/products", element: <ProductList /> },
      { path: "/admin/products/add", element: <AddProduct /> },
      { path: "/admin/products/update/:id", element: <EditProduct /> },
      // Cart pages
      { path: "/cart", element: <Cart /> },

      //! Address checkout..
      { path: "/checkout-address", element: <CheckOutAddress /> },
      { path: "/checkout", element: <CheckOut /> },

      //! Order pages..
      { path: "/order-success/:id", element: <OrderSuccess /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
