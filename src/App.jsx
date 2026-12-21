import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { CountriesProvider } from "./context/CountryContext";

import Applayout from "./components/Applayout";
import CountryDetails from "./pages/CountryDetails";
import Home from "./pages/Home";
import Error from "./components/Error";
const router = createBrowserRouter([
  {
    element: <Applayout />,
    errorElement: <Error />,
    children: [
      { path: "/", element: <Home /> },
      {
        path: "/country/:code",
        element: <CountryDetails />,
      },
    ],
  },
]);
function App() {
  return (
    <CountriesProvider>
      <RouterProvider router={router} />
    </CountriesProvider>
  );
}

export default App;
