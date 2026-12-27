import ReactDOM from "react-dom/client";
import Header from "./Components/Header";
import Body from "./Components/Body";
import Footer from "./Components/Footer";
import ErrorPage from "./Components/ErrorPage";
import ContactUs from "./Components/ContactUs";
import AboutUs from "./Components/AboutUs";
import RestaurantMenu from "./Components/RestaurantMenu";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Shimmer from "./Components/Shimmer"
import {lazy, Suspense} from "react";
import { Provider } from "react-redux";
import appStore from "./utils/AppStore";

const Grocery = lazy(() => import("./Components/Grocery"));

const App = () => (
  <div className="parent-container">
    <Header />
    <Outlet />
    <Footer />
  </div>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
        {
            path: "/",
            element: <Body />
        },
      {
        path: "/contact",
        element: <ContactUs />,
      },
      {
        path: "/about",
        element: <AboutUs />,
      },
      {
        path: "/restaurant/:resId",
        element: <RestaurantMenu />
      },
      {
        path: "/grocery",
        element: <Suspense fallback = {<Shimmer />}>
           <Grocery />
           </Suspense>
      },
      {
        path: "/shimmer",
        element: <Shimmer />
      }
    ],
    errorElement: <ErrorPage />,
  }
]);
const root = ReactDOM.createRoot(document.getElementById("root")); 
root.render(
  <Provider store={appStore}>
    <RouterProvider router={router} />
  </Provider>
);
