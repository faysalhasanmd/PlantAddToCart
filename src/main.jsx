import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import Contact from "./Pages/Contact.jsx";
import About from "./Pages/About.jsx";
import Home from "./Pages/Home.jsx";
import RootLayout from "./Layout/RootLayout.jsx";
import PlantDetails from "./Pages/PlantDetails.jsx";
import axios from "axios";
import LoadingSpeeners from "./Components/LoadingSpeeners.jsx";
import Cart from "./Pages/Cart.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    hydrateFallbackElement: <LoadingSpeeners></LoadingSpeeners>,
    children: [
      {
        index: true,
        loader: () =>
          fetch("https://openapi.programming-hero.com/api/plants").then((res) =>
            res.json()
          ),
        element: <Home />,
      },
      {
        path: "/home",
        loader: () =>
          fetch("https://openapi.programming-hero.com/api/plants").then((res) =>
            res.json()
          ),
        element: <Home />,
      },
      {
        path: "/contact",
        Component: Contact,
      },
      {
        path: "/about",
        Component: About,
      },
      {
        path: "/plant-details/:id",
        Component: PlantDetails,
        loader: ({ params }) =>
          axios(`https://openapi.programming-hero.com/api/plant/${params.id}`),
      },
      {
        path: "/cart",
        Component: Cart,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

//  {
//         path: "/",
//         index: true,
//         loader: () =>
//           fetch("https://openapi.programming-hero.com/api/plants").then((res) =>
//             res.json()
//           ),
//         element: <Home />,
//       },
