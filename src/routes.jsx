import App from "./App";
import CardDetails from "./pages/CardDetails";
import CartPage from "./pages/CartPage";
import ErrorPage from "./pages/ErrorPage";
import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";


const routes = [
  {
    path: '/',
    element: <App />,
    errorElement: <ErrorPage />,
    children: [
        {
          index: true,
          element: <HomePage />
        },
        {
          path: 'shop',
          element: <ShopPage />
        },
        {
          path: 'card:cardId',
          element: <CardDetails />
        },
        {
          path: 'cart',
          element: <CartPage />
        }
      
    ]

  }
]
