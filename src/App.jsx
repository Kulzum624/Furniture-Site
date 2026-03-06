import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import { Home, About, Products, ProductDetail, Cart, Checkout, Orders, Login, Register, Error } from './views';
import { loader as landingLoader } from './views/Home';
import { loader as productsLoader } from './views/Products';
import { loader as singleProductLoader } from './views/ProductDetail';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <Error />,
    children: [
      { index: true, element: <Home />, loader: landingLoader },
      { path: 'products', element: <Products />, loader: productsLoader },
      { path: 'products/:id', element: <ProductDetail />, loader: singleProductLoader },
      { path: 'cart', element: <Cart /> },
      { path: 'about', element: <About /> },
      { path: 'checkout', element: <Checkout /> },
      { path: 'orders', element: <Orders /> },
    ],
  },
  { path: '/login', element: <Login />, errorElement: <Error /> },
  { path: '/register', element: <Register />, errorElement: <Error /> },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer position="top-center" />
    </>
  );
}

export default App;
